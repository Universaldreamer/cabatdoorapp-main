"use client"

import { Logo } from '@/components/logo/logo';
import i18n from '@/i18n/config';
import { useEffect, useState } from 'react';
import { I18nextProvider } from 'react-i18next';

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Ensure i18n is initialized
    if (!i18n.isInitialized) {
      i18n.init().then(() => {
        setIsInitialized(true);
      });
    } else {
      setIsInitialized(true);
    }
  }, []);

  // Show loading state while initializing
if (!isInitialized) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh', // Full viewport height
      width: '100vw',  // Full viewport width
      position: 'fixed',
      top: 0,
      left: 0,
      backgroundColor: 'white', // Optional: add background color
    }}>
      <Logo />
    </div>
  );
}

  return (
    <I18nextProvider i18n={i18n}>
      {children}
    </I18nextProvider>
  );
}