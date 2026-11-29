'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, IndianRupee, MapPin, Clock, Info, Star } from 'lucide-react';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import { scaleIn, cardHover } from '@/lib/animations';

interface EnhancedCarCardProps {
    car: any;
    onBookNow: (car: any) => void;
    tripType?: string;
    isPopular?: boolean;
}

export default function EnhancedCarCard({
    car,
    onBookNow,
    tripType = 'oneWay',
    isPopular = false
}: EnhancedCarCardProps) {
    const { t } = useTranslation();
    const [isHovered, setIsHovered] = useState(false);
    const isRoundTrip = tripType === 'roundTrip' || car.tripType === 'roundTrip';

    const carImage = car.image || 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop';

    return (
        <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            whileHover={{
                y: -8,
                transition: { duration: 0.3 }
            }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
        >
            <Card className="card-premium overflow-hidden relative group">
                {/* Popular Badge */}
                {isPopular && (
                    <motion.div
                        className="absolute top-0 right-0 z-20"
                        initial={{ x: 100, rotate: 45 }}
                        animate={{ x: 0, rotate: 0 }}
                        transition={{ delay: 0.3, type: "spring" }}
                    >
                        <div className="bg-primary text-primary-foreground px-6 py-1 shadow-lg flex items-center gap-1">
                            <Star className="w-4 h-4 fill-current" />
                            <span className="text-xs font-bold">Most Popular</span>
                        </div>
                    </motion.div>
                )}

                {/* Image Section with Zoom Effect */}
                <div className="relative h-48 w-full bg-gradient-to-br from-muted to-muted/50 overflow-hidden">
                    <motion.div
                        className="relative w-full h-full"
                        animate={{ scale: isHovered ? 1.1 : 1 }}
                        transition={{ duration: 0.4 }}
                    >
                        {car.image ? (
                            <Image
                                src={car.image}
                                alt={car.carTypeName}
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                className="object-cover"
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.src = 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop';
                                }}
                            />
                        ) : (
                            <div className="flex items-center justify-center h-full">
                                <div className="text-center">
                                    <Users className="w-12 h-12 mx-auto text-muted-foreground mb-2" />
                                    <p className="text-muted-foreground font-semibold">{car.carTypeName}</p>
                                </div>
                            </div>
                        )}
                    </motion.div>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Price Badge with Pulse */}
                    <motion.div
                        className="absolute top-3 right-3 bg-secondary text-secondary-foreground px-3 py-1 rounded-full flex items-center gap-1 shadow-lg"
                        animate={isHovered ? { scale: [1, 1.1, 1] } : {}}
                        transition={{ duration: 0.6, repeat: isHovered ? Infinity : 0 }}
                    >
                        <IndianRupee className="h-4 w-4" />
                        <span className="text-lg font-bold">{car.totalPrice.toFixed(0)}</span>
                    </motion.div>

                    {/* Round Trip Badge */}
                    {isRoundTrip && (
                        <div className="absolute top-3 left-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                            🔄 {t('booking.roundTrip')}
                        </div>
                    )}
                </div>

                <CardHeader>
                    <CardTitle className="flex items-center justify-between text-xl">
                        <span>{car.carTypeName}</span>
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2 text-base">
                        <Users className="h-4 w-4" />
                        <span>{t('vehicles.upTo')} {car.capacity} {t('vehicles.persons')}</span>
                    </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                    {car.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2">{car.description}</p>
                    )}

                    {/* Pricing Section */}
                    {isRoundTrip ? (
                        // Round Trip Pricing Display
                        <motion.div
                            className="bg-primary/5 rounded-lg p-4 space-y-3 border border-primary/20"
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.2 }}
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-semibold text-primary">
                                    {t('booking.roundTripFareBreakdown')}
                                </span>
                                {car.minKmApplied && (
                                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                                        {t('booking.minKmApplied')}
                                    </span>
                                )}
                            </div>

                            {/* Fare Details */}
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between text-muted-foreground">
                                    <span>{t('booking.distanceCharge')}</span>
                                    <span>₹{car.fareBreakdown?.distanceCharge.toFixed(2) || car.basePrice.toFixed(2)}</span>
                                </div>

                                {car.fareBreakdown?.driverAllowance > 0 && (
                                    <div className="flex justify-between text-muted-foreground">
                                        <span>{t('booking.driverAllowance')}</span>
                                        <span>₹{car.fareBreakdown.driverAllowance.toFixed(2)}</span>
                                    </div>
                                )}

                                <div className="flex justify-between font-bold text-base border-t pt-2">
                                    <span>{t('booking.totalFare')}</span>
                                    <span className="text-primary">₹{car.totalPrice.toFixed(2)}</span>
                                </div>
                            </div>

                            {/* Round Trip Benefits */}
                            <div className="text-xs text-muted-foreground space-y-1 pt-2 border-t">
                                <div className="flex items-center gap-1">
                                    <Info className="w-3 h-3" />
                                    <span className="font-medium">{t('booking.includes')}:</span>
                                </div>
                                <div className="pl-4 space-y-0.5">
                                    <div>• {t('booking.bothWaysCovered')}</div>
                                    <div>• {t('booking.driverBataIncluded')}</div>
                                    <div>• {t('booking.sameDriverGuaranteed')}</div>
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        // One Way Pricing Display
                        <div className="space-y-2 text-sm bg-muted/50 rounded-lg p-3">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <MapPin className="h-4 w-4" />
                                    <span>{t('vehicles.distance')}:</span>
                                </div>
                                <span className="font-semibold">{car.distanceText || `${car.distance} km`}</span>
                            </div>

                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Clock className="h-4 w-4" />
                                    <span>{t('vehicles.duration')}:</span>
                                </div>
                                <span className="font-semibold">{car.durationText || 'N/A'}</span>
                            </div>

                            <div className="flex justify-between items-center border-t pt-2">
                                <span className="text-muted-foreground">{t('vehicles.extraDistance')}:</span>
                                <span className="font-semibold text-primary">₹20/{t('vehicles.perKm')}</span>
                            </div>
                        </div>
                    )}

                    {/* Common Trip Info for Round Trip */}
                    {isRoundTrip && (
                        <div className="space-y-2 text-sm bg-muted/50 rounded-lg p-3">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <MapPin className="h-4 w-4" />
                                    <span>{t('vehicles.distance')}:</span>
                                </div>
                                <span className="font-semibold">{car.distanceText || `${car.distance} km (${t('booking.oneWay')})`}</span>
                            </div>

                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Clock className="h-4 w-4" />
                                    <span>{t('vehicles.duration')}:</span>
                                </div>
                                <span className="font-semibold">{car.durationText || 'N/A'}</span>
                            </div>
                        </div>
                    )}

                    {/* Exclusions Note */}
                    <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3">
                        <p className="text-xs text-yellow-800 dark:text-yellow-200">
                            <strong>⚠️ {t('vehicles.excludes')}:</strong> {t('vehicles.exclusionsList')}
                        </p>
                    </div>

                    {/* Book Now Button with Ripple */}
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <Button
                            onClick={() => onBookNow(car)}
                            className="w-full btn-ripple bg-primary hover:bg-primary/90 text-primary-foreground"
                            size="lg"
                        >
                            {t('booking.book')} - ₹{car.totalPrice.toFixed(0)}
                        </Button>
                    </motion.div>
                </CardContent>
            </Card>
        </motion.div>
    );
}
