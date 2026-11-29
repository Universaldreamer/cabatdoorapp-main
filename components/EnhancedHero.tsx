"use client"

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { useTranslation } from 'react-i18next';

interface EnhancedHeroProps {
    align?: 'left' | 'center';
}

const EnhancedHero = ({ align = 'center' }: EnhancedHeroProps) => {
    const { t } = useTranslation();

    const isLeft = align === 'left';

    // GUARANTEED English text fallback to prevent key display
    const getTranslation = (key: string, fallback: string) => {
        const val = t(key);
        // If the translation returns the key itself, it means it's missing
        if (val === key || !val) return fallback;
        return val;
    };

    return (
        <motion.div
            className={`relative z-10 ${isLeft ? 'text-left' : 'text-center'} max-w-4xl ${!isLeft && 'mx-auto'}`}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
        >
            {/* Badge */}
            <motion.div variants={fadeInUp} className="mb-6">
                <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[0.625rem] font-black capitalize tracking-[0.2em] text-primary shadow-sm shadow-primary/5">
                    ⚡ {getTranslation('hero.badge', 'Book Your Ride in 60 Seconds')}
                </span>
            </motion.div>

            {/* Main Heading with strictly improved line-height */}
            <motion.h1
                variants={fadeInUp}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl font-black tracking-tighter mb-6 text-foreground leading-[1.1] lg:leading-[1.15]"
            >
                <span className="block mb-2">
                    {getTranslation('hero.title_part1', 'Book Outstation Cab from ₹9/Km')}
                </span>
                <span className="text-linear-primary block">
                    {getTranslation('hero.title_part2', 'Bihar, UP, Bengal & Jharkhand')}
                </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
                variants={fadeInUp}
                className={`text-base md:text-lg text-muted-foreground mb-8 max-w-xl font-medium leading-relaxed ${!isLeft && 'mx-auto'}`}
            >
                {getTranslation('hero.subtitle', 'Reliable outstation cab booking 24x7. Swift Dzire ₹10/km | Sedan ₹11/km | SUV ₹14/km.')}
            </motion.p>

            {/* Trust Indicators */}
            <motion.div
                variants={fadeInUp}
                className={`flex flex-wrap items-center gap-3 mb-8 ${!isLeft && 'justify-center'}`}
            >
                {[
                    { icon: '✓', color: 'green', text: getTranslation('common.verifiedDrivers', 'Verified Drivers') },
                    { icon: '24/7', color: 'blue', text: getTranslation('common.available24x7', '24/7 Support') },
                    { icon: '₹', color: 'amber', text: getTranslation('common.fromPrice', '₹9/km') }
                ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-card border border-border/40 shadow-sm">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                            item.color === 'green' ? 'bg-green-500/10 text-green-500' :
                            item.color === 'blue' ? 'bg-blue-500/10 text-blue-500' :
                            'bg-amber-500/10 text-amber-500'
                        }`}>
                            {item.icon}
                        </div>
                        <span className="text-[0.625rem] font-bold capitalize tracking-widest opacity-80">{item.text}</span>
                    </div>
                ))}
            </motion.div>


        </motion.div>
    );
};

export default EnhancedHero;
