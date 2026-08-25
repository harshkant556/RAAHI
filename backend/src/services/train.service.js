import Station from '../models/station.model.js';
import Schedule from '../models/schedule.model.js';
import Seat from '../models/seat.model.js';
import Train from '../models/train.model.js';
import { resolveStationAlias } from '../utils/stationAliases.js';
import { calculateJourneyScore } from './journeyscore.services.js';

// ─────────────────────────────────────────────────────────────────────────────
// PRIVATE HELPERS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Resolve a station code/name/alias to its MongoDB document.
 * @param {string} query - Station code, name, city or alias e.g. 'TATA', 'JAMSHEDPUR', 'NDLS'
 * @returns {Promise<Object|null>}
 */
export const resolveStation = async (query) => {
  if (!query || typeof query !== 'string') return null;

  const trimmed = query.trim();
  const aliasCode = resolveStationAlias(trimmed);
  const searchCode = (aliasCode || trimmed).toUpperCase();

  // 1. Try finding by exact code
  let station = await Station.findOne({ code: searchCode, isActive: true }).lean();
  if (station) return station;

  // 2. Try finding by case-insensitive code, city, or name
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`^${escaped}$`, 'i');

  station = await Station.findOne({
    isActive: true,
    $or: [{ code: searchCode }, { city: regex }, { name: regex }]
  }).lean();

  return station || null;
};

/**
 * Convert total minutes into a display-friendly duration object.
 * @param {number} totalMinutes
 * @returns {{ hours: number, minutes: number, totalMinutes: number, display: string }}
 */
export const formatDuration = (totalMinutes) => {
  const safeMinutes = Math.max(0, Math.round(totalMinutes || 0));
  const hours = Math.floor(safeMinutes / 60);
  const minutes = safeMinutes % 60;
  return {
    hours,
    minutes,
    totalMinutes: safeMinutes,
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
export const findOrderedStops = (stops, sourceCode, destinationCode) => {
  if (!Array.isArray(stops) || stops.length < 2) return null;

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
 * Calculate actual journey duration in minutes between two stops, accounting for multi-day journeys.
 * @param {Object} sourceStop
 * @param {Object} destinationStop
 * @returns {number} duration in minutes
 */
export const calculateSegmentDuration = (sourceStop, destinationStop) => {
  try {
    const [srcH, srcM] = (sourceStop.departureTime || sourceStop.arrivalTime || '00:00').split(':').map(Number);
    const [dstH, dstM] = (destinationStop.arrivalTime || destinationStop.departureTime || '00:00').split(':').map(Number);

    const srcDay = sourceStop.dayCount || 1;
    const dstDay = destinationStop.dayCount || 1;

    const srcTotalMinutes = srcH * 60 + srcM + (srcDay - 1) * 1440;
    const dstTotalMinutes = dstH * 60 + dstM + (dstDay - 1) * 1440;

    return Math.max(0, dstTotalMinutes - srcTotalMinutes);
  } catch {
    return 0;
  }
};

/**
 * Calculate the pro-rated fare between two stops based on distance.
 * @param {Object} schedule - Schedule document
 * @param {Object} sourceStop
 * @param {Object} destinationStop
 * @param {string} classType
 * @returns {number} fare in INR (rounded to nearest 10)
 */
export const calculateSegmentFare = (schedule, sourceStop, destinationStop, classType) => {
  let baseFare = null;
  if (schedule.fares) {
    if (typeof schedule.fares.get === 'function') {
      baseFare = schedule.fares.get(classType);
    } else if (schedule.fares[classType] !== undefined) {
      baseFare = schedule.fares[classType];
    }
  }

  if (!baseFare || !schedule.totalDistanceKm) {
    return baseFare || 0;
  }

  const segmentDistanceKm = Math.max(
    0,
    (destinationStop.distanceFromSourceKm || 0) - (sourceStop.distanceFromSourceKm || 0)
  );

  if (segmentDistanceKm === 0) return baseFare;

  const proportion = segmentDistanceKm / schedule.totalDistanceKm;
  const rawFare = baseFare * proportion;

  // Round to nearest ₹10
  const roundedFare = Math.round(rawFare / 10) * 10;
  return Math.max(roundedFare, 50); // Minimum nominal base ticket value
};

/**
 * Fetch seat availability for a given train on a journey date and class.
 * @param {ObjectId} trainId
 * @param {Date} journeyDate
 * @param {string} classType
 * @returns {Promise<{ available: number, held: number, booked: number, total: number, status: string }>}
 */
export const getSeatAvailability = async (trainId, journeyDate, classType) => {
  const dateStart = new Date(journeyDate);
  dateStart.setUTCHours(0, 0, 0, 0);
  const dateEnd = new Date(dateStart);
  dateEnd.setUTCHours(23, 59, 59, 999);

  const seats = await Seat.find({
    trainId,
    journeyDate: { $gte: dateStart, $lte: dateEnd },
    classType
  })
    .select('status')
    .lean();

  if (seats.length === 0) {
    return { available: 0, held: 0, booked: 0, total: 0, status: 'WL' };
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
 * Get the day-of-week abbreviation for a given date in UTC.
 * @param {Date} date
 * @returns {string} e.g. 'TUE'
 */
export const getDayAbbrev = (date) => {
  const dayIndex = date.getUTCDay !== undefined ? date.getUTCDay() : date.getDay();
  return ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][dayIndex];
};


// ─────────────────────────────────────────────────────────────────────────────
// DTO BUILDER
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Build a frontend-ready Train Search Result DTO.
 * Never exposes raw MongoDB documents or internal IDs.
 */
export const buildTrainResultDTO = ({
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
 * @param {{ sourceQuery: string, destinationQuery: string, journeyDate: Date, classType: string }} params
 * @returns {Promise<{
 *   sourceStation: Object,
 *   destinationStation: Object,
 *   results: Array,
 *   meta: Object
 * }>}
 */
export const searchTrains = async ({ sourceQuery, destinationQuery, journeyDate, classType }) => {
  // 1. Resolve stations using code/alias/city/name
  const [sourceStation, destinationStation] = await Promise.all([
    resolveStation(sourceQuery),
    resolveStation(destinationQuery)
  ]);

  if (!sourceStation) {
    const err = new Error(`Station "${sourceQuery}" was not found.`);
    err.code = 'STATION_NOT_FOUND';
    err.field = 'source';
    throw err;
  }

  if (!destinationStation) {
    const err = new Error(`Station "${destinationQuery}" was not found.`);
    err.code = 'STATION_NOT_FOUND';
    err.field = 'destination';
    throw err;
  }

  if (sourceStation.code === destinationStation.code) {
    const err = new Error('Source and destination resolve to the same station.');
    err.code = 'INVALID_REQUEST';
    err.field = 'destination';
    throw err;
  }

  // 2. Get day-of-week in UTC for filtering runsOnDays
  const dayAbbrev = getDayAbbrev(journeyDate);
  const journeyDateStr = journeyDate.toISOString().split('T')[0];

  // 3. Find all active schedules whose stops contain BOTH station codes and runs on requested day
  const schedules = await Schedule.find({
    isActive: true,
    runsOnDays: dayAbbrev,
    'stops.stationCode': { $all: [sourceStation.code, destinationStation.code] }
  }).lean();

  if (schedules.length === 0) {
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
      results: [],
      meta: {
        dayOfWeek: dayAbbrev,
        journeyDate: journeyDateStr,
        totalResults: 0,
        classType
      }
    };
  }

  // 4. For each schedule: validate stop order, class availability, compute duration/fare/availability/score
  const resultPromises = schedules.map(async (schedule) => {
    // 4a. Validate that the train supports the requested class and has a fare
    let baseFare = null;
    if (schedule.fares) {
      if (typeof schedule.fares.get === 'function') {
        baseFare = schedule.fares.get(classType);
      } else if (schedule.fares[classType] !== undefined) {
        baseFare = schedule.fares[classType];
      }
    }

    if (!baseFare || baseFare <= 0) {
      return null;
    }

    // 4b. Find ordered source/destination stops
    const orderedStops = findOrderedStops(schedule.stops, sourceStation.code, destinationStation.code);
    if (!orderedStops) return null;

    const { sourceStop, destinationStop } = orderedStops;

    // 4c. Calculate segment duration & distance
    const durationMinutes = calculateSegmentDuration(sourceStop, destinationStop);
    const segmentDistanceKm = Math.max(
      0,
      destinationStop.distanceFromSourceKm - sourceStop.distanceFromSourceKm
    );

    // 4d. Calculate fare for the segment
    const fare = calculateSegmentFare(schedule, sourceStop, destinationStop, classType);

    // 4e. Fetch live seat availability from the Seat collection
    const trainDoc = await Train.findOne({ trainNumber: schedule.trainNumber }).lean();
    if (!trainDoc) return null;

    const availability = await getSeatAvailability(trainDoc._id, journeyDate, classType);

    // 4f. Calculate deterministic journey score (Fare 30%, Duration 25%, Availability 20%, Punctuality 15%, Connection Risk 10%)
    const { score: journeyScore } = calculateJourneyScore({
      fare,
      durationMinutes,
      distanceKm: segmentDistanceKm,
      status: availability.status,
      availableSeats: availability.available,
      totalSeats: availability.total,
      trainType: schedule.trainType,
      isDirect: true
    });

    // 4g. Build frontend-ready DTO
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
      journeyDate: journeyDateStr,
      totalResults: results.length,
      classType
    }
  };
};
