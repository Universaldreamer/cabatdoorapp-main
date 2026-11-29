import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import Notification from '@/models/Notification';

// POST - Mark all notifications as read
export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.id) {
            return NextResponse.json(
                { success: false, error: 'Unauthorized' },
                { status: 401 }
            );
        }

        await dbConnect();

        await (Notification as any).updateMany(
            { userId: session.user.id, read: false },
            { $set: { read: true } }
        );

        return NextResponse.json({
            success: true,
            message: 'All notifications marked as read',
        });
    } catch (error: any) {
        console.error('Error marking notifications as read:', error);
        return NextResponse.json(
            {
                success: false,
                error: error.message || 'Failed to mark notifications as read',
            },
            { status: 500 }
        );
    }
}
