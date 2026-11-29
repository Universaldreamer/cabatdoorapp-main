// models/Driver.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IDriver extends Document {
  name: string;
  phone: string;
  email: string;
  licenseNumber: string;
  vehicleType: string[];
  vehicleNumber: string;
  vehicleModel: string;
  rating: number;
  totalTrips: number;
  status: 'available' | 'busy' | 'offline';
  isActive: boolean;
  profileImage?: string;
  documents: {
    license?: string;
    aadhar?: string;
    vehicleRC?: string;
  };
  address: string;
  city: string;
  state: string;
  experience: number;
  createdAt: Date;
  updatedAt: Date;
}

const DriverSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Driver name is required'],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    licenseNumber: {
      type: String,
      required: [true, 'License number is required'],
      unique: true,
      trim: true,
      uppercase: true,
    },
    vehicleType: [{
      type: String,
      required: true,
      enum: ['Sedan', 'SUV', 'Hatchback', 'Luxury', 'Tempo Traveller'],
    }],
    vehicleNumber: {
      type: String,
      required: [true, 'Vehicle number is required'],
      trim: true,
      uppercase: true,
    },
    vehicleModel: {
      type: String,
      required: [true, 'Vehicle model is required'],
      trim: true,
    },
    rating: {
      type: Number,
      default: 5.0,
      min: 0,
      max: 5,
    },
    totalTrips: {
      type: Number,
      default: 0,
      min: 0,
    },
    status: {
      type: String,
      enum: ['available', 'busy', 'offline'],
      default: 'available',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    profileImage: {
      type: String,
      default: '',
    },
    documents: {
      license: String,
      aadhar: String,
      vehicleRC: String,
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
    },
    city: {
      type: String,
      required: [true, 'City is required'],
    },
    state: {
      type: String,
      required: [true, 'State is required'],
    },
    experience: {
      type: Number,
      required: [true, 'Experience is required'],
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Create indexes
DriverSchema.index({ phone: 1 });
DriverSchema.index({ email: 1 });
DriverSchema.index({ status: 1 });
DriverSchema.index({ isActive: 1 });
DriverSchema.index({ vehicleType: 1 });

export default mongoose.models.Driver || mongoose.model<IDriver>('Driver', DriverSchema);