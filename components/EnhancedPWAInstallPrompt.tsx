"use client";

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BeforeInstallPromptEvent extends Event {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function EnhancedPWAInstallPrompt() {
    const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
    const [showInstallButton, setShowInstallButton] = useState(false);
    const [isStandalone, setIsStandalone] = useState(false);

    useEffect(() => {
        // Check if app is already installed
        const checkStandalone = () => {
            const isStandaloneMode = window.matchMedia('(display-mode: standalone)').matches ||
                (window.navigator as any).standalone ||
                document.referrer.includes('android-app://');
            setIsStandalone(isStandaloneMode);
        };

        checkStandalone();

        // Listen for beforeinstallprompt event
        const handleBeforeInstallPrompt = (e: Event) => {
            console.log('✅ PWA install prompt available');
            // Prevent the mini-infobar from appearing on mobile
            e.preventDefault();
            // Stash the event so it can be triggered later
            setDeferredPrompt(e as BeforeInstallPromptEvent);
            // Show our custom install button
            setShowInstallButton(true);
        };

        // Listen for app installed event
        const handleAppInstalled = () => {
            console.log('✅ PWA installed successfully');
            setShowInstallButton(false);
            setDeferredPrompt(null);
        };

        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
        window.addEventListener('appinstalled', handleAppInstalled);

        return () => {
            window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
            window.removeEventListener('appinstalled', handleAppInstalled);
        };
    }, []);

    const handleInstallClick = async () => {
        if (!deferredPrompt) {
            console.log('❌ No install prompt available');
            // Show manual install instructions
            alert('To install this app:\n\n1. Click the menu (⋮) in Chrome\n2. Select "Install CabAtDoor"\n\nOr look for the install icon (⊕) in the address bar.');
            return;
        }

        // Show the install prompt
        deferredPrompt.prompt();

        // Wait for the user to respond to the prompt
        const { outcome } = await deferredPrompt.userChoice;

        console.log(`User response: ${outcome}`);

        if (outcome === 'accepted') {
            console.log('✅ User accepted the install prompt');
        } else {
            console.log('❌ User dismissed the install prompt');
        }

        // Clear the deferredPrompt
        setDeferredPrompt(null);
        setShowInstallButton(false);
    };

    const handleDismiss = () => {
        setShowInstallButton(false);
        // Store permanent dismissal in localStorage
        if (typeof window !== 'undefined') {
            localStorage.setItem('pwa-install-dismissed-forever', 'true');
        }
    };

    // Don't show if already installed
    if (isStandalone) {
        return null;
    }

    const dismissedForever = typeof window !== 'undefined' ? localStorage.getItem('pwa-install-dismissed-forever') : null;
    if (dismissedForever === 'true') {
        return null;
    }

    return (
        <AnimatePresence>
            {showInstallButton && (
                <motion.div
                    className="fixed bottom-[4rem] md:bottom-8 right-4 z-40 max-w-sm w-[calc(100%-2rem)] md:w-full"
                    initial={{ y: 100, opacity: 0, scale: 0.8 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    exit={{ y: 100, opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                >
                    <div className="bg-card rounded-3xl shadow-[0_1.25rem_3.125rem_rgba(0,0,0,0.2)] p-4 md:p-5 border border-primary/20 relative overflow-hidden">
                        {/* Subtle background glow */}
                        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-[8rem] h-[8rem] bg-primary/20 rounded-full blur-[2rem] pointer-events-none" />

                        {/* Close Button - Enhanced Touch Target */}
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleDismiss();
                            }}
                            className="absolute top-[0.75rem] right-[0.75rem] p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-all z-20 touch-manipulation active:scale-95"
                            aria-label="Dismiss Installation"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Content */}
                        <div className="flex items-start gap-4 mb-4 relative z-10 pt-2">
                            <div className="p-2.5 rounded-xl bg-primary/15 shrink-0 border border-primary/20">
                                <Download className="w-6 h-6 text-primary drop-shadow-sm" />
                            </div>
                            <div className="flex-1 pr-6">
                                <h3 className="font-bold text-base mb-1 text-foreground leading-tight">
                                    Install CabAtDoor App
                                </h3>
                                <p className="text-[0.7rem] md:text-[0.8125rem] text-muted-foreground leading-relaxed line-clamp-1 sm:line-clamp-none">
                                    Install our app for lightning-fast access and a premium experience!
                                </p>
                            </div>
                        </div>

                        {/* Install Button */}
                        <Button
                            onClick={handleInstallClick}
                            className="w-full h-[2.25rem] md:h-[2.75rem] rounded-xl font-bold uppercase tracking-wider text-[0.7rem] md:text-[0.75rem]"
                            size="sm"
                        >
                            <Download className="w-3.5 h-3.5 mr-2" />
                            Install App
                        </Button>

                        {/* Benefits - Hidden on very small mobiles to save space */}
                        <div className="mt-3 pt-3 border-t border-border/50 hidden xs:block">
                            <p className="text-[0.625rem] font-black uppercase tracking-widest text-muted-foreground/60 mb-2">Benefits:</p>
                            <ul className="text-[0.75rem] text-muted-foreground space-y-[0.325rem]">
                                <li className="flex items-center gap-1.5 leading-none">
                                    <span className="text-primary font-bold">✓</span> <span className="pt-0.5">Quick access from home screen</span>
                                </li>
                                <li className="flex items-center gap-1.5 leading-none">
                                    <span className="text-primary font-bold">✓</span> <span className="pt-0.5">Works offline</span>
                                </li>
                                <li className="flex items-center gap-1.5 leading-none">
                                    <span className="text-primary font-bold">✓</span> <span className="pt-0.5">Faster performance</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
