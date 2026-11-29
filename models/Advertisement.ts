// models/Advertisement.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IAdvertisement extends Document {
  title: string;
  description: string;
  image: string;
  link: string;
  position: 'top' | 'bottom' | 'sidebar' | 'banner' | 'top-banner' | 'side-panel';
  isActive: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const AdvertisementSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'Advertisement title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      default: '',
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    image: {
      type: String,
      required: [true, 'Advertisement image is required'],
      trim: true,
    },
    link: {
      type: String,
      default: '',
      trim: true,
    },
    position: {
      type: String,
      enum: {
        values: ['top', 'bottom', 'sidebar', 'banner', 'top-banner', 'side-panel'],
        message: 'Position must be one of: top, bottom, sidebar, banner, top-banner, side-panel',
      },
      required: [true, 'Advertisement position is required'],
      index: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    order: {
      type: Number,
      default: 0,
      min: [0, 'Order cannot be negative'],
    },
  },
  {
    timestamps: true,
  }
);

// Create compound index for efficient queries
AdvertisementSchema.index({ position: 1, isActive: 1, order: 1 });
AdvertisementSchema.index({ isActive: 1, createdAt: -1 });

export default mongoose.models.Advertisement || 
  mongoose.model<IAdvertisement>('Advertisement', AdvertisementSchema);