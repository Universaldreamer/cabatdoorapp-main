import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import Booking from '@/models/Booking';

export async function GET(req: NextRequest) {
  try {
    // Get user ID from NextAuth session ONLY
    const session = await getServerSession(authOptions);

    console.log('📋 User Bookings API - Session:', {
      hasSession: !!session,
      hasUser: !!session?.user,
      userId: (session?.user as any)?.id,
      userEmail: session?.user?.email,
      fullSession: session,
    });

    if (!session || !session.user) {
      console.log('❌ No session found - unauthorized');
      return NextResponse.json(
        {
          success: false,
          error: 'Unauthorized - Please log in',
        },
        { status: 401 }
      );
    }

    const userId = (session.user as any).id;

    if (!userId) {
      console.log('❌ No user ID in session');
      return NextResponse.json(
        {
          success: false,
          error: 'User ID not found in session. Please sign out and sign in again.',
        },
        { status: 401 }
      );
    }

    console.log('✅ Got user ID from session:', userId);

    await dbConnect();

    // Fetch bookings for the authenticated user
    const bookings = await (Booking as any).find({ userId })
      .sort({ createdAt: -1 })
      .lean();

    console.log(`✅ Found ${bookings.length} bookings for user ${userId}`);

    return NextResponse.json(
      {
        success: true,
        data: bookings,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error fetching user bookings:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch bookings',
      },
      { status: 500 }
    );
  }
}
