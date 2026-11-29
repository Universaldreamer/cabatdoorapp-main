// lib/notification-service.ts
import dbConnect from './mongodb';
import User from '@/models/User';
import Notification from '@/models/Notification';
import { isFirebaseAdminConfigured, sendFirebasePushNotification } from './firebase-admin';

/**
 * Notification Service for Booking Events
 * Sends push notifications to users and admins
 */

export interface NotificationPayload {
    title: string;
    body: string;
    data?: Record<string, any>;
    url?: string;
    icon?: string;
    badge?: string;
}

function stringifyNotificationData(data?: Record<string, any>) {
    return Object.entries(data || {}).reduce<Record<string, string>>((acc, [key, value]) => {
        if (value === undefined || value === null) {
            return acc;
        }

        acc[key] = typeof value === 'string' ? value : JSON.stringify(value);
        return acc;
    }, {});
}

/**
 * Send notification to a specific user by userId
 */
export async function sendNotificationToUser(
    userId: string,
    notification: NotificationPayload
): Promise<boolean> {
    try {
        await dbConnect();

        // Get user's FCM token
        const user = await (User as any).findById(userId).select('fcmToken name email');

        if (!user) {
            console.log(`User ${userId} not found`);
            return false;
        }

        // Save notification to database for UI display
        try {
            await (Notification as any).create({
                userId,
                type: notification.data?.type || 'general',
                title: notification.title,
                body: notification.body,
                data: notification.data || {},
                url: notification.url || null,
                read: false,
            });
            console.log('✅ Notification saved to database');
        } catch (dbError) {
            console.error('Failed to save notification to database:', dbError);
        }

        if (!user.fcmToken) {
            console.log(`No FCM token found for user ${userId}`);
            return true; // Still return true since we saved to DB
        }

        // In production, you would use Firebase Admin SDK here
        // For now, we'll log the notification
        console.log('📱 Sending notification to user:', {
            userId,
            userName: user.name,
            userEmail: user.email,
            fcmToken: user.fcmToken.substring(0, 20) + '...',
            notification,
        });

        // TODO: Implement Firebase Admin SDK
        // const admin = require('firebase-admin');
        // await admin.messaging().send({
        //   token: user.fcmToken,
        //   notification: {
        //     title: notification.title,
        //     body: notification.body,
        //   },
        //   data: notification.data || {},
        //   webpush: {
        //     fcmOptions: {
        //       link: notification.url || '/',
        //     },
        //     notification: {
        //       icon: notification.icon || '/icon-192x192.png',
        //       badge: notification.badge || '/icon-72x72.png',
        //       vibrate: [200, 100, 200],
        //       requireInteraction: true,
        //     },
        //   },
        // });
        if (!isFirebaseAdminConfigured()) {
            console.warn('Firebase Admin is not configured. Notification saved to DB only.');
            return true;
        }

        await sendFirebasePushNotification({
            token: user.fcmToken,
            title: notification.title,
            body: notification.body,
            data: stringifyNotificationData(notification.data),
            url: notification.url || '/',
            icon: notification.icon,
            badge: notification.badge,
        });

        return true;
    } catch (error) {
        console.error('Error sending notification to user:', error);
        return false;
    }
}

/**
 * Send notification to all admin users
 */
export async function sendNotificationToAdmins(
    notification: NotificationPayload
): Promise<number> {
    try {
        await dbConnect();

        // Get all admin users (with or without FCM tokens)
        const admins = await (User as any)
            .find({ role: 'admin' })
            .select('_id fcmToken name email');

        if (!admins || admins.length === 0) {
            console.log('No admin users found');
            return 0;
        }

        console.log(`📱 Sending notification to ${admins.length} admin(s):`, notification);

        let successCount = 0;

        for (const admin of admins) {
            try {
                // Save notification to database for UI display
                await (Notification as any).create({
                    userId: admin._id.toString(),
                    type: notification.data?.type || 'general',
                    title: notification.title,
                    body: notification.body,
                    data: notification.data || {},
                    url: notification.url || null,
                    read: false,
                });
                console.log(`  ✅ Notification saved for admin: ${admin.name} (${admin.email})`);

                // If admin has FCM token, send push notification
                if (admin.fcmToken) {
                    console.log(`  📱 Admin ${admin.name} has FCM token`);
                    // TODO: Implement Firebase Admin SDK
                    // const admin = require('firebase-admin');
                    // await admin.messaging().send({
                    //   token: admin.fcmToken,
                    //   notification: {
                    //     title: notification.title,
                    //     body: notification.body,
                    //   },
                    //   data: notification.data || {},
                    //   webpush: {
                    //     fcmOptions: {
                    //       link: notification.url || '/admin/bookings',
                    //     },
                    //     notification: {
                    //       icon: notification.icon || '/icon-192x192.png',
                    //       badge: notification.badge || '/icon-72x72.png',
                    //       vibrate: [200, 100, 200],
                    //       requireInteraction: true,
                    //       actions: [
                    //         { action: 'view', title: 'View Booking' },
                    //         { action: 'close', title: 'Dismiss' }
                    //       ]
                    //     },
                    //   },
                    // });
                    if (isFirebaseAdminConfigured()) {
                        await sendFirebasePushNotification({
                            token: admin.fcmToken,
                            title: notification.title,
                            body: notification.body,
                            data: stringifyNotificationData(notification.data),
                            url: notification.url || '/admin/bookings',
                            icon: notification.icon,
                            badge: notification.badge,
                        });
                    } else {
                        console.warn('  Firebase Admin is not configured. Notification saved to DB only.');
                    }
                } else {
                    console.log(`  ⚠️ Admin ${admin.name} has no FCM token (notification saved to DB only)`);
                }

                successCount++;
            } catch (error) {
                console.error(`Failed to send notification to admin ${admin.email}:`, error);
            }
        }

        console.log(`✅ Successfully sent ${successCount} notifications to admins`);
        return successCount;
    } catch (error) {
        console.error('Error sending notifications to admins:', error);
        return 0;
    }
}

/**
 * Booking Event Notifications
 */

// When user creates a new booking
export async function notifyNewBooking(bookingData: {
    bookingId: string;
    userId: string;
    userName: string;
    pickupAddress: string;
    destinationAddress: string;
    carType: string;
    totalPrice: number;
}) {
    // Notify admins about new booking
    await sendNotificationToAdmins({
        title: '🚗 New Booking Request',
        body: `${bookingData.userName} booked a ${bookingData.carType} for ₹${bookingData.totalPrice}`,
        data: {
            type: 'new_booking',
            bookingId: bookingData.bookingId,
            userId: bookingData.userId,
        },
        url: `/admin/bookings/${bookingData.bookingId}`,
    });

    // Confirm to user
    await sendNotificationToUser(bookingData.userId, {
        title: '✅ Booking Confirmed',
        body: `Your ${bookingData.carType} booking from ${bookingData.pickupAddress} is confirmed!`,
        data: {
            type: 'booking_confirmed',
            bookingId: bookingData.bookingId,
        },
        url: `/booking-success/${bookingData.bookingId}`,
    });
}

// When admin confirms a booking
export async function notifyBookingConfirmed(bookingData: {
    bookingId: string;
    userId: string;
    userName: string;
    carType: string;
    pickupDateTime?: string;
}) {
    await sendNotificationToUser(bookingData.userId, {
        title: '🎉 Booking Confirmed by Admin',
        body: `Your ${bookingData.carType} booking has been confirmed. We'll contact you soon!`,
        data: {
            type: 'booking_confirmed',
            bookingId: bookingData.bookingId,
        },
        url: `/booking-success/${bookingData.bookingId}`,
    });
}

// When driver is assigned
export async function notifyDriverAssigned(bookingData: {
    bookingId: string;
    userId: string;
    driverName: string;
    driverPhone: string;
    vehicleNumber: string;
    vehicleModel: string;
}) {
    await sendNotificationToUser(bookingData.userId, {
        title: '🚕 Driver Assigned',
        body: `${bookingData.driverName} will be your driver. Vehicle: ${bookingData.vehicleModel} (${bookingData.vehicleNumber})`,
        data: {
            type: 'driver_assigned',
            bookingId: bookingData.bookingId,
            driverName: bookingData.driverName,
            driverPhone: bookingData.driverPhone,
            vehicleNumber: bookingData.vehicleNumber,
        },
        url: `/booking-success/${bookingData.bookingId}`,
    });
}

// When booking is completed
export async function notifyBookingCompleted(bookingData: {
    bookingId: string;
    userId: string;
    totalPrice: number;
}) {
    await sendNotificationToUser(bookingData.userId, {
        title: '✅ Trip Completed',
        body: `Thank you for riding with us! Total fare: ₹${bookingData.totalPrice}`,
        data: {
            type: 'booking_completed',
            bookingId: bookingData.bookingId,
        },
        url: `/booking-success/${bookingData.bookingId}`,
    });

    // Notify admins
    await sendNotificationToAdmins({
        title: '✅ Booking Completed',
        body: `Booking ${bookingData.bookingId} completed. Fare: ₹${bookingData.totalPrice}`,
        data: {
            type: 'booking_completed',
            bookingId: bookingData.bookingId,
        },
        url: `/admin/bookings/${bookingData.bookingId}`,
    });
}

// When booking is cancelled
export async function notifyBookingCancelled(bookingData: {
    bookingId: string;
    userId: string;
    userName: string;
    reason?: string;
    cancelledBy: 'user' | 'admin';
}) {
    if (bookingData.cancelledBy === 'user') {
        // Notify admins when user cancels
        await sendNotificationToAdmins({
            title: '❌ Booking Cancelled',
            body: `${bookingData.userName} cancelled booking ${bookingData.bookingId}`,
            data: {
                type: 'booking_cancelled',
                bookingId: bookingData.bookingId,
                reason: bookingData.reason,
            },
            url: `/admin/bookings/${bookingData.bookingId}`,
        });
    } else {
        // Notify user when admin cancels
        await sendNotificationToUser(bookingData.userId, {
            title: '❌ Booking Cancelled',
            body: bookingData.reason || 'Your booking has been cancelled',
            data: {
                type: 'booking_cancelled',
                bookingId: bookingData.bookingId,
                reason: bookingData.reason,
            },
            url: `/booking-success/${bookingData.bookingId}`,
        });
    }
}

// When booking status changes
export async function notifyBookingStatusChange(bookingData: {
    bookingId: string;
    userId: string;
    oldStatus: string;
    newStatus: string;
    message?: string;
}) {
    const statusMessages: Record<string, string> = {
        pending: '⏳ Your booking is pending confirmation',
        confirmed: '✅ Your booking has been confirmed',
        completed: '🎉 Your trip is completed',
        cancelled: '❌ Your booking has been cancelled',
    };

    await sendNotificationToUser(bookingData.userId, {
        title: 'Booking Status Updated',
        body: bookingData.message || statusMessages[bookingData.newStatus] || `Status changed to ${bookingData.newStatus}`,
        data: {
            type: 'status_change',
            bookingId: bookingData.bookingId,
            oldStatus: bookingData.oldStatus,
            newStatus: bookingData.newStatus,
        },
        url: `/booking-success/${bookingData.bookingId}`,
    });
}

// Reminder notification before pickup
export async function notifyPickupReminder(bookingData: {
    bookingId: string;
    userId: string;
    pickupDateTime: string;
    pickupAddress: string;
    driverName?: string;
    minutesBefore: number;
}) {
    const message = bookingData.driverName
        ? `${bookingData.driverName} will pick you up in ${bookingData.minutesBefore} minutes from ${bookingData.pickupAddress}`
        : `Your cab will arrive in ${bookingData.minutesBefore} minutes at ${bookingData.pickupAddress}`;

    await sendNotificationToUser(bookingData.userId, {
        title: '🚗 Pickup Reminder',
        body: message,
        data: {
            type: 'pickup_reminder',
            bookingId: bookingData.bookingId,
            minutesBefore: bookingData.minutesBefore.toString(),
        },
        url: `/booking-success/${bookingData.bookingId}`,
    });
}
