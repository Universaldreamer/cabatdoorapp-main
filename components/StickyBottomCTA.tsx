'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { IndianRupee, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface StickyBottomCTAProps {
    price: number;
    onBook: () => void;
    show?: boolean;
    loading?: boolean;
    buttonText?: string;
}

export const StickyBottomCTA = ({
    price,
    onBook,
    show = true,
    loading = false,
    buttonText
}: StickyBottomCTAProps) => {
    const { t } = useTranslation();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show CTA when user scrolls down 200px
            setIsVisible(window.scrollY > 200);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (!show) return null;

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    className="fixed bottom-0 left-0 right-0 z-40 md:hidden"
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                    {/* Backdrop blur container */}
                    <div className="glass-strong border-t border-border/50 shadow-2xl">
                        <div className="container mx-auto px-4 py-3">
                            <div className="flex items-center justify-between gap-3">
                                {/* Price Display */}
                                <motion.div
                                    className="flex items-center gap-2"
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.1 }}
                                >
                                    <div className="flex flex-col">
                                        <span className="text-xs text-muted-foreground">
                                            {t('booking.totalFare') || 'Total Fare'}
                                        </span>
                                        <div className="flex items-center gap-1">
                                            <IndianRupee className="h-5 w-5 text-primary" />
                                            <motion.span
                                                className="text-2xl font-bold text-primary"
                                                key={price}
                                                initial={{ scale: 1.2 }}
                                                animate={{ scale: 1 }}
                                                transition={{ type: "spring", stiffness: 500 }}
                                            >
                                                {price.toFixed(0)}
                                            </motion.span>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Book Button */}
                                <motion.div
                                    initial={{ x: 20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="flex-1 max-w-[12.5rem]"
                                >
                                    <Button
                                        onClick={onBook}
                                        disabled={loading}
                                        className="w-full btn-ripple bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-base font-semibold shadow-lg"
                                        size="lg"
                                    >
                                        {loading ? (
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                                            />
                                        ) : (
                                            <>
                                                {buttonText || t('booking.book') || 'Book Now'}
                                                <ArrowRight className="ml-2 h-5 w-5" />
                                            </>
                                        )}
                                    </Button>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
