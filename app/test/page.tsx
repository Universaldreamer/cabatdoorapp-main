"use client";

import { useSession, signIn, signOut } from 'next-auth/react';
import { NotificationTester } from '@/components/NotificationTester';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Chrome, Smartphone, Bell, Download, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function TestPage() {
    const { data: session, status } = useSession();
    const [isPWA, setIsPWA] = useState(false);
    const [isOnline, setIsOnline] = useState(true);
    const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

    useEffect(() => {
        // Check if running as PWA
        const isPWAMode = window.matchMedia('(display-mode: standalone)').matches;
        setIsPWA(isPWAMode);

        // Listen for online/offline
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);
        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        // Listen for install prompt
        const handleBeforeInstallPrompt = (e: Event) => {
            e.preventDefault();
            setDeferredPrompt(e);
        };
        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
            window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
        };
    }, []);

    const handleInstallPWA = async () => {
        if (deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            console.log(`User response to install prompt: ${outcome}`);
            setDeferredPrompt(null);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 py-12 px-4">
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Header */}
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-bold text-gray-900">
                        🚕 CabAtDoor Testing Dashboard
                    </h1>
                    <p className="text-gray-600 text-lg">
                        Test Google Login, Firebase Notifications, and PWA Features
                    </p>
                </div>

                {/* Status Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Auth Status */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium flex items-center gap-2">
                                <Chrome className="w-4 h-4" />
                                Authentication
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {status === 'loading' ? (
                                <p className="text-sm text-gray-500">Loading...</p>
                            ) : session ? (
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-green-600">
                                        <CheckCircle2 className="w-4 h-4" />
                                        <span className="text-sm font-semibold">Logged In</span>
                                    </div>
                                    <p className="text-xs text-gray-600">{session.user?.email}</p>
                                </div>
                            ) : (
                                <p className="text-sm text-gray-500">Not logged in</p>
                            )}
                        </CardContent>
                    </Card>

                    {/* PWA Status */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium flex items-center gap-2">
                                <Smartphone className="w-4 h-4" />
                                PWA Status
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {isPWA ? (
                                <div className="flex items-center gap-2 text-green-600">
                                    <CheckCircle2 className="w-4 h-4" />
                                    <span className="text-sm font-semibold">Installed</span>
                                </div>
                            ) : (
                                <p className="text-sm text-gray-500">Not installed</p>
                            )}
                        </CardContent>
                    </Card>

                    {/* Network Status */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium flex items-center gap-2">
                                <Bell className="w-4 h-4" />
                                Network
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {isOnline ? (
                                <div className="flex items-center gap-2 text-green-600">
                                    <CheckCircle2 className="w-4 h-4" />
                                    <span className="text-sm font-semibold">Online</span>
                                </div>
                            ) : (
                                <p className="text-sm text-red-600 font-semibold">Offline</p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Authentication Section */}
                <Card>
                    <CardHeader>
                        <CardTitle>1. Google Authentication Test</CardTitle>
                        <CardDescription>
                            Test Google OAuth login integration
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {!session ? (
                            <div className="space-y-3">
                                <p className="text-sm text-gray-600">
                                    Click below to test Google login. You should be redirected to Google's login page.
                                </p>
                                <Button
                                    onClick={() => signIn('google')}
                                    className="w-full bg-white text-gray-700 border-2 border-gray-300 hover:bg-gray-50"
                                >
                                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                    </svg>
                                    Continue with Google
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                                    <p className="text-sm font-semibold text-green-900">✓ Successfully Logged In</p>
                                    <p className="text-xs text-green-700 mt-1">Name: {session.user?.name}</p>
                                    <p className="text-xs text-green-700">Email: {session.user?.email}</p>
                                </div>
                                <Button
                                    onClick={() => signOut()}
                                    variant="outline"
                                    className="w-full border-2 border-red-500 text-red-600 hover:bg-red-50"
                                >
                                    Sign Out
                                </Button>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Notifications Section */}
                {session && (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">2. Push Notifications Test</h2>
                        <NotificationTester />
                    </div>
                )}

                {/* PWA Section */}
                <Card>
                    <CardHeader>
                        <CardTitle>3. PWA Installation Test</CardTitle>
                        <CardDescription>
                            Install the app as a Progressive Web App
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {isPWA ? (
                            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                                <p className="text-sm font-semibold text-green-900">✓ App is Installed</p>
                                <p className="text-xs text-green-700 mt-1">
                                    You're running CabAtDoor as a standalone app!
                                </p>
                            </div>
                        ) : deferredPrompt ? (
                            <div className="space-y-3">
                                <p className="text-sm text-gray-600">
                                    Install CabAtDoor on your device for quick access and offline support.
                                </p>
                                <Button
                                    onClick={handleInstallPWA}
                                    className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700"
                                >
                                    <Download className="w-4 h-4 mr-2" />
                                    Install App
                                </Button>
                            </div>
                        ) : (
                            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                <p className="text-sm font-semibold text-blue-900">Installation Options</p>
                                <ul className="text-xs text-blue-700 mt-2 space-y-1">
                                    <li>• Desktop Chrome: Look for install icon in address bar</li>
                                    <li>• Mobile: Use browser menu → "Add to Home Screen"</li>
                                    <li>• Edge: Click install icon in address bar</li>
                                </ul>
                            </div>
                        )}

                        <div className="text-xs text-gray-500 space-y-1 pt-4 border-t">
                            <p className="font-semibold">PWA Features:</p>
                            <p>✓ Offline support with cached content</p>
                            <p>✓ Fast loading with service worker</p>
                            <p>✓ App-like experience</p>
                            <p>✓ Push notifications</p>
                            <p>✓ Home screen icon</p>
                        </div>
                    </CardContent>
                </Card>

                {/* Service Worker Info */}
                <Card>
                    <CardHeader>
                        <CardTitle>4. Service Worker Status</CardTitle>
                        <CardDescription>
                            Check service worker registration and caching
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2 text-sm">
                            <p className="text-gray-600">
                                Open DevTools → Application → Service Workers to see:
                            </p>
                            <ul className="list-disc list-inside text-gray-600 space-y-1">
                                <li>Service worker registration status</li>
                                <li>Cache storage contents</li>
                                <li>Offline simulation</li>
                                <li>Push notification testing</li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>

                {/* Testing Guide Link */}
                <Card className="bg-gradient-to-r from-amber-500 to-orange-600 text-white">
                    <CardContent className="pt-6">
                        <div className="text-center space-y-3">
                            <h3 className="text-xl font-bold">📚 Complete Testing Guide</h3>
                            <p className="text-sm opacity-90">
                                For detailed testing instructions, see PWA_TESTING_GUIDE.md
                            </p>
                            <Button
                                variant="secondary"
                                className="bg-white text-amber-600 hover:bg-gray-100"
                                onClick={() => window.open('/PWA_TESTING_GUIDE.md', '_blank')}
                            >
                                View Testing Guide
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
