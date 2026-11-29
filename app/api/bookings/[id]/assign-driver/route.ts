// app/api/bookings/[id]/assign-driver/route.ts
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Booking from '@/models/Booking';
import Driver from '@/models/Driver';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { notifyDriverAssigned } from '@/lib/notification-service';
import { assignScratchCard } from '@/lib/scratch-service';

// Helper to check admin session
async function ensureAdminCheck() {
  const session = await getServerSession(authOptions);

  if (!session || (session.user as any).role !== 'admin') {
    return { authorized: false, error: 'Admin access required' };
  }

  return { authorized: true, user: session.user };
}

// POST - Assign driver to booking
export async function POST(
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
    const { driverId } = body;

    if (!driverId) {
      return NextResponse.json(
        {
          success: false,
          error: 'Driver ID is required',
        },
        { status: 400 }
      );
    }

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

    // Find the driver
    const driver = await (Driver as any).findById(driverId);

    if (!driver) {
      return NextResponse.json(
        {
          success: false,
          error: 'Driver not found',
        },
        { status: 404 }
      );
    }

    // Check if driver is active
    if (!driver.isActive) {
      return NextResponse.json(
        {
          success: false,
          error: 'Driver is not active',
        },
        { status: 400 }
      );
    }

    const previousStatus = booking.status;

    // Update booking with driver details
    const updatedBooking = await (Booking as any).findByIdAndUpdate(
      id,
      {
        $set: {
          driverId: driver._id.toString(),
          driverName: driver.name,
          driverPhone: driver.phone,
          vehicleNumber: driver.vehicleNumber,
          vehicleModel: driver.vehicleModel,
          driverAssignedAt: new Date(),
          status: 'confirmed', // Auto-confirm when driver is assigned
        },
      },
      { new: true, runValidators: true }
    );

    // Update driver status to busy and increment trip count
    await (Driver as any).findByIdAndUpdate(driverId, {
      $set: { status: 'busy' },
      $inc: { totalTrips: 1 },
    });

    console.log('✅ Driver assigned to booking:', updatedBooking._id);

    if (previousStatus !== 'confirmed') {
      try {
        await assignScratchCard(updatedBooking.userId, updatedBooking._id.toString());
      } catch (scratchError) {
        console.error('Failed to assign scratch card after driver assignment:', scratchError);
      }
    }

    // Send notification to user about driver assignment
    try {
      console.log('📱 Sending driver assignment notification...');
      await notifyDriverAssigned({
        bookingId: updatedBooking._id.toString(),
        userId: updatedBooking.userId,
        driverName: driver.name,
        driverPhone: driver.phone,
        vehicleNumber: driver.vehicleNumber,
        vehicleModel: driver.vehicleModel,
      });
      console.log('✅ Driver assignment notification sent');
    } catch (notificationError) {
      console.error('❌ Notification failed:', notificationError);
    }

    return NextResponse.json({
      success: true,
      data: updatedBooking,
      message: `Driver ${driver.name} assigned successfully`,
    });
  } catch (error: any) {
    console.error('Error assigning driver:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to assign driver',
      },
      { status: 500 }
    );
  }
}

// DELETE - Unassign driver from booking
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

    if (!booking.driverId) {
      return NextResponse.json(
        {
          success: false,
          error: 'No driver assigned to this booking',
        },
        { status: 400 }
      );
    }

    const previousDriverId = booking.driverId;

    // Update booking - remove driver details
    const updatedBooking = await (Booking as any).findByIdAndUpdate(
      id,
      {
        $set: {
          driverId: null,
          driverName: null,
          driverPhone: null,
          vehicleNumber: null,
          vehicleModel: null,
          driverAssignedAt: null,
          status: 'pending',
        },
      },
      { new: true, runValidators: true }
    );

    // Update driver status back to available and decrement trip count
    await (Driver as any).findByIdAndUpdate(previousDriverId, {
      $set: { status: 'available' },
      $inc: { totalTrips: -1 },
    });

    console.log('✅ Driver unassigned from booking:', updatedBooking._id);

    return NextResponse.json({
      success: true,
      data: updatedBooking,
      message: 'Driver unassigned successfully',
    });
  } catch (error: any) {
    console.error('Error unassigning driver:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to unassign driver',
      },
      { status: 500 }
    );
  }
}
