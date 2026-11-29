import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import Notification from '@/models/Notification';

// GET - Get unread notification count
export async function GET(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);

        console.log('🔢 Unread Count API - Session:', {
            hasSession: !!session,
            hasUser: !!session?.user,
            userId: (session?.user as any)?.id,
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

        const count = await (Notification as any).countDocuments({
            userId,
            read: false,
        });

        console.log(`✅ Unread count for user ${userId}: ${count}`);

        return NextResponse.json({
            success: true,
            count,
        });
    } catch (error: any) {
        console.error('Error fetching unread count:', error);
        return NextResponse.json(
            {
                success: false,
                error: error.message || 'Failed to fetch unread count',
            },
            { status: 500 }
        );
    }
}
