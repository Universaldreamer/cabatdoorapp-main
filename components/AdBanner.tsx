'use client';

import React, { useEffect, useState } from 'react';
import { Advertisement } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
import { X, Sparkles, Target, Zap } from 'lucide-react';
import api from '@/lib/api';

interface AdBannerProps {
  position: 'top' | 'bottom' | 'sidebar' | 'banner';
}

export default function AdBanner({ position }: AdBannerProps) {
  const [ads, setAds] = useState<Advertisement[]>([]);
  const [dismissedAds, setDismissedAds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAds = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await api.get(`/advertisements?position=${position}&isActive=true`);

        if (response.data && Array.isArray(response.data)) {
          setAds(response.data);
        } else {
          setAds([]);
        }
      } catch (error) {
        console.error('Error fetching ads:', error);
        setError('Failed to load advertisements');
        // Show sample ads for development/demo
        if (position === 'banner') {
          // setAds([
          //   {
          //     _id: 'sample-banner-1',
          //     title: '🎯 Special Offer: 20% Off First Ride!',
          //     description: 'Book your cab now and save big on your first journey',
          //     image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=300&fit=crop',
          //     link: '/booking',
          //     position,
          //     isActive: true
          //   }
          // ]);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchAds();
  }, [position]);

  const dismissAd = (adId: string) => {
    setDismissedAds((prev) => [...prev, adId]);
  };

  const visibleAds = ads.filter((ad) => !dismissedAds.includes(ad._id));

  // Loading state
  if (isLoading) {
    return (
      <div className="w-full h-32 md:h-48 animate-pulse bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-lg border border-primary/20 flex items-center justify-center">
        <div className="flex items-center gap-3">
          <Zap className="w-6 h-6 text-primary animate-bounce" />
          <span className="text-sm text-muted-foreground">Loading advertisement...</span>
          <div className="w-2 h-2 bg-primary rounded-full animate-ping"></div>
        </div>
      </div>
    );
  }

  // No ads available - show attractive placeholder
  if (visibleAds.length === 0 && !error) {
    return (
      <div className="relative w-full h-32 md:h-48 bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 rounded-lg border border-primary/20 overflow-hidden group">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 animate-pulse"></div>

        {/* Floating elements */}
        <div className="absolute top-3 left-3">
          <Sparkles className="w-5 h-5 text-primary animate-spin" />
        </div>
        <div className="absolute bottom-3 right-3">
          <Target className="w-4 h-4 text-accent animate-bounce" />
        </div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <Zap className="w-6 h-6 text-primary/60 animate-pulse" />
        </div>

        <div className="relative z-10 h-full flex items-center justify-center p-6">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 mb-3">
              <Target className="w-6 h-6 text-primary animate-pulse" />
              <span className="text-primary font-bold text-lg">Premium Ad Space</span>
            </div>
            <p className="text-muted-foreground text-sm">Your advertisement could be featured here</p>
            <div className="mt-2 flex justify-center gap-1">
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-accent rounded-full animate-bounce delay-100"></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-200"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visibleAds.length === 0) return null;

  const renderAd = (ad: Advertisement) => {
    const AdContent = (
      <div className="relative group transform transition-all duration-500 hover:scale-[1.01] animate-in fade-in slide-in-from-bottom-4">
        {/* Animated border effect */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-accent to-primary rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>

        {/* Dismiss button with enhanced animation */}
        <button
          onClick={() => dismissAd(ad._id)}
          className="absolute top-3 right-3 z-20 p-2 bg-black/70 hover:bg-black/90 rounded-full transition-all duration-200 hover:scale-110 animate-in fade-in slide-in-from-right-2"
          aria-label="Dismiss advertisement"
        >
          <X className="h-4 w-4 text-white" />
        </button>

        {/* Main ad container */}
        <div className="relative overflow-hidden rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 bg-white dark:bg-card">
          {/* Image with enhanced effects */}
          {ad.image && (
            <div className="relative overflow-hidden">
              <Image
                src={ad.image}
                alt={ad.title}
                width={position === 'sidebar' ? 300 : 1200}
                height={position === 'sidebar' ? 200 : 300}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  console.error('Image load error:', ad.image);
                  // Fallback to show content without image
                  e.currentTarget.style.display = 'none';
                }}
                priority={position === 'banner'}
              />

              {/* Animated overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-70 transition-opacity duration-300"></div>

              {/* Floating animation elements */}
              <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Sparkles className="w-6 h-6 text-primary animate-spin" />
              </div>
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                <Target className="w-5 h-5 text-accent animate-bounce" />
              </div>
            </div>
          )}

          {/* Content overlay with enhanced styling */}
          <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary animate-pulse" />
                <span className="text-primary font-bold text-sm uppercase tracking-wide">Featured</span>
              </div>
            </div>

            <h3 className="text-white font-bold text-xl md:text-2xl leading-tight mb-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
              {ad.title}
            </h3>

            {ad.description && (
              <p className="text-white/95 text-base leading-relaxed line-clamp-3 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {ad.description}
              </p>
            )}

            {/* Enhanced call-to-action */}
            {ad.link && (
              <div className="mt-4 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-6 duration-700">
                <div className="flex items-center gap-2 bg-primary/90 hover:bg-primary text-white px-4 py-2 rounded-full transition-colors duration-200">
                  <span className="font-semibold text-sm">Click Here</span>
                  <Target className="w-4 h-4 animate-pulse" />
                </div>
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-accent rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            )}
          </div>

          {/* Shimmer effect on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
          </div>
        </div>

        {/* Corner highlights */}
        <div className="absolute -top-1 -left-1 w-3 h-3 bg-primary rounded-full opacity-0 group-hover:opacity-100 animate-ping"></div>
        <div className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full opacity-0 group-hover:opacity-100 animate-pulse delay-150"></div>
        <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-primary rounded-full opacity-0 group-hover:opacity-100 animate-bounce delay-300"></div>
        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-accent rounded-full opacity-0 group-hover:opacity-100 animate-spin delay-500"></div>
      </div>
    );

    return ad.link ? (
      <Link href={ad.link} key={ad._id} className="block">
        {AdContent}
      </Link>
    ) : (
      <div key={ad._id} className="block">
        {AdContent}
      </div>
    );
  };

  return (
    <div className={`${position === 'sidebar' ? 'space-y-4' : 'mb-6'} animate-in fade-in slide-in-from-bottom-4 duration-700`}>
      {visibleAds.map(renderAd)}
    </div>
  );
}