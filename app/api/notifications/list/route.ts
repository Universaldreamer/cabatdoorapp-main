import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import Notification from '@/models/Notification';

// GET - Fetch user's notifications
export async function GET(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);

        console.log('📋 Notification List API - Session:', {
            hasSession: !!session,
            hasUser: !!session?.user,
            userId: (session?.user as any)?.id,
            userEmail: session?.user?.email,
        });

        if (!session?.user) {
            console.log('❌ No session or user found');
            return NextResponse.json(
                { success: false, error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const userId = (session.user as any).id;
        if (!userId) {
            console.log('❌ No user ID in session');
            return NextResponse.json(
                { success: false, error: 'User ID not found in session' },
                { status: 401 }
            );
        }

        await dbConnect();

        const searchParams = req.nextUrl.searchParams;
        const limit = parseInt(searchParams.get('limit') || '50');
        const unreadOnly = searchParams.get('unreadOnly') === 'true';

        const query: any = { userId };
        if (unreadOnly) {
            query.read = false;
        }

        console.log('🔍 Fetching notifications with query:', query);

        const notifications = await (Notification as any)
            .find(query)
            .sort({ createdAt: -1 })
            .limit(limit)
            .lean();

        console.log(`✅ Found ${notifications.length} notifications for user ${userId}`);

        return NextResponse.json({
            success: true,
            notifications,
        });
    } catch (error: any) {
        console.error('Error fetching notifications:', error);
        return NextResponse.json(
            {
                success: false,
                error: error.message || 'Failed to fetch notifications',
            },
            { status: 500 }
        );
    }
}
