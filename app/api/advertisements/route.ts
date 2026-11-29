// app/api/advertisements/route.ts
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Advertisement from '@/models/Advertisement';

// GET - Fetch all advertisements with filtering
export async function GET(request: NextRequest) {
  try {
    await dbConnect();
    
    const { searchParams } = new URL(request.url);
    const position = searchParams.get('position');
    const isActive = searchParams.get('isActive');
    const sortBy = searchParams.get('sortBy') || 'order';
    const sortOrder = searchParams.get('sortOrder') || 'asc';

    // Build query
    const query: any = {};
    if (position) query.position = position;
    if (isActive !== null && isActive !== undefined) {
      query.isActive = isActive === 'true';
    }

    // Build sort object
    const sortObj: any = {
      [sortBy]: sortOrder === 'desc' ? -1 : 1
    };

    // Use type assertion to bypass TypeScript error
    const advertisements = await (Advertisement as any)
      .find(query)
      .sort(sortObj)
      .collation({ locale: 'en', strength: 2 })
      .lean();

    return NextResponse.json({
      success: true,
      data: advertisements,
    });
  } catch (error: any) {
    console.error('Error fetching advertisements:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch advertisements',
      },
      { status: 500 }
    );
  }
}

// POST - Create new advertisement
export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();
    
    const { title, description, image, link, position, isActive, order } = body;

    // Validate required fields
    if (!title || !image || !position) {
      return NextResponse.json(
        {
          success: false,
          error: 'Title, image, and position are required',
        },
        { status: 400 }
      );
    }

    // Validate position enum - Updated to include all valid positions
    const validPositions = ['top', 'bottom', 'sidebar', 'banner', 'top-banner', 'side-panel'];
    if (!validPositions.includes(position)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Position must be one of: top, bottom, sidebar, banner, top-banner, side-panel',
        },
        { status: 400 }
      );
    }

    // Use type assertion to bypass TypeScript error
    const advertisement = await (Advertisement as any).create({
      title: title.trim(),
      description: description?.trim() || '',
      image: image.trim(),
      link: link?.trim() || '',
      position,
      isActive: isActive !== undefined ? isActive : true,
      order: order || 0,
    });

    return NextResponse.json(
      {
        success: true,
        data: advertisement,
        message: 'Advertisement created successfully',
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating advertisement:', error);
    
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map((err: any) => err.message);
      return NextResponse.json(
        {
          success: false,
          error: errors.join(', '),
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
      error: error.message || 'Failed to create advertisement',
      },
      { status: 500 }
    );
  }
}