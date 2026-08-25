import Station from '../models/station.model.js';
import Schedule from '../models/schedule.model.js';
import Seat from '../models/seat.model.js';
import Train from '../models/train.model.js';

// ─────────────────────────────────────────────────────────────────────────────
// PRIVATE HELPERS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Resolve a station code to its MongoDB document.
 * @param {string} code - Station code e.g. 'TATA'
 * @returns {Promise<Object|null>}
 */
const resolveStation = async (code) => {
  return Station.findOne({ code: code.toUpperCase(), isActive: true }).lean();
};

/**
 * Convert total minutes into a display-friendly duration object.
 * @param {number} totalMinutes
 * @returns {{ hours: number, minutes: number, totalMinutes: number, display: string }}
 */
const formatDuration = (totalMinutes) => {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return {
    hours,
    minutes,
    totalMinutes,
    display: `${hours}h ${minutes}m`
  };
};

/**
 * Given a list of stops (from a schedule), find the stop objects for source & destination.
 * Returns null if either is not found or source does not appear before destination.
 * @param {Array} stops
 * @param {string} sourceCode
 * @param {string} destinationCode
 * @returns {{ sourceStop: Object, destinationStop: Object }|null}
 */
const findOrderedStops = (stops, sourceCode, destinationCode) => {
  const sourceIdx = stops.findIndex((s) => s.stationCode === sourceCode);
  const destinationIdx = stops.findIndex((s) => s.stationCode === destinationCode);

  if (sourceIdx === -1 || destinationIdx === -1) return null;
  if (sourceIdx >= destinationIdx) return null;

  return {
    sourceStop: stops[sourceIdx],
    destinationStop: stops[destinationIdx]
  };
};

/**
 * Calculate actual journey duration in minutes between two stops, accounting for day count.
 * @param {Object} sourceStop
 * @param {Object} destinationStop
 * @returns {number} duration in minutes
 */
const calculateSegmentDuration = (sourceStop, destinationStop) => {
  try {
    const [srcH, srcM] = (sourceStop.departureTime || '00:00').split(':').map(Number);
    const [dstH, dstM] = (destinationStop.arrivalTime || '00:00').split(':').map(Number);

    const srcTotalMinutes = srcH * 60 + srcM + (sourceStop.dayCount - 1) * 1440;
    const dstTotalMinutes = dstH * 60 + dstM + (destinationStop.dayCount - 1) * 1440;

    return Math.max(0, dstTotalMinutes - srcTotalMinutes);
  } catch {
    return 0;
  }
};

/**
 * Calculate the pro-rated fare between two stops based on distance.
 * @param {Object} schedule - Full schedule document
 * @param {Object} sourceStop
 * @param {Object} destinationStop
 * @param {string} classType
 * @returns {number} fare in INR (rounded to nearest 10)
 */
const calculateSegmentFare = (schedule, sourceStop, destinationStop, classType) => {
  const baseFare = schedule.fares?.get?.(classType) ?? (schedule.fares?.[classType] ?? 0);
  if (!baseFare || !schedule.totalDistanceKm) return baseFare;

  const segmentDistanceKm = destinationStop.distanceFromSourceKm - sourceStop.distanceFromSourceKm;
  const proportion = segmentDistanceKm / schedule.totalDistanceKm;
  const rawFare = baseFare * proportion;

  // Round to nearest ₹10
  return Math.round(rawFare / 10) * 10;
};

/**
 * Fetch seat availability for a given train on a journey date and class.
 * @param {ObjectId} trainId
 * @param {Date} journeyDate
 * @param {string} classType
 * @returns {Promise<{ available: number, held: number, booked: number, status: string }>}
 */
const getSeatAvailability = async (trainId, journeyDate, classType) => {
  const dateStart = new Date(journeyDate);
  dateStart.setHours(0, 0, 0, 0);
  const dateEnd = new Date(dateStart);
  dateEnd.setHours(23, 59, 59, 999);

  const seats = await Seat.find({
    trainId,
    journeyDate: { $gte: dateStart, $lte: dateEnd },
    classType
  })
    .select('status')
    .lean();

  if (seats.length === 0) {
    return { available: 0, held: 0, booked: 0, status: 'NOT_AVAILABLE', total: 0 };
  }

  const available = seats.filter((s) => s.status === 'AVAILABLE').length;
  const held = seats.filter((s) => s.status === 'HELD').length;
  const booked = seats.filter((s) => s.status === 'BOOKED').length;
  const total = seats.length;

  let status;
  if (available > 0) {
    status = 'AVAILABLE';
  } else if (held > 0) {
    status = 'RAC';
  } else {
    status = 'WL';
  }

  return { available, held, booked, total, status };
};

/**
 * Get the day-of-week abbreviation for a given date.
 * @param {Date} date
 * @returns {string} e.g. 'TUE'
 */
const getDayAbbrev = (date) => {
  return ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][date.getDay()];
};

/**
 * Train type priority map for scoring.
 */
const TRAIN_TYPE_SCORE = {
  'Vande Bharat': 30,
  'Rajdhani': 27,
  'Shatabdi': 25,
  'Duronto': 23,
  'Tejas': 22,
  'Superfast': 18,
  'Garib Rath': 15,
  'Jan Shatabdi': 14,
  'Mail/Express': 10
};

/**
 * Calculate a deterministic Journey Score (0–100) for sorting results.
 * Higher score = better journey.
 *
 * Factors (deterministic, no randomness):
 * - Train type prestige (max 30 pts)
 * - Speed efficiency (max 25 pts): distanceKm / durationMinutes ratio
 * - Seat availability ratio (max 25 pts)
 * - Departure time preference: 05:00–18:00 preferred (max 20 pts)
 *
 * @param {Object} params
 * @returns {number} Score 0–100
 */
const calculateJourneyScore = ({
  trainType,
  segmentDurationMinutes,
  segmentDistanceKm,
  availability,
  departureTime
}) => {
  // 1. Train type prestige
  const typeScore = TRAIN_TYPE_SCORE[trainType] ?? 10;

  // 2. Speed efficiency (km/h → normalized to 0–25)
  const speedKmph = segmentDistanceKm / (segmentDurationMinutes / 60);
  // Vande Bharat does ~100 km/h avg, mail trains do ~55. Normalize between 40–120.
  const speedScore = Math.min(25, Math.max(0, Math.round(((speedKmph - 40) / 80) * 25)));

  // 3. Seat availability ratio (0–25)
  const availabilityRatio = availability.total > 0
    ? availability.available / availability.total
    : 0;
  const availScore = Math.round(availabilityRatio * 25);

  // 4. Departure time preference: 05:00–18:00 earns 20 pts, overnight earns 5 pts
  let timeScore = 5;
  if (departureTime) {
    const [h] = departureTime.split(':').map(Number);
    if (h >= 5 && h < 18) {
      timeScore = 20;
    } else if (h >= 18 && h < 22) {
      timeScore = 12;
    } else {
      timeScore = 5;
    }
  }

  const total = typeScore + speedScore + availScore + timeScore;
  return Math.min(100, Math.max(0, total));
};

// ─────────────────────────────────────────────────────────────────────────────
// DTO BUILDER
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Build a frontend-ready Train Search Result DTO.
 * Never exposes raw MongoDB documents or internal IDs.
 */
const buildTrainResultDTO = ({
  schedule,
  sourceStop,
  destinationStop,
  classType,
  fare,
  durationMinutes,
  segmentDistanceKm,
  availability,
  journeyScore
}) => {
  return {
    trainNumber: schedule.trainNumber,
    trainName: schedule.trainName,
    trainType: schedule.trainType,
    hasPantry: schedule.hasPantry ?? true,
    runsOnDays: schedule.runsOnDays,
    source: {
      stationCode: sourceStop.stationCode,
      stationName: sourceStop.stationName,
      city: sourceStop.city,
      departureTime: sourceStop.departureTime,
      dayCount: sourceStop.dayCount,
      platform: sourceStop.platform
    },
    destination: {
      stationCode: destinationStop.stationCode,
      stationName: destinationStop.stationName,
      city: destinationStop.city,
      arrivalTime: destinationStop.arrivalTime,
      dayCount: destinationStop.dayCount,
      platform: destinationStop.platform
    },
    duration: formatDuration(durationMinutes),
    distanceKm: segmentDistanceKm,
    classType,
    fare,
    currency: 'INR',
    availability: {
      status: availability.status,
      availableSeats: availability.available,
      heldSeats: availability.held,
      bookedSeats: availability.booked,
      totalSeats: availability.total
    },
    journeyScore
  };
};

// ─────────────────────────────────────────────────────────────────────────────
// PUBLIC SERVICE METHOD
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Search for direct trains between two stations on a given date and class.
 *
 * @param {{ sourceCode, destinationCode, journeyDate, classType }} params
 * @returns {Promise<{
 *   sourceStation: Object,
 *   destinationStation: Object,
 *   results: Array,
 *   meta: Object
 * }>}
 */
export const searchTrains = async ({ sourceCode, destinationCode, journeyDate, classType }) => {
  // 1. Resolve stations
  const [sourceStation, destinationStation] = await Promise.all([
    resolveStation(sourceCode),
    resolveStation(destinationCode)
  ]);

  if (!sourceStation) {
    const err = new Error(`Station with code "${sourceCode}" was not found.`);
    err.code = 'STATION_NOT_FOUND';
    err.field = 'source';
    throw err;
  }

  if (!destinationStation) {
    const err = new Error(`Station with code "${destinationCode}" was not found.`);
    err.code = 'STATION_NOT_FOUND';
    err.field = 'destination';
    throw err;
  }

  // 2. Get day-of-week for filtering runsOnDays
  const dayAbbrev = getDayAbbrev(journeyDate);

  // 3. Find all active schedules whose stops contain BOTH station codes
  const schedules = await Schedule.find({
    isActive: true,
    runsOnDays: dayAbbrev,
    'stops.stationCode': { $all: [sourceCode, destinationCode] }
  }).lean();

  if (schedules.length === 0) {
    return {
      sourceStation,
      destinationStation,
      results: [],
      meta: { dayOfWeek: dayAbbrev, journeyDate: journeyDate.toISOString().split('T')[0] }
    };
  }

  // 4. For each schedule: validate order, class, compute duration/fare/availability/score
  const resultPromises = schedules.map(async (schedule) => {
    // 4a. Validate that the train supports the requested class
    if (!schedule.fares?.has?.(classType) && !schedule.fares?.[classType]) {
      return null;
    }

    // 4b. Find ordered source/destination stops
    const orderedStops = findOrderedStops(schedule.stops, sourceCode, destinationCode);
    if (!orderedStops) return null;

    const { sourceStop, destinationStop } = orderedStops;

    // 4c. Calculate segment duration & distance
    const durationMinutes = calculateSegmentDuration(sourceStop, destinationStop);
    const segmentDistanceKm = destinationStop.distanceFromSourceKm - sourceStop.distanceFromSourceKm;

    // 4d. Calculate fare for the segment
    const fare = calculateSegmentFare(schedule, sourceStop, destinationStop, classType);

    // 4e. Fetch live seat availability from the Seat collection
    const trainDoc = await Train.findOne({ trainNumber: schedule.trainNumber }).lean();
    if (!trainDoc) return null;

    const availability = await getSeatAvailability(trainDoc._id, journeyDate, classType);

    // 4f. Calculate journey score
    const journeyScore = calculateJourneyScore({
      trainType: schedule.trainType,
      segmentDurationMinutes: durationMinutes,
      segmentDistanceKm,
      availability,
      departureTime: sourceStop.departureTime
    });

    // 4g. Build DTO
    return buildTrainResultDTO({
      schedule,
      sourceStop,
      destinationStop,
      classType,
      fare,
      durationMinutes,
      segmentDistanceKm,
      availability,
      journeyScore
    });
  });

  const settled = await Promise.all(resultPromises);
  const results = settled
    .filter(Boolean)
    // Sort by journeyScore descending
    .sort((a, b) => b.journeyScore - a.journeyScore);

  return {
    sourceStation: {
      code: sourceStation.code,
      name: sourceStation.name,
      city: sourceStation.city,
      state: sourceStation.state,
      zone: sourceStation.zone
    },
    destinationStation: {
      code: destinationStation.code,
      name: destinationStation.name,
      city: destinationStation.city,
      state: destinationStation.state,
      zone: destinationStation.zone
    },
    results,
    meta: {
      dayOfWeek: dayAbbrev,
      journeyDate: journeyDate.toISOString().split('T')[0],
      totalResults: results.length,
      classType
    }
  };
};
