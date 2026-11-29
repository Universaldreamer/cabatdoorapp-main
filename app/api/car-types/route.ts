
// ============================================
// FILE 2: app/api/car-types/route.ts
// ============================================
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import CarType from '@/models/CarType';

export async function GET(request: NextRequest) {
  try {
    await dbConnect();
    
    const { searchParams } = new URL(request.url);
    const activeOnly = searchParams.get('activeOnly') !== 'false';
    
    const query = activeOnly ? { isActive: true } : {};
    // Use type assertion
    const carTypes = await (CarType as any).find(query).sort({ pricePerKm: 1 });
    
    return NextResponse.json({
      success: true,
      data: carTypes,
    });
  } catch (error: any) {
    console.error('Error fetching car types:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch car types' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();
    
    const { name, pricePerKm, description, image, capacity } = body;

    if (!name || !pricePerKm || !capacity) {
      return NextResponse.json(
        { success: false, error: 'Name, pricePerKm, and capacity are required' },
        { status: 400 }
      );
    }

    // Use type assertion
    const carType = await (CarType as any).create({
      name,
      pricePerKm: parseFloat(pricePerKm),
      description: description || '',
      image: image || '',
      capacity: parseInt(capacity),
    });

    return NextResponse.json(
      { success: true, data: carType },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating car type:', error);
    
    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, error: 'Car type with this name already exists' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create car type' },
      { status: 500 }
    );
  }
}
