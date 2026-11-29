// models/CarType.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface ICarType extends Document {
  name: string;
  pricePerKm: number;
  description: string;
  image: string;
  capacity: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CarTypeSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Car type name is required'],
      unique: true,
      trim: true,
    },
    pricePerKm: {
      type: Number,
      required: [true, 'Price per km is required'],
      min: [0, 'Price cannot be negative'],
    },
    description: {
      type: String,
      default: '',
    },
    image: {
      type: String,
      default: '',
    },
    capacity: {
      type: Number,
      required: [true, 'Capacity is required'],
      min: [1, 'Capacity must be at least 1'],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.CarType || mongoose.model<ICarType>('CarType', CarTypeSchema);