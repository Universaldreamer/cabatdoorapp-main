"use client";

import { createContext, useContext, ReactNode } from 'react';
import { useFirebaseMessaging } from '@/hooks/useFirebaseMessaging';

interface FirebaseContextType {
  token: string | null;
  permission: NotificationPermission;
  requestPermission: () => Promise<boolean>;
}

const FirebaseContext = createContext<FirebaseContextType | null>(null);

export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (!context) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
};

export function FirebaseProvider({ children }: { children: ReactNode }) {
  const firebaseData = useFirebaseMessaging();

  return (
    <FirebaseContext.Provider value={firebaseData}>
      {children}
    </FirebaseContext.Provider>
  );
}
