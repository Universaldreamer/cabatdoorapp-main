import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import dbConnect from '@/lib/mongodb';
import Payment from '@/models/Payment';
import Booking from '@/models/Booking';
import { assignScratchCard } from '@/lib/scratch-service';

export async function POST(req: NextRequest) {
    try {
        await dbConnect();
        const body = await req.json();
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            bookingId,
            userId,
            amount
        } = body;

        if (!bookingId || !userId) {
            return NextResponse.json({ success: false, error: 'Missing bookingId or userId' }, { status: 400 });
        }

        // 1. Verify Signature
        const bodyStr = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
            .update(bodyStr.toString())
            .digest("hex");

        if (expectedSignature !== razorpay_signature) {
            return NextResponse.json(
                { success: false, error: 'Invalid Payment Signature' },
                { status: 400 }
            );
        }

        // 2. Create Payment Record
        const payment = await Payment.create({
            bookingId,
            userId,
            paymentMode: 'NOW',
            paymentMethod: 'razorpay',
            razorpayOrderId: razorpay_order_id,
            razorpayPaymentId: razorpay_payment_id,
            razorpaySignature: razorpay_signature,
            amount: amount,
            status: 'success',
            currency: 'INR'
        });

        // 3. Update Booking
        const booking = await Booking.findByIdAndUpdate(bookingId, {
            status: 'confirmed',
            $inc: { advancePayment: amount }
        }, { new: true });

        // 4. Assign Scratch Card
        const scratchCard = await assignScratchCard(userId, bookingId);

        return NextResponse.json({
            success: true,
            booking,
            payment,
            scratchCard,
        });

    } catch (error: any) {
        console.error('Payment verification failed:', error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}
