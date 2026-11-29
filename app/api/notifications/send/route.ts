import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { isFirebaseAdminConfigured, sendFirebasePushNotification } from '@/lib/firebase-admin';

// This endpoint sends push notifications to users
// You would typically call this from your backend when booking status changes
export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);

        // Only allow authenticated users or admin
        if (!session?.user?.id) {
            return NextResponse.json(
                { success: false, error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const { userId, title, body, data, url } = await req.json();

        if (!userId || !title || !body) {
            return NextResponse.json(
                { success: false, error: 'Missing required fields' },
                { status: 400 }
            );
        }

        await dbConnect();

        // Get user's FCM token
        const user = await (User as any).findById(userId).select('fcmToken');

        if (!user || !user.fcmToken) {
            return NextResponse.json(
                { success: false, error: 'User not found or no FCM token registered' },
                { status: 404 }
            );
        }

        if (!isFirebaseAdminConfigured()) {
            return NextResponse.json(
                { success: false, error: 'Firebase Admin is not configured on the server' },
                { status: 503 }
            );
        }

        const stringData = Object.entries(data || {}).reduce<Record<string, string>>((acc, [key, value]) => {
            if (value === undefined || value === null) {
                return acc;
            }

            acc[key] = typeof value === 'string' ? value : JSON.stringify(value);
            return acc;
        }, {});

        const messageId = await sendFirebasePushNotification({
            token: user.fcmToken,
            title,
            body,
            data: stringData,
            url: url || '/profile',
        });

        return NextResponse.json({
            success: true,
            message: 'Notification sent successfully',
            messageId,
        });
    } catch (error: any) {
        console.error('Error sending notification:', error);
        return NextResponse.json(
            {
                success: false,
                error: error.message || 'Failed to send notification',
            },
            { status: 500 }
        );
    }
}
