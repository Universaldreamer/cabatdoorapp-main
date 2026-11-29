// app/api/bookings/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Booking from '@/models/Booking';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { notifyBookingStatusChange, notifyBookingConfirmed, notifyBookingCancelled } from '@/lib/notification-service';
import { assignScratchCard } from '@/lib/scratch-service';
import { normalizeBookingDateTime } from '@/lib/booking-date';

// Helper to check admin session
async function ensureAdminCheck() {
  const session = await getServerSession(authOptions);

  if (!session || (session.user as any).role !== 'admin') {
    return { authorized: false, error: 'Admin access required' };
  }

  return { authorized: true, user: session.user };
}

// GET - Fetch single booking by ID
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();

    const { id } = await params;

    const booking = await (Booking as any).findById(id);

    if (!booking) {
      return NextResponse.json(
        {
          success: false,
          error: 'Booking not found',
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: booking,
    });
  } catch (error: any) {
    console.error('Error fetching booking:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch booking',
      },
      { status: 500 }
    );
  }
}

// PUT - Update booking
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Verify admin authentication
    const authCheck = await ensureAdminCheck();
    if (!authCheck.authorized) {
      return NextResponse.json(
        {
          success: false,
          error: authCheck.error || 'Unauthorized',
        },
        { status: 401 }
      );
    }

    await dbConnect();

    const { id } = await params;

    const body = await req.json();
    const {
      status,
      carType,
      distance,
      pricePerKm,
      totalPrice,
      numberOfPersons,
      numberOfLuggage,
      pickupDateTime,
    } = body;

    // Find the booking
    const booking = await (Booking as any).findById(id);

    if (!booking) {
      return NextResponse.json(
        {
          success: false,
          error: 'Booking not found',
        },
        { status: 404 }
      );
    }

    // Prepare update object
    const updateData: any = {};
    const oldStatus = booking.status;

    if (status !== undefined) updateData.status = status;
    if (carType !== undefined) updateData.carType = carType;
    if (distance !== undefined) updateData.distance = parseFloat(distance);
    if (pricePerKm !== undefined) updateData.pricePerKm = parseFloat(pricePerKm);
    if (totalPrice !== undefined) updateData.totalPrice = parseFloat(totalPrice);
    if (numberOfPersons !== undefined) updateData.numberOfPersons = parseInt(numberOfPersons);
    if (numberOfLuggage !== undefined) updateData.numberOfLuggage = parseInt(numberOfLuggage);
    if (pickupDateTime !== undefined) updateData.pickupDateTime = normalizeBookingDateTime(pickupDateTime);

    // Update the booking
    const updatedBooking = await (Booking as any).findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    console.log('✅ Booking updated:', updatedBooking._id);

    // Send notifications if status changed
    if (status !== undefined && status !== oldStatus) {
      try {
        console.log('📱 Sending status change notification...');

        if (status === 'confirmed' && oldStatus !== 'confirmed') {
          await assignScratchCard(updatedBooking.userId, updatedBooking._id.toString());
        }

        if (status === 'confirmed') {
          await notifyBookingConfirmed({
            bookingId: updatedBooking._id.toString(),
            userId: updatedBooking.userId,
            userName: updatedBooking.userName,
            carType: updatedBooking.carType,
            pickupDateTime: updatedBooking.pickupDateTime,
          });
        } else if (status === 'cancelled') {
          await notifyBookingCancelled({
            bookingId: updatedBooking._id.toString(),
            userId: updatedBooking.userId,
            userName: updatedBooking.userName,
            cancelledBy: 'admin',
            reason: 'Booking cancelled by admin',
          });
        } else {
          await notifyBookingStatusChange({
            bookingId: updatedBooking._id.toString(),
            userId: updatedBooking.userId,
            oldStatus,
            newStatus: status,
          });
        }

        console.log('✅ Status change notification sent');
      } catch (notificationError) {
        console.error('❌ Notification failed:', notificationError);
      }
    }

    return NextResponse.json({
      success: true,
      data: updatedBooking,
      message: 'Booking updated successfully',
    });
  } catch (error: any) {
    console.error('Error updating booking:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to update booking',
      },
      { status: 500 }
    );
  }
}

// DELETE - Delete booking
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Verify admin authentication
    const authCheck = await ensureAdminCheck();
    if (!authCheck.authorized) {
      return NextResponse.json(
        {
          success: false,
          error: authCheck.error || 'Unauthorized',
        },
        { status: 401 }
      );
    }

    await dbConnect();

    const { id } = await params;

    // Find the booking
    const booking = await (Booking as any).findById(id);

    if (!booking) {
      return NextResponse.json(
        {
          success: false,
          error: 'Booking not found',
        },
        { status: 404 }
      );
    }

    // Notify user before deletion
    try {
      await notifyBookingCancelled({
        bookingId: id,
        userId: booking.userId,
        userName: booking.userName,
        cancelledBy: 'admin',
        reason: 'Booking has been cancelled and removed',
      });
    } catch (notificationError) {
      console.error('❌ Notification failed:', notificationError);
    }

    // Delete the booking
    await (Booking as any).findByIdAndDelete(id);

    console.log('🗑️ Booking deleted:', id);

    return NextResponse.json({
      success: true,
      message: 'Booking deleted successfully',
      data: {
        deletedBookingId: id,
        userName: booking.userName,
      },
    });
  } catch (error: any) {
    console.error('Error deleting booking:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to delete booking',
      },
      { status: 500 }
    );
  }
}
