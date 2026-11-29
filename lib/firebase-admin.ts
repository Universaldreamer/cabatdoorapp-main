import 'server-only';

import { App, cert, getApps, initializeApp } from 'firebase-admin/app';
import { getMessaging } from 'firebase-admin/messaging';

let firebaseAdminApp: App | null = null;

function getFirebasePrivateKey() {
  return process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');
}

export function isFirebaseAdminConfigured() {
  return Boolean(
    process.env.FIREBASE_PROJECT_ID &&
    process.env.FIREBASE_CLIENT_EMAIL &&
    getFirebasePrivateKey()
  );
}

export function getFirebaseAdminApp() {
  if (!isFirebaseAdminConfigured()) {
    return null;
  }

  if (firebaseAdminApp) {
    return firebaseAdminApp;
  }

  const existingApp = getApps()[0];
  if (existingApp) {
    firebaseAdminApp = existingApp;
    return firebaseAdminApp;
  }

  firebaseAdminApp = initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: getFirebasePrivateKey(),
    }),
  });

  return firebaseAdminApp;
}

export interface FirebasePushPayload {
  token: string;
  title: string;
  body: string;
  data?: Record<string, string>;
  url?: string;
  icon?: string;
  badge?: string;
}

export async function sendFirebasePushNotification(payload: FirebasePushPayload) {
  const app = getFirebaseAdminApp();

  if (!app) {
    throw new Error('Firebase Admin is not configured');
  }

  return getMessaging(app).send({
    token: payload.token,
    notification: {
      title: payload.title,
      body: payload.body,
    },
    data: {
      ...(payload.data || {}),
      url: payload.url || '/',
    },
    webpush: {
      fcmOptions: {
        link: payload.url || '/',
      },
      notification: {
        icon: payload.icon || '/icon-192x192.png',
        badge: payload.badge || '/icon-72x72.png',
        requireInteraction: true,
      },
    },
  });
}
