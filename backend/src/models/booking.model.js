import mongoose from 'mongoose';
import { COACH_CLASSES } from './train.model.js';

export const BOOKING_STATUSES = ['PENDING', 'CONFIRMED', 'CANCELLED'];

const passengerSubSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Passenger name is required'],
      trim: true
    },
    age: {
      type: Number,
      required: [true, 'Passenger age is required'],
      min: [1, 'Age must be at least 1']
    },
    gender: {
      type: String,
      enum: {
        values: ['MALE', 'FEMALE', 'OTHER'],
        message: '{VALUE} is not a valid gender'
      },
      required: true
    },
    berthPreference: {
      type: String,
      default: 'NO_PREFERENCE'
    },
    allocatedSeat: {
      coachNumber: { type: String, uppercase: true },
      seatNumber: { type: Number },
      berthType: { type: String }
    }
  },
  { _id: false }
);

const bookingSchema = new mongoose.Schema(
  {
    pnr: {
      type: String,
      required: [true, 'PNR is required'],
      unique: true,
      trim: true,
      uppercase: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required'],
      index: true
    },
    train: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Train',
      required: [true, 'Train reference is required'],
      index: true
    },
    fromStation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Station',
      required: [true, 'Source station reference is required']
    },
    toStation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Station',
      required: [true, 'Destination station reference is required']
    },
    journeyDate: {
      type: Date,
      required: [true, 'Journey date is required'],
      index: true
    },
    classType: {
      type: String,
      enum: {
        values: COACH_CLASSES,
        message: '{VALUE} is not a valid class type'
      },
      required: [true, 'Class type is required']
    },
    passengers: {
      type: [passengerSubSchema],
      required: [true, 'At least one passenger is required'],
      validate: {
        validator: (v) => Array.isArray(v) && v.length > 0 && v.length <= 6,
        message: 'A booking must have between 1 and 6 passengers.'
      }
    },
    seats: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Seat'
      }
    ],
    totalFare: {
      type: Number,
      required: [true, 'Total fare is required'],
      min: [0, 'Total fare cannot be negative']
    },
    status: {
      type: String,
      enum: {
        values: BOOKING_STATUSES,
        message: '{VALUE} is not a valid booking status'
      },
      default: 'PENDING',
      index: true
    },
    payment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Payment',
      default: null
    }
  },
  {
    timestamps: true
  }
);

// Compound indexes
bookingSchema.index({ user: 1, createdAt: -1 });
bookingSchema.index({ train: 1, journeyDate: 1, status: 1 });

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;
