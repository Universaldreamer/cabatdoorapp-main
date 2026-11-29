// models/Notification.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface INotification extends Document {
    userId: string;
    type: string;
    title: string;
    body: string;
    data?: Record<string, any>;
    url?: string;
    read: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const NotificationSchema: Schema = new Schema(
    {
        userId: {
            type: String,
            required: true,
            index: true,
        },
        type: {
            type: String,
            required: true,
            enum: [
                'new_booking',
                'booking_confirmed',
                'driver_assigned',
                'booking_completed',
                'booking_cancelled',
                'status_change',
                'pickup_reminder',
                'general',
            ],
            default: 'general',
        },
        title: {
            type: String,
            required: true,
        },
        body: {
            type: String,
            required: true,
        },
        data: {
            type: Schema.Types.Mixed,
            default: {},
        },
        url: {
            type: String,
            default: null,
        },
        read: {
            type: Boolean,
            default: false,
            index: true,
        },
    },
    {
        timestamps: true,
    }
);

// Create indexes for better query performance
NotificationSchema.index({ userId: 1, createdAt: -1 });
NotificationSchema.index({ userId: 1, read: 1 });
NotificationSchema.index({ createdAt: -1 });

export default mongoose.models.Notification || mongoose.model<INotification>('Notification', NotificationSchema);
