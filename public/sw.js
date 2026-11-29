// Service Worker for PWA
// ⚠️ Bump CACHE_VERSION on every production deployment to force cache purge.
const CACHE_VERSION = '2';
const CACHE_NAME = `cabatdoor-v${CACHE_VERSION}`;
const RUNTIME_CACHE = `cabatdoor-runtime-v${CACHE_VERSION}`;

// Assets to cache on install
const PRECACHE_URLS = [
    '/',
    '/offline',
    '/icon-192x192.png',
    '/icon-512x512.png',
    '/logo.png',
    '/favicon.ico'
];

// Install event - cache essential assets
self.addEventListener('install', (event) => {
    console.log('[Service Worker] Installing...');
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('[Service Worker] Precaching assets');
                return cache.addAll(PRECACHE_URLS);
            })
            .then(() => self.skipWaiting())
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
    console.log('[Service Worker] Activating...');
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames
                    .filter((cacheName) => {
                        return cacheName !== CACHE_NAME && cacheName !== RUNTIME_CACHE;
                    })
                    .map((cacheName) => {
                        console.log('[Service Worker] Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    })
            );
        }).then(() => self.clients.claim())
    );
});

// Fetch event - network first, fall back to cache
self.addEventListener('fetch', (event) => {
    // Skip cross-origin requests
    if (!event.request.url.startsWith(self.location.origin)) {
        return;
    }

    // Skip non-GET requests
    if (event.request.method !== 'GET') {
        return;
    }

    event.respondWith(
        caches.match(event.request).then((cachedResponse) => {
            // Return cached response if found
            if (cachedResponse) {
                // Update cache in background
                fetch(event.request).then((response) => {
                    if (response && response.status === 200) {
                        caches.open(RUNTIME_CACHE).then((cache) => {
                            cache.put(event.request, response);
                        });
                    }
                }).catch(() => {
                    // Network request failed, but we have cache
                });
                return cachedResponse;
            }

            // Not in cache, fetch from network
            return fetch(event.request).then((response) => {
                // Don't cache if not a valid response
                if (!response || response.status !== 200 || response.type === 'error') {
                    return response;
                }

                // Clone the response
                const responseToCache = response.clone();

                // Cache the fetched response
                caches.open(RUNTIME_CACHE).then((cache) => {
                    cache.put(event.request, responseToCache);
                });

                return response;
            }).catch(() => {
                // Network request failed and not in cache
                // Return offline page for navigation requests
                if (event.request.mode === 'navigate') {
                    return caches.match('/offline');
                }
                return new Response('Offline', { status: 503 });
            });
        })
    );
});

// Handle push notifications
self.addEventListener('push', (event) => {
    console.log('[Service Worker] Push received:', event);

    let notificationData = {};

    try {
        notificationData = event.data ? event.data.json() : {};
    } catch (e) {
        notificationData = {
            title: 'CabAtDoor',
            body: event.data ? event.data.text() : 'New notification'
        };
    }

    const title = notificationData.title || 'CabAtDoor';
    const options = {
        body: notificationData.body || 'You have a new notification',
        icon: '/icon-192x192.png',
        badge: '/icon-72x72.png',
        vibrate: [200, 100, 200],
        data: notificationData.data || {},
        tag: notificationData.tag || 'general',
        requireInteraction: true,
        actions: [
            {
                action: 'view',
                title: 'View',
                icon: '/icon-72x72.png'
            },
            {
                action: 'close',
                title: 'Close',
                icon: '/icon-72x72.png'
            }
        ]
    };

    event.waitUntil(
        self.registration.showNotification(title, options)
    );
});

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
    console.log('[Service Worker] Notification click:', event);
    console.log('[Service Worker] Notification data:', event.notification.data);

    event.notification.close();

    // Determine URL to open
    let urlToOpen = '/';

    if (event.action === 'view' || !event.action) {
        // Get URL from notification data
        urlToOpen = event.notification.data?.url || event.notification.data?.link || '/dashboard';
    } else if (event.action === 'close') {
        // Just close, don't open anything
        return;
    }

    // Ensure URL is absolute
    if (!urlToOpen.startsWith('http')) {
        urlToOpen = self.location.origin + urlToOpen;
    }

    console.log('[Service Worker] Opening URL:', urlToOpen);

    event.waitUntil(
        clients.matchAll({
            type: 'window',
            includeUncontrolled: true
        }).then((clientList) => {
            // Check if there's already a window open
            for (let i = 0; i < clientList.length; i++) {
                const client = clientList[i];
                // If we find an open window, focus it and navigate
                if ('focus' in client) {
                    return client.focus().then(() => {
                        // Navigate to the URL
                        if ('navigate' in client) {
                            return client.navigate(urlToOpen);
                        }
                        // Fallback: send message to client to navigate
                        return client.postMessage({
                            type: 'NAVIGATE',
                            url: urlToOpen
                        });
                    });
                }
            }
            // No window open, open a new one
            if (clients.openWindow) {
                return clients.openWindow(urlToOpen);
            }
        }).catch((error) => {
            console.error('[Service Worker] Error handling notification click:', error);
            // Fallback: try to open window anyway
            return clients.openWindow(urlToOpen);
        })
    );
});

// Handle messages from clients
self.addEventListener('message', (event) => {
    console.log('[Service Worker] Message received:', event.data);

    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});
