import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { token } = await req.json();

    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Token is required' },
        { status: 400 }
      );
    }

    await dbConnect();

    // Update user with FCM token
    await (User as any).findByIdAndUpdate(session.user.id, {
      fcmToken: token,
      updatedAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      message: 'Token registered successfully',
    });
  } catch (error: any) {
    console.error('Error registering token:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to register token',
      },
      { status: 500 }
    );
  }
}
