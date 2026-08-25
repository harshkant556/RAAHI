/**
 * RAAHI Deterministic Journey Score Service
 *
 * Multi-factor deterministic journey scoring engine based on:
 * - Fare:            30%
 * - Duration:        25%
 * - Availability:    20%
 * - Punctuality:     15%
 * - Connection Risk: 10%
 *
 * Output: Normalized score (0–100) + detailed factor breakdown.
 */

// ─────────────────────────────────────────────────────────────────────────────
// WEIGHT CONFIGURATION (Total = 100%)
// ─────────────────────────────────────────────────────────────────────────────
export const SCORE_WEIGHTS = {
  FARE: 0.30,            // 30%
  DURATION: 0.25,        // 25%
  AVAILABILITY: 0.20,    // 20%
  PUNCTUALITY: 0.15,     // 15%
  CONNECTION_RISK: 0.10  // 10%
};

// Historical / default punctuality ratings by train type (0–100)
export const TRAIN_TYPE_PUNCTUALITY = {
  'Vande Bharat': 95,
  'Rajdhani': 92,
  'Shatabdi': 90,
  'Tejas': 88,
  'Duronto': 85,
  'Superfast': 80,
  'Garib Rath': 78,
  'Jan Shatabdi': 75,
  'Mail/Express': 70
};

// ─────────────────────────────────────────────────────────────────────────────
// INDIVIDUAL FACTOR SCORE CALCULATORS (Each returns 0–100)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * 1. Fare Score (30% weight)
 * Lower fare relative to distance or corridor benchmark = higher score.
 *
 * @param {Object} params
 * @param {number} params.fare - Total fare in INR
 * @param {number} [params.distanceKm] - Distance in KM
 * @param {number} [params.minCorridorFare] - Optional min fare in search results
 * @param {number} [params.maxCorridorFare] - Optional max fare in search results
 * @returns {number} Score (0–100)
 */
export const calculateFareScore = ({
  fare,
  distanceKm,
  minCorridorFare,
  maxCorridorFare
}) => {
  if (!fare || fare <= 0) return 100;

  // Relative normalization if corridor bounds provided
  if (
    typeof minCorridorFare === 'number' &&
    typeof maxCorridorFare === 'number' &&
    maxCorridorFare > minCorridorFare
  ) {
    const normalized = 100 - ((fare - minCorridorFare) / (maxCorridorFare - minCorridorFare)) * 100;
    return Math.max(0, Math.min(100, Math.round(normalized)));
  }

  // Standalone cost-per-km benchmark normalization
  // Economy rate ~ ₹0.6/km (score 95), Luxury/Premium ~ ₹3.5/km (score 40)
  if (distanceKm && distanceKm > 0) {
    const costPerKm = fare / distanceKm;
    // Map ₹0.5/km -> 100, ₹3.5/km -> 30
    const score = 100 - ((costPerKm - 0.5) / 3.0) * 70;
    return Math.max(10, Math.min(100, Math.round(score)));
  }

  // Fallback heuristic based on absolute fare
  if (fare <= 500) return 90;
  if (fare <= 1000) return 80;
  if (fare <= 2000) return 70;
  if (fare <= 3500) return 55;
  return 40;
};

/**
 * 2. Duration Score (25% weight)
 * Shorter duration / higher effective speed (km/h) = higher score.
 *
 * @param {Object} params
 * @param {number} params.durationMinutes - Journey duration in minutes
 * @param {number} [params.distanceKm] - Distance in KM
 * @param {number} [params.minCorridorDuration] - Optional min duration in search
 * @param {number} [params.maxCorridorDuration] - Optional max duration in search
 * @returns {number} Score (0–100)
 */
export const calculateDurationScore = ({
  durationMinutes,
  distanceKm,
  minCorridorDuration,
  maxCorridorDuration
}) => {
  if (!durationMinutes || durationMinutes <= 0) return 100;

  // Relative normalization if corridor bounds provided
  if (
    typeof minCorridorDuration === 'number' &&
    typeof maxCorridorDuration === 'number' &&
    maxCorridorDuration > minCorridorDuration
  ) {
    const normalized = 100 - ((durationMinutes - minCorridorDuration) / (maxCorridorDuration - minCorridorDuration)) * 100;
    return Math.max(0, Math.min(100, Math.round(normalized)));
  }

  // Speed-based normalization (km/h)
  if (distanceKm && distanceKm > 0) {
    const speedKmph = distanceKm / (durationMinutes / 60);
    // Map 40 km/h -> 20, 110+ km/h -> 100
    const normalized = ((speedKmph - 35) / 75) * 100;
    return Math.max(15, Math.min(100, Math.round(normalized)));
  }

  // Fallback heuristic based on absolute duration
  if (durationMinutes <= 240) return 95;  // <= 4h
  if (durationMinutes <= 480) return 85;  // <= 8h
  if (durationMinutes <= 720) return 75;  // <= 12h
  if (durationMinutes <= 1200) return 60; // <= 20h
  return 45;
};

/**
 * 3. Availability Score (20% weight)
 * Confirmed seats = highest, RAC = moderate, Waitlist/Regret = lowest.
 *
 * @param {Object} params
 * @param {string} [params.status] - 'AVAILABLE' | 'RAC' | 'WL' | 'REGRET'
 * @param {number} [params.availableSeats] - Number of available seats
 * @param {number} [params.totalSeats] - Total seats in class
 * @returns {number} Score (0–100)
 */
export const calculateAvailabilityScore = ({
  status = 'AVAILABLE',
  availableSeats = 0,
  totalSeats = 0
}) => {
  const normStatus = String(status || '').toUpperCase();

  if (normStatus === 'AVAILABLE' || (availableSeats > 0)) {
    if (totalSeats > 0) {
      const ratio = availableSeats / totalSeats;
      // High availability (>50% seats open) scores 85–100; lower open ratio scores 70–85
      return Math.max(70, Math.min(100, Math.round(70 + ratio * 30)));
    }
    return 85;
  }

  if (normStatus === 'RAC') {
    return 45; // Probable confirmation / partial berth
  }

  if (normStatus === 'WL' || normStatus === 'WAITLIST') {
    return 20; // Uncertain confirmation
  }

  return 0; // REGRET / Sold Out
};

/**
 * 4. Punctuality Score (15% weight)
 * Historical / model on-time performance.
 *
 * @param {Object} params
 * @param {number} [params.punctualityPercentage] - Custom punctuality (0–100)
 * @param {string} [params.trainType] - e.g. 'Vande Bharat', 'Rajdhani', etc.
 * @returns {number} Score (0–100)
 */
export const calculatePunctualityScore = ({
  punctualityPercentage,
  trainType
}) => {
  if (typeof punctualityPercentage === 'number' && !isNaN(punctualityPercentage)) {
    return Math.max(0, Math.min(100, Math.round(punctualityPercentage)));
  }

  if (trainType && TRAIN_TYPE_PUNCTUALITY[trainType]) {
    return TRAIN_TYPE_PUNCTUALITY[trainType];
  }

  return 75; // Default Indian Railways average punctuality
};

/**
 * 5. Connection Risk Score (10% weight)
 * Direct journeys have zero risk (100 pts).
 * Connecting journeys are scored based on layover buffer time.
 *
 * @param {Object} params
 * @param {boolean} [params.isDirect] - True if direct (no transfers)
 * @param {number} [params.layoverMinutes] - Transfer layover in minutes
 * @param {number} [params.transfersCount] - Number of transfers (0 for direct)
 * @returns {number} Score (0–100)
 */
export const calculateConnectionRiskScore = ({
  isDirect = true,
  layoverMinutes = 0,
  transfersCount = 0
}) => {
  // Direct trains have NO connection risk -> perfect 100 pts
  if (isDirect || transfersCount === 0) {
    return 100;
  }

  // Connecting journeys: evaluate transfer window
  // Ideal transfer window in Indian Railways is 45 to 120 minutes
  if (layoverMinutes < 20) {
    return 15; // Extremely risky (< 20 mins)
  }
  if (layoverMinutes < 35) {
    return 45; // Tight (< 35 mins)
  }
  if (layoverMinutes >= 35 && layoverMinutes <= 120) {
    return 95; // Optimal connection window
  }
  if (layoverMinutes > 120 && layoverMinutes <= 240) {
    return 75; // Long wait (2h–4h)
  }
  return 55; // Very long layover (> 4h)
};

// ─────────────────────────────────────────────────────────────────────────────
// COMPREHENSIVE JOURNEY SCORE ENGINE
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Calculate the overall deterministic Journey Score (0–100).
 *
 * Formula:
 * Score = (Fare × 0.30) + (Duration × 0.25) + (Availability × 0.20) + (Punctuality × 0.15) + (ConnectionRisk × 0.10)
 *
 * @param {Object} params
 * @param {number} params.fare - Total fare in INR
 * @param {number} params.durationMinutes - Journey duration in minutes
 * @param {number} [params.distanceKm] - Distance in KM
 * @param {string} [params.status] - 'AVAILABLE' | 'RAC' | 'WL' | 'REGRET'
 * @param {number} [params.availableSeats] - Number of available seats
 * @param {number} [params.totalSeats] - Total seats in class
 * @param {string} [params.trainType] - Train type (e.g. 'Rajdhani', 'Superfast')
 * @param {number} [params.punctualityPercentage] - Optional historical on-time %
 * @param {boolean} [params.isDirect] - Is direct train (default: true)
 * @param {number} [params.layoverMinutes] - Transfer layover minutes if connecting
 * @param {number} [params.transfersCount] - Number of transfers (default: 0)
 * @param {number} [params.minCorridorFare] - Optional min fare for corridor normalization
 * @param {number} [params.maxCorridorFare] - Optional max fare for corridor normalization
 * @param {number} [params.minCorridorDuration] - Optional min duration for corridor normalization
 * @param {number} [params.maxCorridorDuration] - Optional max duration for corridor normalization
 *
 * @returns {{ score: number, breakdown: Object }}
 */
export const calculateJourneyScore = ({
  fare = 0,
  durationMinutes = 0,
  distanceKm = 0,
  status = 'AVAILABLE',
  availableSeats = 0,
  totalSeats = 0,
  trainType = 'Mail/Express',
  punctualityPercentage = null,
  isDirect = true,
  layoverMinutes = 0,
  transfersCount = 0,
  minCorridorFare = null,
  maxCorridorFare = null,
  minCorridorDuration = null,
  maxCorridorDuration = null
}) => {
  // 1. Fare Score (30%)
  const fareScore = calculateFareScore({
    fare,
    distanceKm,
    minCorridorFare,
    maxCorridorFare
  });

  // 2. Duration Score (25%)
  const durationScore = calculateDurationScore({
    durationMinutes,
    distanceKm,
    minCorridorDuration,
    maxCorridorDuration
  });

  // 3. Availability Score (20%)
  const availabilityScore = calculateAvailabilityScore({
    status,
    availableSeats,
    totalSeats
  });

  // 4. Punctuality Score (15%)
  const punctualityScore = calculatePunctualityScore({
    punctualityPercentage,
    trainType
  });

  // 5. Connection Risk Score (10%)
  const connectionRiskScore = calculateConnectionRiskScore({
    isDirect,
    layoverMinutes,
    transfersCount
  });

  // Weighted Total
  const totalRaw =
    fareScore * SCORE_WEIGHTS.FARE +
    durationScore * SCORE_WEIGHTS.DURATION +
    availabilityScore * SCORE_WEIGHTS.AVAILABILITY +
    punctualityScore * SCORE_WEIGHTS.PUNCTUALITY +
    connectionRiskScore * SCORE_WEIGHTS.CONNECTION_RISK;

  const score = Math.max(0, Math.min(100, Math.round(totalRaw)));

  return {
    score,
    breakdown: {
      fare: { score: fareScore, weight: SCORE_WEIGHTS.FARE, contribution: Math.round(fareScore * SCORE_WEIGHTS.FARE) },
      duration: { score: durationScore, weight: SCORE_WEIGHTS.DURATION, contribution: Math.round(durationScore * SCORE_WEIGHTS.DURATION) },
      availability: { score: availabilityScore, weight: SCORE_WEIGHTS.AVAILABILITY, contribution: Math.round(availabilityScore * SCORE_WEIGHTS.AVAILABILITY) },
      punctuality: { score: punctualityScore, weight: SCORE_WEIGHTS.PUNCTUALITY, contribution: Math.round(punctualityScore * SCORE_WEIGHTS.PUNCTUALITY) },
      connectionRisk: { score: connectionRiskScore, weight: SCORE_WEIGHTS.CONNECTION_RISK, contribution: Math.round(connectionRiskScore * SCORE_WEIGHTS.CONNECTION_RISK) }
    }
  };
};

export default {
  SCORE_WEIGHTS,
  TRAIN_TYPE_PUNCTUALITY,
  calculateFareScore,
  calculateDurationScore,
  calculateAvailabilityScore,
  calculatePunctualityScore,
  calculateConnectionRiskScore,
  calculateJourneyScore
};
