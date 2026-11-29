// app/api/admin/drivers/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Driver from '@/models/Driver';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

// Helper to check admin session
async function ensureAdminCheck() {
  const session = await getServerSession(authOptions);

  if (!session || (session.user as any).role !== 'admin') {
    return { authorized: false, error: 'Admin access required' };
  }

  return { authorized: true, user: session.user };
}

// GET - Fetch single driver by ID
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authCheck = await ensureAdminCheck();
    if (!authCheck.authorized) {
      return NextResponse.json(
        { success: false, error: authCheck.error || 'Unauthorized' },
        { status: 401 }
      );
    }

    await dbConnect();
    const { id } = await params;

    const driver = await (Driver as any).findById(id);

    if (!driver) {
      return NextResponse.json(
        { success: false, error: 'Driver not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: driver,
    });
  } catch (error: any) {
    console.error('Error fetching driver:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch driver' },
      { status: 500 }
    );
  }
}

// PUT - Update driver
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authCheck = await ensureAdminCheck();
    if (!authCheck.authorized) {
      return NextResponse.json(
        { success: false, error: authCheck.error || 'Unauthorized' },
        { status: 401 }
      );
    }

    await dbConnect();
    const { id } = await params;
    const body = await req.json();

    const driver = await (Driver as any).findById(id);

    if (!driver) {
      return NextResponse.json(
        { success: false, error: 'Driver not found' },
        { status: 404 }
      );
    }

    // Prepare update object
    const updateData: any = {};

    if (body.name !== undefined) updateData.name = body.name;
    if (body.phone !== undefined) updateData.phone = body.phone;
    if (body.email !== undefined) updateData.email = body.email;
    if (body.licenseNumber !== undefined) updateData.licenseNumber = body.licenseNumber.toUpperCase();
    if (body.vehicleType !== undefined) updateData.vehicleType = Array.isArray(body.vehicleType) ? body.vehicleType : [body.vehicleType];
    if (body.vehicleNumber !== undefined) updateData.vehicleNumber = body.vehicleNumber.toUpperCase();
    if (body.vehicleModel !== undefined) updateData.vehicleModel = body.vehicleModel;
    if (body.status !== undefined) updateData.status = body.status;
    if (body.isActive !== undefined) updateData.isActive = body.isActive;
    if (body.address !== undefined) updateData.address = body.address;
    if (body.city !== undefined) updateData.city = body.city;
    if (body.state !== undefined) updateData.state = body.state;
    if (body.experience !== undefined) updateData.experience = parseInt(body.experience);
    if (body.rating !== undefined) updateData.rating = parseFloat(body.rating);

    const updatedDriver = await (Driver as any).findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    console.log('✅ Driver updated:', updatedDriver._id);

    return NextResponse.json({
      success: true,
      data: updatedDriver,
      message: 'Driver updated successfully',
    });
  } catch (error: any) {
    console.error('Error updating driver:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update driver' },
      { status: 500 }
    );
  }
}

// DELETE - Delete driver
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authCheck = await ensureAdminCheck();
    if (!authCheck.authorized) {
      return NextResponse.json(
        { success: false, error: authCheck.error || 'Unauthorized' },
        { status: 401 }
      );
    }

    await dbConnect();
    const { id } = await params;

    const driver = await (Driver as any).findById(id);

    if (!driver) {
      return NextResponse.json(
        { success: false, error: 'Driver not found' },
        { status: 404 }
      );
    }

    await (Driver as any).findByIdAndDelete(id);

    console.log('🗑️ Driver deleted:', id);

    return NextResponse.json({
      success: true,
      message: 'Driver deleted successfully',
      data: {
        deletedDriverId: id,
        driverName: driver.name,
      },
    });
  } catch (error: any) {
    console.error('Error deleting driver:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to delete driver' },
      { status: 500 }
    );
  }
}