import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB, { disconnectDB } from '../src/config/db.js';
import {
  User,
  Station,
  Train,
  Seat,
  Booking,
  Payment,
  Journey
} from '../src/models/index.js';

describe('Phase 1 Models Schema & Validation Tests', () => {
  beforeAll(async () => {
    await connectDB();
  });

  afterAll(async () => {
    await disconnectDB();
  });

  it('should validate User model constraints', () => {
    const invalidUser = new User({ email: 'invalid-email', phone: '123' });
    const err = invalidUser.validateSync();
    expect(err.errors.name).toBeDefined();
    expect(err.errors.email).toBeDefined();
    expect(err.errors.phone).toBeDefined();
  });

  it('should validate Seat model with trainId, journeyDate, coach, seatNumber', () => {
    const validSeat = new Seat({
      trainId: new mongoose.Types.ObjectId(),
      journeyDate: new Date('2026-09-01'),
      coach: 'B1',
      seatNumber: 12,
      classType: '3A',
      status: 'AVAILABLE'
    });
    const err = validSeat.validateSync();
    expect(err).toBeUndefined();

    const invalidSeat = new Seat({
      status: 'INVALID_STATUS'
    });
    const invalidErr = invalidSeat.validateSync();
    expect(invalidErr.errors.status).toBeDefined();
    expect(invalidErr.errors.trainId).toBeDefined();
    expect(invalidErr.errors.journeyDate).toBeDefined();
    expect(invalidErr.errors.coach).toBeDefined();
    expect(invalidErr.errors.seatNumber).toBeDefined();
  });

  it('should validate Booking model statuses: PENDING, CONFIRMED, CANCELLED', () => {
    const validBooking = new Booking({
      pnr: 'PNR1234567890',
      user: new mongoose.Types.ObjectId(),
      train: new mongoose.Types.ObjectId(),
      fromStation: new mongoose.Types.ObjectId(),
      toStation: new mongoose.Types.ObjectId(),
      journeyDate: new Date('2026-09-01'),
      classType: 'CC',
      totalFare: 1250,
      status: 'CONFIRMED',
      passengers: [{ name: 'Rohan Sharma', age: 28, gender: 'MALE' }]
    });
    expect(validBooking.validateSync()).toBeUndefined();

    const invalidBooking = new Booking({ status: 'COMPLETED' });
    const invalidErr = invalidBooking.validateSync();
    expect(invalidErr.errors.status).toBeDefined();
  });

  it('should validate Payment model statuses: MOCK_SUCCESS, MOCK_FAILED', () => {
    const validPayment = new Payment({
      booking: new mongoose.Types.ObjectId(),
      user: new mongoose.Types.ObjectId(),
      amount: 1250,
      transactionId: 'TXN_TEST_123',
      status: 'MOCK_SUCCESS'
    });
    expect(validPayment.validateSync()).toBeUndefined();

    const invalidPayment = new Payment({ status: 'SUCCESS' });
    const invalidErr = invalidPayment.validateSync();
    expect(invalidErr.errors.status).toBeDefined();
  });

  it('should have Station, Train, Journey models registered in Mongoose', () => {
    expect(Station.modelName).toBe('Station');
    expect(Train.modelName).toBe('Train');
    expect(Journey.modelName).toBe('Journey');
  });
});
