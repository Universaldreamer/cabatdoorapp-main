const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '';
const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '';
const isValidFirebaseSwConfig =
  apiKey.startsWith('AIza') &&
  Boolean(process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) &&
  Boolean(appId) &&
  !appId.includes('1:123456789012:web:abcdef123456');

const firebaseWorkerSource = isValidFirebaseSwConfig
  ? `
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: ${JSON.stringify(apiKey)},
  authDomain: ${JSON.stringify(process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '')},
  projectId: ${JSON.stringify(process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '')},
  storageBucket: ${JSON.stringify(process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '')},
  messagingSenderId: ${JSON.stringify(process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '')},
  appId: ${JSON.stringify(appId)},
  measurementId: ${JSON.stringify(process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || '')}
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const notificationTitle = payload.notification?.title || 'Cab At Door Notification';
  const notificationOptions = {
    body: payload.notification?.body || 'You have a new notification',
    icon: '/icon-192x192.png',
    badge: '/icon-72x72.png',
    tag: payload.data?.bookingId || 'general',
    data: payload.data || {},
    requireInteraction: true
  };

  return self.registration.showNotification(notificationTitle, notificationOptions);
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const urlToOpen = event.notification.data?.url || '/';
  event.waitUntil(clients.openWindow(urlToOpen));
});
`
  : `// Firebase messaging is disabled because NEXT_PUBLIC_FIREBASE_* config is missing or invalid.`;

export function GET() {
  return new Response(firebaseWorkerSource, {
    headers: {
      'Content-Type': 'application/javascript; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}
