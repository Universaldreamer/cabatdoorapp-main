
// ============================================
// FILE 3: app/api/car-types/[id]/route.ts
// ============================================
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import CarType from '@/models/CarType';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    
    // Use type assertion
    const carType = await (CarType as any).findById(id);

    if (!carType) {
      return NextResponse.json(
        { success: false, error: 'Car type not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: carType });
  } catch (error: any) {
    console.error('Error fetching car type:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch car type' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    const body = await request.json();
    
    if (body.pricePerKm && isNaN(parseFloat(body.pricePerKm))) {
      return NextResponse.json(
        { success: false, error: 'Invalid price format' },
        { status: 400 }
      );
    }

    if (body.capacity && isNaN(parseInt(body.capacity))) {
      return NextResponse.json(
        { success: false, error: 'Invalid capacity format' },
        { status: 400 }
      );
    }

    // Use type assertion
    const carType = await (CarType as any).findByIdAndUpdate(
      id,
      {
        ...body,
        ...(body.pricePerKm && { pricePerKm: parseFloat(body.pricePerKm) }),
        ...(body.capacity && { capacity: parseInt(body.capacity) }),
      },
      { new: true, runValidators: true }
    );

    if (!carType) {
      return NextResponse.json(
        { success: false, error: 'Car type not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: carType });
  } catch (error: any) {
    console.error('Error updating car type:', error);
    
    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, error: 'Car type with this name already exists' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update car type' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    
    // Use type assertion
    const carType = await (CarType as any).findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true }
    );

    if (!carType) {
      return NextResponse.json(
        { success: false, error: 'Car type not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ 
      success: true, 
      data: carType,
      message: 'Car type deactivated successfully'
    });
  } catch (error: any) {
    console.error('Error deleting car type:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to delete car type' },
      { status: 500 }
    );
  }
}
