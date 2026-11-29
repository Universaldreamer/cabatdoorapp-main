"use client";

import { useEffect } from 'react';

export function ServiceWorkerRegistration() {
    useEffect(() => {
        if (!('serviceWorker' in navigator)) {
            return;
        }

        let isMounted = true;
        let refreshing = false;

        // Auto-reload the page the moment a new service worker takes control.
        // This ensures users see the latest production build without a hard refresh.
        navigator.serviceWorker.addEventListener('controllerchange', () => {
            if (refreshing) return;
            refreshing = true;
            console.log('[SW] New build activated — reloading page.');
            window.location.reload();
        });

        navigator.serviceWorker
            .register('/sw.js', { scope: '/' })
            .then((registration) => {
                if (!isMounted) {
                    return;
                }

                console.log('[SW] Registered successfully:', registration);

                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    if (!newWorker) {
                        return;
                    }

                    newWorker.addEventListener('statechange', () => {
                        // New SW is installed and waiting — force it to activate immediately.
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            console.log('[SW] New build detected — skipping wait, activating now...');
                            newWorker.postMessage({ type: 'SKIP_WAITING' });
                        }
                    });
                });
            })
            .catch((error) => {
                console.error('[SW] Registration failed:', error);
            });

        return () => {
            isMounted = false;
        };
    }, []);

    return null;
}
