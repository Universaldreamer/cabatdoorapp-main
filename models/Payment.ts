import mongoose, { Schema, Document } from 'mongoose';

export interface IPayment extends Document {
    bookingId: string;
    userId: string;
    paymentMode: 'NOW' | 'AFTER_RIDE';
    paymentMethod: string; // card, upi, netbanking, etc.
    razorpayOrderId?: string;
    razorpayPaymentId?: string;
    razorpaySignature?: string;
    amount: number;
    currency: string;
    status: 'pending' | 'success' | 'failed' | 'refunded';
    createdAt: Date;
    updatedAt: Date;
}

const PaymentSchema: Schema = new Schema(
    {
        bookingId: { type: String, required: true, index: true },
        userId: { type: String, required: true, index: true },
        paymentMode: { type: String, enum: ['NOW', 'AFTER_RIDE'], required: true },
        paymentMethod: { type: String, default: 'unknown' },
        razorpayOrderId: { type: String },
        razorpayPaymentId: { type: String },
        razorpaySignature: { type: String },
        amount: { type: Number, required: true },
        currency: { type: String, default: 'INR' },
        status: {
            type: String,
            enum: ['pending', 'success', 'failed', 'refunded'],
            default: 'pending',
            index: true
        },
    },
    { timestamps: true }
);

const Payment = (mongoose.models.Payment as mongoose.Model<IPayment>) || mongoose.model<IPayment>('Payment', PaymentSchema);
export default Payment;
