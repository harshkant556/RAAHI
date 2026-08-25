import mongoose from 'mongoose';
import { COACH_CLASSES, DAYS_OF_WEEK } from './train.model.js';

const stopSubSchema = new mongoose.Schema(
  {
    stopNumber: {
      type: Number,
      required: true,
      min: 1
    },
    stationCode: {
      type: String,
      required: true,
      uppercase: true,
      trim: true
    },
    stationName: {
      type: String,
      required: true,
      trim: true
    },
    city: {
      type: String,
      required: true,
      trim: true
    },
    arrivalTime: {
      type: String,
      default: null, // null for origin station
      match: [/^([01]\d|2[0-3]):([0-5]\d)$/, 'Please provide a valid time in HH:MM format']
    },
    departureTime: {
      type: String,
      default: null, // null for terminus station
      match: [/^([01]\d|2[0-3]):([0-5]\d)$/, 'Please provide a valid time in HH:MM format']
    },
    haltMinutes: {
      type: Number,
      default: 0,
      min: 0
    },
    dayCount: {
      type: Number,
      default: 1,
      min: 1
    },
    distanceFromSourceKm: {
      type: Number,
      required: true,
      min: 0
    },
    platform: {
      type: Number,
      default: 1,
      min: 1
    }
  },
  { _id: false }
);

const seatInventorySubSchema = new mongoose.Schema(
  {
    travelDate: {
      type: Date,
      required: true
    },
    classType: {
      type: String,
      enum: COACH_CLASSES,
      required: true
    },
    totalSeats: {
      type: Number,
      required: true,
      min: 0
    },
    availableSeats: {
      type: Number,
      required: true,
      min: 0
    },
    racSeats: {
      type: Number,
      default: 0,
      min: 0
    },
    waitingList: {
      type: Number,
      default: 0,
      min: 0
    },
    status: {
      type: String,
      enum: ['AVAILABLE', 'RAC', 'WL', 'REGRET'],
      default: 'AVAILABLE'
    }
  },
  { _id: false }
);

const scheduleSchema = new mongoose.Schema(
  {
    train: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Train',
      required: true,
      index: true
    },
    trainNumber: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    trainName: {
      type: String,
      required: true,
      trim: true
    },
    trainType: {
      type: String,
      required: true
    },
    sourceStation: {
      code: { type: String, required: true, uppercase: true },
      name: { type: String, required: true },
      city: { type: String, required: true }
    },
    destinationStation: {
      code: { type: String, required: true, uppercase: true },
      name: { type: String, required: true },
      city: { type: String, required: true }
    },
    runsOnDays: {
      type: [String],
      enum: DAYS_OF_WEEK,
      required: true
    },
    totalDistanceKm: {
      type: Number,
      required: true,
      min: 0
    },
    totalDurationMinutes: {
      type: Number,
      required: true,
      min: 0
    },
    stops: {
      type: [stopSubSchema],
      required: true,
      validate: {
        validator: (v) => Array.isArray(v) && v.length >= 2,
        message: 'A schedule must have at least 2 stops (origin and destination).'
      }
    },
    // Fares mapped by coach class e.g., { '1A': 3200, '2A': 2100, '3A': 1500, 'SL': 520 }
    fares: {
      type: Map,
      of: Number,
      default: {}
    },
    seatInventory: {
      type: [seatInventorySubSchema],
      default: []
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

// High-speed compound indexes for route discovery
scheduleSchema.index({ 'stops.stationCode': 1 });
scheduleSchema.index({ 'sourceStation.code': 1, 'destinationStation.code': 1 });
scheduleSchema.index({ 'runsOnDays': 1 });
scheduleSchema.index({ 'seatInventory.travelDate': 1 });

const Schedule = mongoose.model('Schedule', scheduleSchema);

export default Schedule;
