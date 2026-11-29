import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import Notification from '@/models/Notification';

// POST - Mark single notification as read
export async function POST(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.id) {
            return NextResponse.json(
                { success: false, error: 'Unauthorized' },
                { status: 401 }
            );
        }

        await dbConnect();

        const { id } = await params;

        const notification = await (Notification as any).findOneAndUpdate(
            { _id: id, userId: session.user.id },
            { $set: { read: true } },
            { new: true }
        );

        if (!notification) {
            return NextResponse.json(
                { success: false, error: 'Notification not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            notification,
        });
    } catch (error: any) {
        console.error('Error marking notification as read:', error);
        return NextResponse.json(
            {
                success: false,
                error: error.message || 'Failed to mark notification as read',
            },
            { status: 500 }
        );
    }
}

// DELETE - Delete single notification
export async function DELETE(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.id) {
            return NextResponse.json(
                { success: false, error: 'Unauthorized' },
                { status: 401 }
            );
        }

        await dbConnect();

        const { id } = await params;

        const notification = await (Notification as any).findOneAndDelete({
            _id: id,
            userId: session.user.id,
        });

        if (!notification) {
            return NextResponse.json(
                { success: false, error: 'Notification not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            message: 'Notification deleted',
        });
    } catch (error: any) {
        console.error('Error deleting notification:', error);
        return NextResponse.json(
            {
                success: false,
                error: error.message || 'Failed to delete notification',
            },
            { status: 500 }
        );
    }
}
