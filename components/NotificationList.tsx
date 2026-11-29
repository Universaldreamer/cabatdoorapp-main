"use client";

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { formatDistanceToNow } from 'date-fns';
import { Bell, Check, X, Car, UserCheck, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useRouter } from 'next/navigation';

interface Notification {
    _id: string;
    userId: string;
    type: string;
    title: string;
    body: string;
    data?: any;
    url?: string;
    read: boolean;
    createdAt: string;
}

interface NotificationListProps {
    onNotificationRead?: () => void;
    onClose?: () => void;
}

export function NotificationList({ onNotificationRead, onClose }: NotificationListProps) {
    const { data: session } = useSession();
    const router = useRouter();
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [loading, setLoading] = useState(true);

    // Get user ID from session
    const userId = (session?.user as any)?.id;

    useEffect(() => {
        if (userId) {
            fetchNotifications();
        }
    }, [userId]);

    const fetchNotifications = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/notifications/list');
            if (response.ok) {
                const data = await response.json();
                setNotifications(data.notifications || []);
            }
        } catch (error) {
            console.error('Failed to fetch notifications:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleNotificationClick = async (notification: Notification) => {
        console.log('Notification clicked:', notification);

        // Mark as read
        if (!notification.read) {
            try {
                await fetch(`/api/notifications/${notification._id}/read`, {
                    method: 'POST',
                });
                setNotifications(prev =>
                    prev.map(n => n._id === notification._id ? { ...n, read: true } : n)
                );
                onNotificationRead?.();
            } catch (error) {
                console.error('Failed to mark as read:', error);
            }
        }

        // Determine URL to navigate to
        let urlToNavigate = notification.url ||
            notification.data?.url ||
            notification.data?.link;

        // FIX: Override old /profile URLs with booking details if bookingId exists
        if (urlToNavigate === '/profile' && notification.data?.bookingId) {
            console.log('Overriding /profile URL with booking details');
            urlToNavigate = `/booking-success/${notification.data.bookingId}`;
        }

        // FIX: Handle admin URLs - redirect to admin dashboard
        // Admin booking detail pages don't exist, so just go to admin dashboard
        if (urlToNavigate === '/admin' || urlToNavigate?.startsWith('/admin/bookings/')) {
            console.log('Redirecting to admin dashboard');
            urlToNavigate = '/admin';
        }

        // If no URL, try to construct one based on notification type and data
        if (!urlToNavigate && notification.data) {
            const { type, bookingId, orderId, id } = notification.data;

            switch (type) {
                case 'new_booking':
                case 'booking_confirmed':
                case 'driver_assigned':
                case 'booking_completed':
                case 'booking_cancelled':
                    urlToNavigate = bookingId ? `/booking-success/${bookingId}` : '/dashboard';
                    break;
                case 'order_update':
                    urlToNavigate = orderId ? `/orders/${orderId}` : '/dashboard';
                    break;
                default:
                    urlToNavigate = '/dashboard';
            }
        }

        // Default to dashboard if still no URL
        if (!urlToNavigate) {
            urlToNavigate = '/dashboard';
        }

        console.log('Navigating to:', urlToNavigate);

        // Navigate and close dropdown
        router.push(urlToNavigate);
        onClose?.();
    };

    const handleDelete = async (notificationId: string, e: React.MouseEvent) => {
        e.stopPropagation();
        try {
            await fetch(`/api/notifications/${notificationId}`, {
                method: 'DELETE',
            });
            setNotifications(prev => prev.filter(n => n._id !== notificationId));
        } catch (error) {
            console.error('Failed to delete notification:', error);
        }
    };

    const getNotificationIcon = (type: string) => {
        switch (type) {
            case 'new_booking':
                return <Car className="h-5 w-5 text-blue-500" />;
            case 'booking_confirmed':
                return <CheckCircle className="h-5 w-5 text-green-500" />;
            case 'driver_assigned':
                return <UserCheck className="h-5 w-5 text-purple-500" />;
            case 'booking_completed':
                return <Check className="h-5 w-5 text-green-600" />;
            case 'booking_cancelled':
                return <XCircle className="h-5 w-5 text-red-500" />;
            default:
                return <Bell className="h-5 w-5 text-gray-500" />;
        }
    };

    if (loading) {
        return (
            <div className="p-8 text-center text-sm text-muted-foreground">
                Loading notifications...
            </div>
        );
    }

    if (notifications.length === 0) {
        return (
            <div className="p-8 text-center">
                <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-2 opacity-50" />
                <p className="text-sm text-muted-foreground">No notifications yet</p>
                <p className="text-xs text-muted-foreground mt-1">
                    You'll see updates about your bookings here
                </p>
            </div>
        );
    }

    return (
        <ScrollArea className="h-[25rem]">
            <div className="divide-y">
                {notifications.map((notification) => (
                    <div
                        key={notification._id}
                        onClick={() => handleNotificationClick(notification)}
                        className={`p-4 hover:bg-accent cursor-pointer transition-colors ${!notification.read ? 'bg-blue-50 dark:bg-blue-950/20' : ''
                            }`}
                    >
                        <div className="flex items-start gap-3">
                            <div className="mt-0.5">
                                {getNotificationIcon(notification.data?.type || notification.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2">
                                    <div className="flex-1">
                                        <p className={`text-sm font-medium ${!notification.read ? 'font-semibold' : ''}`}>
                                            {notification.title}
                                        </p>
                                        <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                                            {notification.body}
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-1">
                                            {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                                        </p>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-6 w-6 shrink-0"
                                        onClick={(e) => handleDelete(notification._id, e)}
                                    >
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>
                                {!notification.read && (
                                    <div className="mt-2">
                                        <span className="inline-block w-2 h-2 bg-blue-500 rounded-full"></span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </ScrollArea>
    );
}
