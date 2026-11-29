// app/api/advertisements/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Advertisement from '@/models/Advertisement';

// GET - Fetch single advertisement
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    
    // FIXED: Use type assertion
    const advertisement = await (Advertisement as any).findById(id);

    if (!advertisement) {
      return NextResponse.json(
        { success: false, error: 'Advertisement not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: advertisement });
  } catch (error: any) {
    console.error('Error fetching advertisement:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch advertisement' },
      { status: 500 }
    );
  }
}

// PUT - Update advertisement
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    const body = await request.json();
    
    // Validate position if provided
    if (body.position) {
      const validPositions = ['top', 'bottom', 'sidebar', 'banner'];
      if (!validPositions.includes(body.position)) {
        return NextResponse.json(
          {
            success: false,
            error: 'Position must be one of: top, bottom, sidebar, banner',
          },
          { status: 400 }
        );
      }
    }

    // Validate order if provided
    if (body.order !== undefined && (isNaN(body.order) || body.order < 0)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Order must be a non-negative number',
        },
        { status: 400 }
      );
    }

    // Trim string fields
    const updateData: any = { ...body };
    if (body.title) updateData.title = body.title.trim();
    if (body.description) updateData.description = body.description.trim();
    if (body.image) updateData.image = body.image.trim();
    if (body.link) updateData.link = body.link.trim();

    // FIXED: Use type assertion
    const advertisement = await (Advertisement as any).findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!advertisement) {
      return NextResponse.json(
        { success: false, error: 'Advertisement not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ 
      success: true, 
      data: advertisement,
      message: 'Advertisement updated successfully'
    });
  } catch (error: any) {
    console.error('Error updating advertisement:', error);
    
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
      { success: false, error: error.message || 'Failed to update advertisement' },
      { status: 500 }
    );
  }
}

// DELETE - Soft delete advertisement
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    
    // FIXED: Use type assertion
    const advertisement = await (Advertisement as any).findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true }
    );

    if (!advertisement) {
      return NextResponse.json(
        { success: false, error: 'Advertisement not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ 
      success: true, 
      data: advertisement,
      message: 'Advertisement deactivated successfully'
    });
  } catch (error: any) {
    console.error('Error deleting advertisement:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to delete advertisement' },
      { status: 500 }
    );
  }
}