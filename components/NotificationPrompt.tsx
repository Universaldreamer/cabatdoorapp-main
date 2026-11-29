"use client";

import { useState, useEffect } from 'react';
import { Bell, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useFirebase } from '@/provider/FirebaseProvider';
import { toast } from 'sonner';

export const NotificationPrompt = () => {
  const { permission, requestPermission } = useFirebase();
  const [showPrompt, setShowPrompt] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Check if user has dismissed the prompt before
    const dismissedBefore = localStorage.getItem('notification-prompt-dismissed');
    if (dismissedBefore) {
      setDismissed(true);
      return;
    }

    // Show prompt if notifications are not granted and not denied
    if (permission === 'default' && !dismissed) {
      // Delay showing the prompt to not interrupt user immediately
      const timer = setTimeout(() => {
        setShowPrompt(true);
      }, 3000);

      return () => clearTimeout(timer);
    }

    // Hide prompt if permission is granted or denied
    if (permission === 'granted' || permission === 'denied') {
      setShowPrompt(false);
    }
  }, [permission, dismissed]);

  const handleEnableNotifications = async () => {
    const granted = await requestPermission();
    if (granted) {
      toast.success('Notifications enabled! You\'ll receive updates about your bookings.');
      setShowPrompt(false);
    } else {
      toast.error('Notification permission denied. You can enable it later in your browser settings.');
      setShowPrompt(false);
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    setDismissed(true);
    localStorage.setItem('notification-prompt-dismissed', 'true');
  };

  if (!showPrompt || dismissed) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 max-w-sm">
      <Card className="shadow-lg border-2">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Bell className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-sm mb-1">Stay Updated!</h4>
              <p className="text-xs text-muted-foreground mb-3">
                Get instant notifications about your booking status, driver assignments, and ride updates.
              </p>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={handleEnableNotifications}
                  className="text-xs h-8"
                >
                  Enable Notifications
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleDismiss}
                  className="text-xs h-8"
                >
                  <X className="w-3 h-3 mr-1" />
                  Not Now
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
