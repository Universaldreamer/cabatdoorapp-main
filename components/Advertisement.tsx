'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { X, Sparkles, Target, TrendingUp } from 'lucide-react';
import api from '@/lib/api';

interface Ad {
  _id: string;
  title: string;
  description?: string;
  image: string;
  link?: string;
  position?: string;
  isActive?: boolean;
}

interface AdvertisementProps {
  placement: 'top' | 'bottom' | 'sidebar' | 'banner';
}

export const Advertisement = ({ placement }: AdvertisementProps) => {
  const [ads, setAds] = useState<Ad[]>([]);
  const [dismissedAds, setDismissedAds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAds = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await api.get(`/advertisements?position=${placement}&isActive=true`);
        console.log('Fetched ads for placement:', placement, response.data);

        if (response.data && Array.isArray(response.data)) {
          setAds(response.data);
        } else {
          setAds([]);
        }
      } catch (error) {
        console.error('Error fetching ads:', error);
        setError('Failed to load advertisements');
        // Show some sample ads for development/demo purposes
        setAds([
          {
            _id: 'sample-1',
            title: '🚗 Premium Cab Service',
            description: 'Get 20% off on your first booking',
            image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop',
            link: '/booking',
            position: placement,
            isActive: true
          }
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAds();
  }, [placement]);

  const dismissAd = (adId: string) => {
    setDismissedAds((prev) => [...prev, adId]);
  };

  const visibleAds = ads.filter((ad) => !dismissedAds.includes(ad._id));

  const isSidebarPlacement = placement === 'sidebar';
  const isTopPlacement = placement === 'top';

  const getImageDimensions = () => {
    if (isSidebarPlacement) {
      return { width: 300, height: 200 };
    }

    if (isTopPlacement) {
      return { width: 1200, height: 300 };
    }

    return { width: 1200, height: 360 };
  };

  // Get appropriate height classes based on placement
  const getHeightClasses = () => {
    if (isTopPlacement) {
      return 'min-h-32 md:min-h-48';
    }
    return 'h-32 md:h-48';
  };

  // Loading state with animation
  if (isLoading) {
    return (
      <div className={`w-full ${getHeightClasses()} animate-pulse bg-muted/50 rounded-lg border border-border flex items-center justify-center`}>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm text-muted-foreground">Loading ads...</span>
        </div>
      </div>
    );
  }

  // Error state with fallback
  if (error && visibleAds.length === 0) {
    return (
      <div className={`w-full ${getHeightClasses()} flex items-center justify-center bg-muted/30 rounded-lg border border-border`}>
        <div className="text-center p-4">
          <Sparkles className="w-8 h-8 mx-auto mb-2 text-primary animate-pulse" />
          <p className="text-muted-foreground text-sm">Premium Ad Space</p>
          <p className="text-xs text-muted-foreground mt-1">Contact us for advertising</p>
        </div>
      </div>
    );
  }

  // No ads available - show attractive placeholder
  if (visibleAds.length === 0) {
    return (
      <div className={`relative w-full ${getHeightClasses()} bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10 rounded-lg border border-primary/20 overflow-hidden group`}>
        {/* Animated background elements */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 animate-pulse"></div>
        <div className="absolute top-2 right-2">
          <Sparkles className="w-5 h-5 text-primary animate-bounce" />
        </div>
        <div className="absolute bottom-2 left-2">
          <Target className="w-4 h-4 text-primary/60 animate-pulse" />
        </div>

        <div className="relative z-10 h-full flex items-center justify-center p-4">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-primary animate-pulse" />
              <span className="text-primary font-semibold text-sm">Ad Space Available</span>
            </div>
            <p className="text-muted-foreground text-xs">Your brand could shine here</p>
          </div>
        </div>
      </div>
    );
  }

  const renderAd = (ad: Ad) => {
    const { width, height } = getImageDimensions();

    const AdContent = (
      <div className="relative group transform transition-all duration-300 hover:scale-[1.02] w-full">
        {/* Animated border effect */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-accent to-primary rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"></div>

        {/* Dismiss button with animation */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            dismissAd(ad._id);
          }}
          className="absolute top-2 right-2 z-20 p-1.5 bg-black/60 hover:bg-black/80 rounded-full transition-all duration-200 hover:scale-110 animate-in fade-in slide-in-from-right-2"
          aria-label="Dismiss advertisement"
        >
          <X className="h-3 w-3 text-white" />
        </button>

        {/* Main ad container with enhanced styling */}
        <div className="relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-card w-full">
          {/* Image with loading state */}
          {ad.image && (
            <div className="relative overflow-hidden w-full">
              <img
                src={ad.image}
                alt={ad.title}
                width={width}
                height={height}
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                style={{
                  aspectRatio: `${width} / ${height}`,
                  maxHeight: isSidebarPlacement ? '200px' : isTopPlacement ? '250px' : '300px',
                  minHeight: isSidebarPlacement ? '150px' : isTopPlacement ? '200px' : '150px',
                }}
                fetchPriority={isTopPlacement ? 'high' : 'auto'}
                loading={isTopPlacement ? 'eager' : 'lazy'}
                decoding="async"
                onError={(e) => {
                  console.error('Image load error:', ad.image);
                  e.currentTarget.style.display = 'none';
                  // Show fallback content
                  const fallback = e.currentTarget.parentElement?.querySelector('.fallback-content') as HTMLElement;
                  if (fallback) fallback.style.display = 'flex';
                }}
              />

              {/* Fallback content */}
              <div className="fallback-content absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center hidden">
                <div className="text-center">
                  <Target className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium text-primary">{ad.title}</p>
                </div>
              </div>

              {/* Overlay gradient with animation */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300"></div>
            </div>
          )}

          {/* Content overlay with enhanced styling */}
          <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-primary animate-pulse" />
              <h3 className="text-white font-bold text-lg leading-tight">{ad.title}</h3>
            </div>
            {ad.description && (
              <p className="text-white/95 text-sm leading-relaxed line-clamp-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
                {ad.description}
              </p>
            )}

            {/* Call-to-action indicator */}
            {ad.link && (
              <div className="mt-3 flex items-center gap-1 text-primary font-medium text-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
                <span>Learn More</span>
                <TrendingUp className="w-3 h-3 animate-bounce" />
              </div>
            )}
          </div>

          {/* Hover effect border */}
          <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 rounded-lg transition-colors duration-300 pointer-events-none"></div>
        </div>

        {/* Floating animation elements */}
        <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full opacity-0 group-hover:opacity-100 animate-ping"></div>
        <div className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-accent rounded-full opacity-0 group-hover:opacity-100 animate-pulse delay-100"></div>
      </div>
    );

    return ad.link ? (
      <Link href={ad.link} key={ad._id} target="_blank" rel="noopener noreferrer" className="block w-full">
        {AdContent}
      </Link>
    ) : (
      <div key={ad._id} className="block w-full">
        {AdContent}
      </div>
    );
  };

  return (
    <div className={`w-full ${isSidebarPlacement ? 'space-y-4' : 'mb-0'} animate-in fade-in slide-in-from-bottom-4 duration-500`}>
      {visibleAds.map(renderAd)}
    </div>
  );
};
