// app/api/admin/drivers/route.ts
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

// GET - Fetch all drivers
export async function GET(req: NextRequest) {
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

    const searchParams = req.nextUrl.searchParams;
    const status = searchParams.get('status');
    const vehicleType = searchParams.get('vehicleType');

    const query: any = {};
    if (status) query.status = status;
    if (vehicleType) query.vehicleType = vehicleType;

    const drivers = await (Driver as any).find(query).sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: drivers,
    });
  } catch (error: any) {
    console.error('Error fetching drivers:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch drivers',
      },
      { status: 500 }
    );
  }
}

// POST - Create new driver
export async function POST(req: NextRequest) {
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
    const body = await req.json();

    const {
      name,
      phone,
      email,
      licenseNumber,
      vehicleType,
      vehicleNumber,
      vehicleModel,
      address,
      city,
      state,
      experience,
    } = body;

    // Validate required fields
    if (!name || !phone || !email || !licenseNumber || !vehicleType || !vehicleNumber || !vehicleModel || !address || !city || !state || experience === undefined) {
      return NextResponse.json(
        {
          success: false,
          error: 'All required fields must be provided',
        },
        { status: 400 }
      );
    }

    // Check if driver already exists
    const existingDriver = await (Driver as any).findOne({
      $or: [{ phone }, { email }, { licenseNumber }],
    });

    if (existingDriver) {
      return NextResponse.json(
        {
          success: false,
          error: 'Driver with this phone, email, or license number already exists',
        },
        { status: 400 }
      );
    }

    // Create driver
    const driver = await (Driver as any).create({
      name,
      phone,
      email,
      licenseNumber: licenseNumber.toUpperCase(),
      vehicleType: Array.isArray(vehicleType) ? vehicleType : [vehicleType],
      vehicleNumber: vehicleNumber.toUpperCase(),
      vehicleModel,
      address,
      city,
      state,
      experience: parseInt(experience),
      status: 'available',
      isActive: true,
      rating: 5.0,
      totalTrips: 0,
    });

    console.log('✅ Driver created:', driver._id);

    return NextResponse.json(
      {
        success: true,
        data: driver,
        message: 'Driver created successfully',
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating driver:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to create driver',
      },
      { status: 500 }
    );
  }
}