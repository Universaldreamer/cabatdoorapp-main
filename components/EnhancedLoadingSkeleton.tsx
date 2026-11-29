'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface EnhancedLoadingSkeletonProps {
    className?: string;
    variant?: 'text' | 'circular' | 'rectangular' | 'card';
    width?: string | number;
    height?: string | number;
    count?: number;
}

export const EnhancedLoadingSkeleton = ({
    className,
    variant = 'rectangular',
    width,
    height,
    count = 1
}: EnhancedLoadingSkeletonProps) => {
    const getVariantClasses = () => {
        switch (variant) {
            case 'text':
                return 'h-4 rounded';
            case 'circular':
                return 'rounded-full aspect-square';
            case 'card':
                return 'h-48 rounded-xl';
            case 'rectangular':
            default:
                return 'h-12 rounded-lg';
        }
    };

    const skeletonElement = (
        <motion.div
            className={cn(
                'skeleton bg-muted relative overflow-hidden',
                getVariantClasses(),
                className
            )}
            style={{ width, height }}
            initial={{ opacity: 0.6 }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
            {/* Shimmer Effect */}
            <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
        </motion.div>
    );

    if (count === 1) {
        return skeletonElement;
    }

    return (
        <div className="space-y-3">
            {Array.from({ length: count }).map((_, index) => (
                <React.Fragment key={index}>
                    {skeletonElement}
                </React.Fragment>
            ))}
        </div>
    );
};

// Preset Skeleton Components
export const VehicleCardSkeleton = () => (
    <div className="card-premium p-6 space-y-4">
        <EnhancedLoadingSkeleton variant="rectangular" height="200px" />
        <EnhancedLoadingSkeleton variant="text" width="60%" />
        <EnhancedLoadingSkeleton variant="text" width="80%" />
        <EnhancedLoadingSkeleton variant="text" width="40%" />
        <EnhancedLoadingSkeleton variant="rectangular" height="48px" className="mt-4" />
    </div>
);

export const BookingFormSkeleton = () => (
    <div className="space-y-4">
        <EnhancedLoadingSkeleton variant="rectangular" height="56px" />
        <EnhancedLoadingSkeleton variant="rectangular" height="56px" />
        <EnhancedLoadingSkeleton variant="rectangular" height="120px" />
        <EnhancedLoadingSkeleton variant="rectangular" height="48px" className="mt-6" />
    </div>
);
