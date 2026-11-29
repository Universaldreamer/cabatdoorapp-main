// Firebase configuration and utilities
import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage, Messaging } from 'firebase/messaging';
import { getAnalytics, Analytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

const hasFirebaseMessagingConfig = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.authDomain &&
  firebaseConfig.projectId &&
  firebaseConfig.storageBucket &&
  firebaseConfig.messagingSenderId &&
  firebaseConfig.appId &&
  process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY
);

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Messaging
let messaging: Messaging | null = null;
let analytics: Analytics | null = null;

if (typeof window !== 'undefined') {
  try {
    if (hasFirebaseMessagingConfig) {
      messaging = getMessaging(app);
      
      // Initialize Analytics
      isSupported().then(yes => {
        if (yes) {
          analytics = getAnalytics(app);
        }
      });
    } else {
      console.warn('Firebase messaging config is incomplete');
    }
  } catch (error) {
    console.warn('Firebase messaging initialization failed:', error);
  }
}

export { messaging, analytics };

export const requestNotificationPermission = async (): Promise<string | null> => {
  try {
    if (!messaging) {
      console.warn('Firebase messaging not available');
      return null;
    }

    if (!('serviceWorker' in navigator) || !('Notification' in window)) {
      console.warn('Service workers or notifications are not supported');
      return null;
    }

    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      const serviceWorkerRegistration = await navigator.serviceWorker.register('/firebase-messaging-sw.js', {
        scope: '/',
      });

      const token = await getToken(messaging, {
        vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
        serviceWorkerRegistration,
      });
      return token;
    } else {
      console.log('Notification permission denied');
      return null;
    }
  } catch (error) {
    console.error('Error requesting notification permission:', error);
    return null;
  }
};

export const onMessageListener = () =>
  new Promise((resolve) => {
    if (!messaging) {
      resolve(null);
      return;
    }

    onMessage(messaging, (payload) => {
      resolve(payload);
    });
  });

export const sendNotification = async (token: string, title: string, body: string, data?: any) => {
  try {
    // This would typically be called from your backend
    // For now, we'll use the browser notification API as fallback
    if ('serviceWorker' in navigator && 'Notification' in window) {
      const registration = await navigator.serviceWorker.ready;
      await registration.showNotification(title, {
        body,
        icon: '/icon-192x192.png',
        badge: '/icon-192x192.png',
        data,
        tag: data?.bookingId || 'general',
      });
    }
  } catch (error) {
    console.error('Error sending notification:', error);
  }
};
