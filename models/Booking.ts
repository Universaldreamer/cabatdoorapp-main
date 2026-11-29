// models/Booking.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IBooking extends Document {
  userId: string;
  userName: string;
  userPhone: string;
  userEmail: string;
  pickupLocation: {
    address: string;
    lat: number;
    lng: number;
  };
  destinationLocation: {
    address: string;
    lat: number;
    lng: number;
  };
  carType: string;
  distance: number;
  pricePerKm: number;
  totalPrice: number;
  numberOfPersons: number;
  numberOfLuggage: number;
  paymentMode: 'NOW' | 'AFTER_RIDE'; // ADDED
  pickupDateTime: Date; // ADDED
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  whatsappMessageSent: boolean;
  emailSent: boolean; // ADDED
  driverId?: string; // ADDED
  driverName?: string; // ADDED
  driverPhone?: string; // ADDED
  vehicleNumber?: string; // ADDED
  vehicleModel?: string; // ADDED
  driverAssignedAt?: Date; // ADDED
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema: Schema = new Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    userName: {
      type: String,
      required: [true, 'User name is required'],
      trim: true,
    },
    userPhone: {
      type: String,
      required: [true, 'User phone is required'],
      trim: true,
    },
    userEmail: {
      type: String,
      required: [true, 'User email is required'],
      trim: true,
    },
    pickupLocation: {
      address: {
        type: String,
        required: [true, 'Pickup address is required'],
      },
      lat: {
        type: Number,
        required: [true, 'Pickup latitude is required'],
      },
      lng: {
        type: Number,
        required: [true, 'Pickup longitude is required'],
      },
    },
    destinationLocation: {
      address: {
        type: String,
        required: [true, 'Destination address is required'],
      },
      lat: {
        type: Number,
        required: [true, 'Destination latitude is required'],
      },
      lng: {
        type: Number,
        required: [true, 'Destination longitude is required'],
      },
    },
    carType: {
      type: String,
      required: [true, 'Car type is required'],
      index: true,
    },
    distance: {
      type: Number,
      required: [true, 'Distance is required'],
      min: [0, 'Distance cannot be negative'],
    },
    pricePerKm: {
      type: Number,
      required: [true, 'Price per km is required'],
      min: [0, 'Price per km cannot be negative'],
    },
    totalPrice: {
      type: Number,
      required: [true, 'Total price is required'],
      min: [0, 'Total price cannot be negative'],
    },
    numberOfPersons: {
      type: Number,
      required: [true, 'Number of persons is required'],
      default: 1,
      min: [1, 'At least 1 person required'],
    },
    numberOfLuggage: {
      type: Number,
      required: [true, 'Number of luggage is required'],
      default: 0,
      min: [0, 'Luggage cannot be negative'],
    },
    // ADDED: Payment Mode
    paymentMode: {
      type: String,
      enum: ['NOW', 'AFTER_RIDE'],
      default: 'NOW',
    },
    // ADDED: Pickup date and time
    pickupDateTime: {
      type: Date,
      required: false, // ← Change from true to false
      index: true,
      default: function () {
        return this.createdAt || new Date();
      }
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'completed', 'cancelled'],
      default: 'pending',
      index: true,
    },
    whatsappMessageSent: {
      type: Boolean,
      default: false,
    },
    // ADDED: Email sent status
    emailSent: {
      type: Boolean,
      default: false,
    },
    // ADDED: Driver Details
    driverId: {
      type: String,
      default: null,
      index: true,
    },
    driverName: {
      type: String,
      default: null,
    },
    driverPhone: {
      type: String,
      default: null,
    },
    vehicleNumber: {
      type: String,
      default: null,
    },
    vehicleModel: {
      type: String,
      default: null,
    },
    driverAssignedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Create indexes for better query performance
BookingSchema.index({ createdAt: -1 });
BookingSchema.index({ userId: 1, createdAt: -1 });
BookingSchema.index({ status: 1, createdAt: -1 });
// BookingSchema.index({ pickupDateTime: 1 }); // REMOVED: Duplicate index
BookingSchema.index({ driverId: 1, status: 1 }); // ADDED

const Booking = (mongoose.models.Booking as mongoose.Model<IBooking>) || mongoose.model<IBooking>('Booking', BookingSchema);
export default Booking;