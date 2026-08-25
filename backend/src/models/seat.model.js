import mongoose from 'mongoose';
import { COACH_CLASSES } from './train.model.js';

export const SEAT_STATUSES = ['AVAILABLE', 'HELD', 'BOOKED'];

export const BERTH_TYPES = [
  'LOWER',
  'MIDDLE',
  'UPPER',
  'SIDE_LOWER',
  'SIDE_UPPER',
  'WINDOW',
  'AISLE',
  'MIDDLE_SEAT'
];

const seatSchema = new mongoose.Schema(
  {
    trainId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Train',
      required: [true, 'Train ID reference is required']
    },
    journeyDate: {
      type: Date,
      required: [true, 'Journey date is required']
    },
    coach: {
      type: String,
      required: [true, 'Coach identifier is required (e.g. B1, A1, S1)'],
      trim: true,
      uppercase: true
    },
    seatNumber: {
      type: Number,
      required: [true, 'Seat number is required'],
      min: [1, 'Seat number must be at least 1']
    },
    classType: {
      type: String,
      enum: {
        values: COACH_CLASSES,
        message: '{VALUE} is not a valid coach class'
      },
      required: [true, 'Class type is required']
    },
    berthType: {
      type: String,
      enum: {
        values: BERTH_TYPES,
        message: '{VALUE} is not a valid berth type'
      },
      default: 'LOWER'
    },
    status: {
      type: String,
      enum: {
        values: SEAT_STATUSES,
        message: '{VALUE} is not a valid seat status'
      },
      default: 'AVAILABLE'
    },
    heldUntil: {
      type: Date,
      default: null
    },
    heldByBooking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
      default: null
    }
  },
  {
    timestamps: true
  }
);

// Compound Unique Index: Ensures unique seat inventory per train + journeyDate + coach + seatNumber
seatSchema.index(
  { trainId: 1, journeyDate: 1, coach: 1, seatNumber: 1 },
  { unique: true }
);

// Query index for quick availability and status lookup
seatSchema.index({ trainId: 1, journeyDate: 1, classType: 1, status: 1 });

const Seat = mongoose.model('Seat', seatSchema);

export default Seat;
