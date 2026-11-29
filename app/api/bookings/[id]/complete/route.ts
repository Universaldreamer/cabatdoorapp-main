import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import Booking from '@/models/Booking';
import { notifyBookingCompleted } from '@/lib/notification-service';

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (session?.user?.role !== 'admin') {
      return NextResponse.json(
        {
          success: false,
          error: 'Unauthorized',
        },
        { status: 401 }
      );
    }

    await dbConnect();

    const { actualDistance, finalAmount } = await req.json();
    const { id } = await params;

    // Find and update the booking
    const booking = await (Booking as any).findByIdAndUpdate(
      id,
      {
        status: 'completed',
        completedAt: new Date(),
        actualDistance: actualDistance,
        totalPrice: finalAmount || undefined, // Update final amount if provided
      },
      { new: true }
    );

    if (!booking) {
      return NextResponse.json(
        {
          success: false,
          error: 'Booking not found',
        },
        { status: 404 }
      );
    }

    // Send completion notification
    try {
      console.log('📱 Sending booking completion notification...');
      await notifyBookingCompleted({
        bookingId: booking._id.toString(),
        userId: booking.userId,
        totalPrice: finalAmount || booking.totalPrice,
      });
      console.log('✅ Completion notification sent');
    } catch (notificationError) {
      console.error('❌ Notification failed:', notificationError);
    }

    return NextResponse.json(
      {
        success: true,
        data: booking,
        message: 'Ride completed successfully',
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error completing ride:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to complete ride',
      },
      { status: 500 }
    );
  }
}
