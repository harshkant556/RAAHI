import mongoose from 'mongoose';

const stationSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: [true, 'Station code is required'],
      unique: true,
      uppercase: true,
      trim: true
    },
    name: {
      type: String,
      required: [true, 'Station name is required'],
      trim: true
    },
    city: {
      type: String,
      required: [true, 'City name is required'],
      trim: true
    },
    state: {
      type: String,
      required: [true, 'State name is required'],
      trim: true
    },
    zone: {
      type: String,
      required: [true, 'Railway zone is required'],
      trim: true,
      uppercase: true
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true
      }
    },
    platforms: {
      type: Number,
      default: 2,
      min: 1
    },
    amenities: {
      type: [String],
      default: ['Waiting Hall', 'Water Vending', 'Restroom']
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
stationSchema.index({ city: 1 });
stationSchema.index({ location: '2dsphere' });

const Station = mongoose.model('Station', stationSchema);

export default Station;
