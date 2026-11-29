
// ============================================
// FILE 4: app/api/offers/route.ts
// ============================================
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Offer from '@/models/Offer';

export async function GET() {
  try {
    await dbConnect();
    // Use type assertion
    const offers = await (Offer as any).find().sort({ createdAt: -1 });
    
    return NextResponse.json({
      success: true,
      data: offers,
    });
  } catch (error) {
    console.error('Error fetching offers:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch offers' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();
    
    const { title, description, discountPercentage, code, validFrom, validUntil, isActive } = body;

    if (!title || !description || !discountPercentage || !code || !validFrom || !validUntil) {
      return NextResponse.json(
        { success: false, error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Use type assertion
    const existingOffer = await (Offer as any).findOne({ code });
    if (existingOffer) {
      return NextResponse.json(
        { success: false, error: 'Offer with this code already exists' },
        { status: 400 }
      );
    }

    // Use type assertion
    const offer = await (Offer as any).create({
      title,
      description,
      discountPercentage,
      code: code.toUpperCase(),
      validFrom,
      validUntil,
      isActive: isActive !== undefined ? isActive : true,
    });

    return NextResponse.json(
      { success: true, data: offer },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating offer:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create offer' },
      { status: 500 }
    );
  }
}
