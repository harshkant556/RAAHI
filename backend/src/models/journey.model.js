import mongoose from 'mongoose';

const journeyStopSchema = new mongoose.Schema(
  {
    station: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Station',
      required: true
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
    arrivalTime: {
      type: String,
      default: null,
      match: [/^([01]\d|2[0-3]):([0-5]\d)$/, 'Please provide a valid time in HH:MM format']
    },
    departureTime: {
      type: String,
      default: null,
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

const journeySchema = new mongoose.Schema(
  {
    train: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Train',
      required: [true, 'Train reference is required'],
      index: true
    },
    trainNumber: {
      type: String,
      required: true,
      trim: true
    },
    trainName: {
      type: String,
      required: true,
      trim: true
    },
    travelDate: {
      type: Date,
      required: [true, 'Travel date is required'],
      index: true
    },
    sourceStation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Station',
      required: [true, 'Source station reference is required']
    },
    destinationStation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Station',
      required: [true, 'Destination station reference is required']
    },
    departureTime: {
      type: String,
      required: true
    },
    arrivalTime: {
      type: String,
      required: true
    },
    durationMinutes: {
      type: Number,
      required: true,
      min: 0
    },
    distanceKm: {
      type: Number,
      required: true,
      min: 0
    },
    stops: {
      type: [journeyStopSchema],
      required: true,
      validate: {
        validator: (v) => Array.isArray(v) && v.length >= 2,
        message: 'Journey must have at least 2 stops.'
      }
    },
    fares: {
      type: Map,
      of: Number,
      default: {}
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

// Indexes for fast discovery queries
journeySchema.index({ train: 1, travelDate: 1 }, { unique: true });
journeySchema.index({ 'stops.stationCode': 1, travelDate: 1 });
journeySchema.index({ sourceStation: 1, destinationStation: 1, travelDate: 1 });

const Journey = mongoose.model('Journey', journeySchema);

export default Journey;
