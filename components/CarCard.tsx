
'use client';

// Updated Car Card Component with Round Trip Pricing Display
import { useTranslation } from 'react-i18next';
// Integrated with existing ResultsPage and BookingPage


import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, IndianRupee, MapPin, Clock, Info } from 'lucide-react';
import Image from 'next/image';

interface CarCardProps {
  car: any; // Matches PriceDetail type from your code
  onBookNow: (car: any) => void;
  tripType?: string;
}

export default function CarCard({ car, onBookNow, tripType = 'oneWay' }: CarCardProps) {
  const { t } = useTranslation();
  const isRoundTrip = tripType === 'roundTrip' || car.tripType === 'roundTrip';

  // Fallback image if no image provided
  const carImage = car.image || 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop';

  return (
    <div 
      className="group relative overflow-hidden bg-card border border-border/40 rounded-[2rem] p-4 hover:shadow-xl hover:border-primary/20 transition-all duration-300 cursor-pointer animate-in fade-in slide-in-from-bottom-2"
      onClick={() => onBookNow(car)}
    >
      <div className="flex items-center gap-4">
        {/* Car Image - Smaller and more compact */}
        <div className="relative w-24 h-20 shrink-0 bg-muted/20 rounded-xl overflow-hidden">
          {car.image ? (
            <Image
              src={car.image}
              alt={car.carTypeName}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              priority
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <Users className="w-6 h-6 text-muted-foreground/20" />
            </div>
          )}
        </div>

        {/* Car Info - Condensed */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-base font-black tracking-tight text-foreground truncate">{car.carTypeName}</h3>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="flex items-center gap-1 text-[0.5rem] font-bold text-muted-foreground uppercase tracking-tighter">
                  <Users className="h-2.5 w-2.5" /> {car.capacity} Seats
                </span>
                <span className="w-0.5 h-0.5 rounded-full bg-border"></span>
                <span className="text-[0.5rem] font-black text-emerald-500 uppercase tracking-tighter">
                  Available
                </span>
              </div>
            </div>
            <div className="text-right">
               <p className="text-[0.4375rem] font-black uppercase tracking-widest text-muted-foreground/60">Starting From</p>
               <p className="text-lg font-black tracking-tighter text-foreground">₹{car.totalPrice.toFixed(0)}</p>
            </div>
          </div>

          {/* Pricing Details / Exclusions Mini-bar - Smaller */}
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-border/30 pt-3">
             <div className="flex flex-wrap items-center gap-x-3 gap-y-1 flex-1">
               <div className="flex items-center gap-1 text-[0.5rem] font-bold text-muted-foreground">
                  <MapPin className="w-2.5 h-2.5 shrink-0 text-emerald-500" /> {car.distanceText || `${car.distance} km`}
               </div>
               <div className="flex items-center gap-1 text-[0.5rem] font-bold text-muted-foreground">
                  <Clock className="w-2.5 h-2.5 shrink-0 text-emerald-500" /> {car.durationText || 'N/A'}
               </div>
             </div>
             <div className="shrink-0">
               <Button
                variant="ghost" 
                size="sm"
                className="h-7 rounded-lg px-4 bg-primary text-primary-foreground shadow-sm font-black uppercase tracking-widest text-[0.5rem] hover:bg-primary/90 transition-all active:scale-95"
               >
                 Select
               </Button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}