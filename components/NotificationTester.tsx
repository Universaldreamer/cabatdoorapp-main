"use client";

import { useState } from 'react';
import { useFirebase } from '@/provider/FirebaseProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bell, BellOff, Check, X } from 'lucide-react';
import { toast } from 'sonner';

export function NotificationTester() {
    const { token, permission, requestPermission } = useFirebase();
    const [testing, setTesting] = useState(false);

    const handleRequestPermission = async () => {
        setTesting(true);
        try {
            const granted = await requestPermission();
            if (granted) {
                toast.success('Notification permission granted!', {
                    description: 'You will now receive booking updates',
                });
            } else {
                toast.error('Notification permission denied', {
                    description: 'Please enable notifications in browser settings',
                });
            }
        } catch (error) {
            toast.error('Failed to request permission');
        } finally {
            setTesting(false);
        }
    };

    const handleTestNotification = async () => {
        if ('serviceWorker' in navigator && 'Notification' in window) {
            try {
                const registration = await navigator.serviceWorker.ready;
                await registration.showNotification('Test Notification 🚕', {
                    body: 'Your cab booking has been confirmed! Driver will arrive in 10 minutes.',
                    icon: '/icon-192x192.png',
                    badge: '/icon-72x72.png',
                    vibrate: [200, 100, 200],
                    data: {
                        url: '/profile',
                        bookingId: 'TEST-123'
                    },
                    tag: 'test-notification',
                    requireInteraction: true,
                    actions: [
                        {
                            action: 'view',
                            title: 'View Booking',
                            icon: '/icon-72x72.png'
                        },
                        {
                            action: 'close',
                            title: 'Dismiss',
                            icon: '/icon-72x72.png'
                        }
                    ]
                } as any);
                toast.success('Test notification sent!');
            } catch (error) {
                console.error('Error sending test notification:', error);
                toast.error('Failed to send test notification');
            }
        }
    };

    const getPermissionStatus = () => {
        switch (permission) {
            case 'granted':
                return {
                    icon: <Check className="w-5 h-5 text-green-600" />,
                    text: 'Granted',
                    color: 'text-green-600',
                    bg: 'bg-green-50'
                };
            case 'denied':
                return {
                    icon: <X className="w-5 h-5 text-red-600" />,
                    text: 'Denied',
                    color: 'text-red-600',
                    bg: 'bg-red-50'
                };
            default:
                return {
                    icon: <BellOff className="w-5 h-5 text-gray-600" />,
                    text: 'Not Requested',
                    color: 'text-gray-600',
                    bg: 'bg-gray-50'
                };
        }
    };

    const status = getPermissionStatus();

    return (
        <Card className="w-full max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Bell className="w-6 h-6 text-amber-600" />
                    Push Notifications
                </CardTitle>
                <CardDescription>
                    Enable notifications to receive real-time updates about your bookings
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Permission Status */}
                <div className={`p-4 rounded-lg ${status.bg} flex items-center justify-between`}>
                    <div className="flex items-center gap-3">
                        {status.icon}
                        <div>
                            <p className="font-semibold text-sm">Permission Status</p>
                            <p className={`text-sm ${status.color}`}>{status.text}</p>
                        </div>
                    </div>
                </div>

                {/* FCM Token Status */}
                {token && (
                    <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                        <p className="font-semibold text-sm text-blue-900">FCM Token Registered</p>
                        <p className="text-xs text-blue-700 mt-1 font-mono truncate">{token.substring(0, 50)}...</p>
                    </div>
                )}

                {/* Actions */}
                <div className="space-y-3">
                    {permission !== 'granted' && (
                        <Button
                            onClick={handleRequestPermission}
                            disabled={testing || permission === 'denied'}
                            className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700"
                        >
                            <Bell className="w-4 h-4 mr-2" />
                            {testing ? 'Requesting...' : 'Enable Notifications'}
                        </Button>
                    )}

                    {permission === 'granted' && (
                        <Button
                            onClick={handleTestNotification}
                            variant="outline"
                            className="w-full border-2 border-amber-500 text-amber-600 hover:bg-amber-50"
                        >
                            Send Test Notification
                        </Button>
                    )}

                    {permission === 'denied' && (
                        <div className="p-4 rounded-lg bg-yellow-50 border border-yellow-200">
                            <p className="text-sm text-yellow-800">
                                <strong>Notifications Blocked</strong>
                            </p>
                            <p className="text-xs text-yellow-700 mt-1">
                                Please enable notifications in your browser settings to receive updates.
                            </p>
                        </div>
                    )}
                </div>

                {/* Info */}
                <div className="text-xs text-gray-500 space-y-1 pt-4 border-t">
                    <p>✓ Receive booking confirmations</p>
                    <p>✓ Get driver arrival notifications</p>
                    <p>✓ Stay updated on booking status</p>
                    <p>✓ Works even when app is closed</p>
                </div>
            </CardContent>
        </Card>
    );
}
