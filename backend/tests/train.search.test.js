import 'dotenv/config';
import request from 'supertest';
import app from '../src/app.js';
import connectDB, { disconnectDB } from '../src/config/db.js';

describe('GET /api/v1/trains/search — RAAHI Phase 1 Train Search API', () => {
  beforeAll(async () => {
    await connectDB();
  });

  afterAll(async () => {
    await disconnectDB();
  });

  // =========================================================================
  // 1. SUCCESSFUL DIRECT TRAIN SEARCH & DTO INTEGRITY
  // =========================================================================
  describe('1. Successful Direct Train Discovery', () => {
    it('should find direct trains from TATA to NDLS on 2026-08-25 in class AC3 / 3A', async () => {
      const res = await request(app)
        .get('/api/v1/trains/search')
        .query({
          source: 'TATA',
          destination: 'NDLS',
          date: '2026-08-25',
          class: 'AC3'
        });

      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toBeDefined();
      expect(res.body.data.sourceStation.code).toEqual('TATA');
      expect(res.body.data.destinationStation.code).toEqual('NDLS');
      expect(Array.isArray(res.body.data.trains)).toBe(true);
      expect(res.body.data.trains.length).toBeGreaterThan(0);

      // Verify DTO structure & that internal MongoDB fields are never exposed
      const train = res.body.data.trains[0];
      expect(train.trainNumber).toBeDefined();
      expect(train.trainName).toBeDefined();
      expect(train.trainType).toBeDefined();
      expect(train.source.stationCode).toEqual('TATA');
      expect(train.destination.stationCode).toEqual('NDLS');
      expect(train.duration).toBeDefined();
      expect(typeof train.duration.hours).toBe('number');
      expect(typeof train.duration.minutes).toBe('number');
      expect(typeof train.duration.display).toBe('string');
      expect(train.distanceKm).toBeGreaterThan(0);
      expect(train.classType).toEqual('3A');
      expect(train.fare).toBeGreaterThan(0);
      expect(train.currency).toEqual('INR');

      // Availability & Journey Score
      expect(train.availability).toBeDefined();
      expect(['AVAILABLE', 'RAC', 'WL']).toContain(train.availability.status);
      expect(typeof train.availability.availableSeats).toBe('number');
      expect(typeof train.availability.totalSeats).toBe('number');
      expect(typeof train.journeyScore).toBe('number');
      expect(train.journeyScore).toBeGreaterThanOrEqual(0);
      expect(train.journeyScore).toBeLessThanOrEqual(100);

      // Verify no MongoDB private fields leaked
      expect(train._id).toBeUndefined();
      expect(train.__v).toBeUndefined();
      expect(train.createdAt).toBeUndefined();
      expect(train.updatedAt).toBeUndefined();
    });

    it('should sort results deterministically in descending order of journeyScore', async () => {
      const res = await request(app)
        .get('/api/v1/trains/search')
        .query({
          source: 'TATA',
          destination: 'NDLS',
          date: '2026-08-25',
          class: '3A'
        });

      expect(res.statusCode).toEqual(200);
      const scores = res.body.data.trains.map((t) => t.journeyScore);
      for (let i = 0; i < scores.length - 1; i++) {
        expect(scores[i]).toBeGreaterThanOrEqual(scores[i + 1]);
      }
    });
  });

  // =========================================================================
  // 2. STATION ALIAS & NAME RESOLUTION
  // =========================================================================
  describe('2. Station Alias & Name Resolution', () => {
    it('should resolve city names "JAMSHEDPUR" -> "TATA" and "DELHI" -> "NDLS"', async () => {
      const res = await request(app)
        .get('/api/v1/trains/search')
        .query({
          source: 'JAMSHEDPUR',
          destination: 'DELHI',
          date: '2026-08-25',
          class: '3A'
        });

      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.sourceStation.code).toEqual('TATA');
      expect(res.body.data.destinationStation.code).toEqual('NDLS');
      expect(res.body.data.trains.length).toBeGreaterThan(0);
    });

    it('should resolve station aliases case-insensitively with extra whitespace', async () => {
      const res = await request(app)
        .get('/api/v1/trains/search')
        .query({
          source: '  tatanagar junction  ',
          destination: '  new delhi  ',
          date: '2026-08-25',
          class: '3A'
        });

      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.sourceStation.code).toEqual('TATA');
      expect(res.body.data.destinationStation.code).toEqual('NDLS');
    });

    it('should resolve intermediate station aliases (e.g. PRAYAGRAJ -> NEW DELHI)', async () => {
      const res = await request(app)
        .get('/api/v1/trains/search')
        .query({
          source: 'PRAYAGRAJ',
          destination: 'NEW DELHI',
          date: '2026-08-25',
          class: 'CC'
        });

      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.sourceStation.code).toEqual('PRYJ');
      expect(res.body.data.destinationStation.code).toEqual('NDLS');
      expect(res.body.data.trains.some((t) => t.trainNumber === '22435')).toBe(true);
    });
  });

  // =========================================================================
  // 3. COACH CLASS ALIAS RESOLUTION
  // =========================================================================
  describe('3. Coach Class Alias Resolution', () => {
    it('should resolve AC3 alias to 3A', async () => {
      const res = await request(app)
        .get('/api/v1/trains/search')
        .query({ source: 'TATA', destination: 'NDLS', date: '2026-08-25', class: 'AC3' });

      expect(res.statusCode).toEqual(200);
      expect(res.body.data.query.class).toEqual('3A');
    });

    it('should resolve SLEEPER alias to SL', async () => {
      const res = await request(app)
        .get('/api/v1/trains/search')
        .query({ source: 'TATA', destination: 'NDLS', date: '2026-08-25', class: 'SLEEPER' });

      expect(res.statusCode).toEqual(200);
      expect(res.body.data.query.class).toEqual('SL');
    });

    it('should resolve AC2 / SECOND_AC alias to 2A', async () => {
      const res = await request(app)
        .get('/api/v1/trains/search')
        .query({ source: 'TATA', destination: 'NDLS', date: '2026-08-25', class: 'SECOND_AC' });

      expect(res.statusCode).toEqual(200);
      expect(res.body.data.query.class).toEqual('2A');
    });
  });

  // =========================================================================
  // 4. STOP ORDERING & DIRECTIONAL ENFORCEMENT
  // =========================================================================
  describe('4. Stop Ordering & Directional Validation', () => {
    it('should only return trains where source appears before destination in the schedule', async () => {
      const res = await request(app)
        .get('/api/v1/trains/search')
        .query({
          source: 'TATA',
          destination: 'NDLS',
          date: '2026-08-25',
          class: '3A'
        });

      expect(res.statusCode).toEqual(200);
      res.body.data.trains.forEach((t) => {
        expect(t.source.stationCode).toEqual('TATA');
        expect(t.destination.stationCode).toEqual('NDLS');
        expect(t.duration.totalMinutes).toBeGreaterThan(0);
      });
    });
  });

  // =========================================================================
  // 5. QUERY PARAMETER VALIDATION (INVALID_REQUEST — HTTP 400)
  // =========================================================================
  describe('5. Query Parameter Validation Errors (400 INVALID_REQUEST)', () => {
    it('should return 400 INVALID_REQUEST when source is missing', async () => {
      const res = await request(app)
        .get('/api/v1/trains/search')
        .query({ destination: 'NDLS', date: '2026-08-25', class: '3A' });

      expect(res.statusCode).toEqual(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errorCode).toEqual('INVALID_REQUEST');
      expect(res.body.details).toContain('Query parameter "source" is required.');
    });

    it('should return 400 INVALID_REQUEST when destination is missing', async () => {
      const res = await request(app)
        .get('/api/v1/trains/search')
        .query({ source: 'TATA', date: '2026-08-25', class: '3A' });

      expect(res.statusCode).toEqual(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errorCode).toEqual('INVALID_REQUEST');
    });

    it('should return 400 INVALID_REQUEST when source and destination are identical', async () => {
      const res = await request(app)
        .get('/api/v1/trains/search')
        .query({ source: 'TATA', destination: 'TATA', date: '2026-08-25', class: '3A' });

      expect(res.statusCode).toEqual(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errorCode).toEqual('INVALID_REQUEST');
      expect(res.body.details).toContain('Source and destination station codes must not be the same.');
    });

    it('should return 400 INVALID_REQUEST when date is invalid or malformed', async () => {
      const res = await request(app)
        .get('/api/v1/trains/search')
        .query({ source: 'TATA', destination: 'NDLS', date: 'invalid-date', class: '3A' });

      expect(res.statusCode).toEqual(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errorCode).toEqual('INVALID_REQUEST');
    });

    it('should return 400 INVALID_REQUEST when class is unrecognized', async () => {
      const res = await request(app)
        .get('/api/v1/trains/search')
        .query({ source: 'TATA', destination: 'NDLS', date: '2026-08-25', class: 'FLYING_CLASS' });

      expect(res.statusCode).toEqual(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errorCode).toEqual('INVALID_REQUEST');
    });
  });

  // =========================================================================
  // 6. STATION NOT FOUND (STATION_NOT_FOUND — HTTP 404)
  // =========================================================================
  describe('6. Station Not Found Errors (404 STATION_NOT_FOUND)', () => {
    it('should return 404 STATION_NOT_FOUND for non-existent source station', async () => {
      const res = await request(app)
        .get('/api/v1/trains/search')
        .query({
          source: 'NON_EXISTENT_STATION',
          destination: 'NDLS',
          date: '2026-08-25',
          class: '3A'
        });

      expect(res.statusCode).toEqual(404);
      expect(res.body.success).toBe(false);
      expect(res.body.errorCode).toEqual('STATION_NOT_FOUND');
      expect(res.body.details?.field).toEqual('source');
    });

    it('should return 404 STATION_NOT_FOUND for non-existent destination station', async () => {
      const res = await request(app)
        .get('/api/v1/trains/search')
        .query({
          source: 'TATA',
          destination: 'XYZUNKNOWN',
          date: '2026-08-25',
          class: '3A'
        });

      expect(res.statusCode).toEqual(404);
      expect(res.body.success).toBe(false);
      expect(res.body.errorCode).toEqual('STATION_NOT_FOUND');
      expect(res.body.details?.field).toEqual('destination');
    });
  });

  // =========================================================================
  // 7. NO TRAINS FOUND (NO_TRAINS_FOUND — HTTP 404)
  // =========================================================================
  describe('7. No Trains Found (404 NO_TRAINS_FOUND)', () => {
    it('should return 404 NO_TRAINS_FOUND when no trains connect the pair in the requested class', async () => {
      const res = await request(app)
        .get('/api/v1/trains/search')
        .query({
          source: 'PURI',
          destination: 'MYS',
          date: '2026-08-25',
          class: '1A'
        });

      expect(res.statusCode).toEqual(404);
      expect(res.body.success).toBe(false);
      expect(res.body.errorCode).toEqual('NO_TRAINS_FOUND');
    });
  });
});
