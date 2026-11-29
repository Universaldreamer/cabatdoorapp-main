"use client";

import Link from 'next/link';
import { Car, Wifi } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function OfflinePage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50 p-4 dark:from-slate-950 dark:to-slate-900">
            <div className="max-w-md w-full text-center space-y-6">
                <div className="relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-32 h-32 bg-amber-100 rounded-full animate-pulse" />
                    </div>
                    <div className="relative flex items-center justify-center">
                        <Wifi className="w-20 h-20 text-amber-600 mb-4" strokeWidth={1.5} />
                    </div>
                </div>

                <div className="space-y-3">
                    <h1 className="text-3xl font-bold text-foreground">
                        You're Offline
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        It looks like you've lost your internet connection.
                    </p>
                </div>

                <div className="space-y-4 rounded-2xl bg-card p-6 shadow-lg">
                    <Car className="w-12 h-12 text-amber-600 mx-auto" />
                    <p className="text-foreground/80">
                        Don't worry! You can still view your cached bookings and browse previously loaded content.
                    </p>
                </div>

                <div className="space-y-3">
                    <Button
                        onClick={() => window.location.reload()}
                        className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold py-6 rounded-xl shadow-lg"
                    >
                        Try Again
                    </Button>

                    <Link href="/">
                        <Button
                            variant="outline"
                            className="w-full border-2 border-amber-500 text-amber-600 hover:bg-amber-50 font-semibold py-6 rounded-xl"
                        >
                            Go to Home
                        </Button>
                    </Link>
                </div>

                <p className="text-sm text-muted-foreground">
                    Please check your internet connection and try again
                </p>
            </div>
        </div>
    );
}
