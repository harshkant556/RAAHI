import mongoose from 'mongoose';

export const TRAIN_TYPES = [
  'Vande Bharat',
  'Rajdhani',
  'Shatabdi',
  'Superfast',
  'Mail/Express',
  'Duronto',
  'Tejas',
  'Garib Rath',
  'Jan Shatabdi'
];

export const COACH_CLASSES = [
  '1A', // First AC
  '2A', // Second AC
  '3A', // Third AC
  '3E', // AC 3 Economy
  'SL', // Sleeper
  'CC', // AC Chair Car
  'EC', // Executive Chair Car
  'EA', // Executive Anubhuti
  '2S'  // Second Sitting
];

export const DAYS_OF_WEEK = [
  'MON',
  'TUE',
  'WED',
  'THU',
  'FRI',
  'SAT',
  'SUN'
];

const trainSchema = new mongoose.Schema(
  {
    trainNumber: {
      type: String,
      required: [true, 'Train number is required'],
      unique: true,
      trim: true
    },
    trainName: {
      type: String,
      required: [true, 'Train name is required'],
      trim: true
    },
    trainType: {
      type: String,
      enum: {
        values: TRAIN_TYPES,
        message: '{VALUE} is not a valid train type'
      },
      required: [true, 'Train type is required']
    },
    sourceStation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Station'
    },
    destinationStation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Station'
    },
    classes: {
      type: [String],
      enum: {
        values: COACH_CLASSES,
        message: '{VALUE} is not a valid coach class'
      },
      required: [true, 'At least one coach class is required'],
      validate: {
        validator: (v) => Array.isArray(v) && v.length > 0,
        message: 'A train must support at least one class.'
      }
    },
    runsOnDays: {
      type: [String],
      enum: {
        values: DAYS_OF_WEEK,
        message: '{VALUE} is not a valid day of week'
      },
      required: true,
      default: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
    },
    totalCoaches: {
      type: Number,
      default: 16,
      min: 4,
      max: 26
    },
    hasPantry: {
      type: Boolean,
      default: true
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

// Indexes
trainSchema.index({ trainName: 1 });
trainSchema.index({ trainType: 1 });
trainSchema.index({ sourceStation: 1, destinationStation: 1 });

const Train = mongoose.model('Train', trainSchema);

export default Train;
