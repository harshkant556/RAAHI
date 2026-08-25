import {
  SCORE_WEIGHTS,
  calculateFareScore,
  calculateDurationScore,
  calculateAvailabilityScore,
  calculatePunctualityScore,
  calculateConnectionRiskScore,
  calculateJourneyScore
} from '../src/services/journeyscore.services.js';

describe('Journey Score Service (journeyscore.services.js)', () => {
  describe('Weight Verification', () => {
    it('should have exact weights: Fare 30%, Duration 25%, Availability 20%, Punctuality 15%, Connection Risk 10%', () => {
      expect(SCORE_WEIGHTS.FARE).toEqual(0.30);
      expect(SCORE_WEIGHTS.DURATION).toEqual(0.25);
      expect(SCORE_WEIGHTS.AVAILABILITY).toEqual(0.20);
      expect(SCORE_WEIGHTS.PUNCTUALITY).toEqual(0.15);
      expect(SCORE_WEIGHTS.CONNECTION_RISK).toEqual(0.10);

      const sum =
        SCORE_WEIGHTS.FARE +
        SCORE_WEIGHTS.DURATION +
        SCORE_WEIGHTS.AVAILABILITY +
        SCORE_WEIGHTS.PUNCTUALITY +
        SCORE_WEIGHTS.CONNECTION_RISK;

      expect(Math.round(sum * 100) / 100).toEqual(1.00);
    });
  });

  describe('Factor Calculations', () => {
    it('should calculate fare score higher for cheaper fares / lower rate per km', () => {
      const cheapScore = calculateFareScore({ fare: 500, distanceKm: 1000 });
      const expensiveScore = calculateFareScore({ fare: 3500, distanceKm: 1000 });
      expect(cheapScore).toBeGreaterThan(expensiveScore);
    });

    it('should calculate duration score higher for faster journeys', () => {
      const fastScore = calculateDurationScore({ durationMinutes: 300, distanceKm: 500 });
      const slowScore = calculateDurationScore({ durationMinutes: 800, distanceKm: 500 });
      expect(fastScore).toBeGreaterThan(slowScore);
    });

    it('should calculate availability score appropriately for AVAILABLE, RAC, and WL', () => {
      const availScore = calculateAvailabilityScore({ status: 'AVAILABLE', availableSeats: 50, totalSeats: 100 });
      const racScore = calculateAvailabilityScore({ status: 'RAC', availableSeats: 0, totalSeats: 100 });
      const wlScore = calculateAvailabilityScore({ status: 'WL', availableSeats: 0, totalSeats: 100 });

      expect(availScore).toBeGreaterThan(racScore);
      expect(racScore).toBeGreaterThan(wlScore);
      expect(wlScore).toBeGreaterThanOrEqual(0);
    });

    it('should calculate punctuality score based on train type prestige and historical on-time performance', () => {
      const vbScore = calculatePunctualityScore({ trainType: 'Vande Bharat' });
      const mailScore = calculatePunctualityScore({ trainType: 'Mail/Express' });
      expect(vbScore).toBeGreaterThan(mailScore);
    });

    it('should award 100 connection risk score for direct trains and score layovers appropriately', () => {
      const directScore = calculateConnectionRiskScore({ isDirect: true });
      const optimalLayover = calculateConnectionRiskScore({ isDirect: false, layoverMinutes: 60, transfersCount: 1 });
      const riskyLayover = calculateConnectionRiskScore({ isDirect: false, layoverMinutes: 10, transfersCount: 1 });

      expect(directScore).toEqual(100);
      expect(optimalLayover).toBeGreaterThan(riskyLayover);
    });
  });

  describe('Composite Score Calculation', () => {
    it('should return score between 0 and 100 and include a detailed breakdown', () => {
      const result = calculateJourneyScore({
        fare: 1800,
        durationMinutes: 600,
        distanceKm: 800,
        status: 'AVAILABLE',
        availableSeats: 40,
        totalSeats: 72,
        trainType: 'Rajdhani',
        isDirect: true
      });

      expect(typeof result.score).toBe('number');
      expect(result.score).toBeGreaterThanOrEqual(0);
      expect(result.score).toBeLessThanOrEqual(100);
      expect(result.breakdown).toBeDefined();
      expect(result.breakdown.fare.weight).toEqual(0.30);
      expect(result.breakdown.duration.weight).toEqual(0.25);
      expect(result.breakdown.availability.weight).toEqual(0.20);
      expect(result.breakdown.punctuality.weight).toEqual(0.15);
      expect(result.breakdown.connectionRisk.weight).toEqual(0.10);
    });
  });
});
