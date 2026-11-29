"use client";

import { useEffect, useState } from 'react';
import { messaging, requestNotificationPermission, onMessageListener, sendNotification } from '@/lib/firebase';
import { toast } from 'sonner';

export const useFirebaseMessaging = () => {
  const [token, setToken] = useState<string | null>(null);
  const [permission, setPermission] = useState<NotificationPermission>('default');

  useEffect(() => {
    if (!('Notification' in window) || !('serviceWorker' in navigator)) {
      console.log('Notifications not supported');
      return;
    }

    setPermission(Notification.permission);

    const initializeNotifications = async () => {
      const fcmToken = await requestNotificationPermission();
      if (fcmToken) {
        setToken(fcmToken);
        setPermission('granted');

        // Send token to backend for storage
        try {
          await fetch('/api/notifications/register-token', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ token: fcmToken }),
          });
        } catch (error) {
          console.error('Failed to register token:', error);
        }
      }
    };

    // Initialize notifications if permission is already granted
    if (Notification.permission === 'granted') {
      initializeNotifications();
    }

    onMessageListener().then((payload: any) => {
      if (payload) {
        const { title, body, data } = payload.notification || payload.data || {};

        // Show toast notification
        toast(title || 'New Notification', {
          description: body,
          duration: 5000,
        });

        // Also show browser notification if possible
        if (permission === 'granted') {
          sendNotification(token || '', title || 'New Notification', body || '', data);
        }
      }
    });
  }, []);

  const requestPermission = async () => {
    const fcmToken = await requestNotificationPermission();
    if (fcmToken) {
      setToken(fcmToken);
      setPermission('granted');
      try {
        await fetch('/api/notifications/register-token', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ token: fcmToken }),
        });
      } catch (error) {
        console.error('Failed to register token:', error);
      }
      return true;
    }
    return false;
  };

  return {
    token,
    permission,
    requestPermission,
  };
};
