"use client"

import { useEffect, useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X, Sparkles, Target, ArrowRight, Check, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import api from "@/lib/api";

interface Ad {
  _id: string;
  title: string;
  description?: string;
  image: string;
  link?: string;
  ctaText?: string;
  badge?: string;
  isActive?: boolean;
}

export const AdDialog = () => {
  const [open, setOpen] = useState(false);
  const [ad, setAd] = useState<Ad | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    checkAndShowAd();
  }, []);

  const checkAndShowAd = async () => {
    if (typeof window === 'undefined') return;

    const hasSeenAd = sessionStorage.getItem("hasSeenPopupAd");
    if (hasSeenAd) return;

    setTimeout(fetchAndShowAd, 2000);
  };

  const fetchAndShowAd = async () => {
    try {
      setIsLoading(true);
      const response = await api.get('/advertisements?position=popup&isActive=true');

      // Only show if we have active ads
      if (response.data?.length > 0) {
        const activeAd = response.data[0];
        // Double-check if ad is active
        if (activeAd.isActive !== false) {
          setAd(activeAd);
          setShouldShow(true);
          setTimeout(() => setOpen(true), 300);
        }
      }
      // Don't show sample ad if API fails or no active ads
    } catch (error) {
      console.error("Error fetching popup ad:", error);
      // Don't show anything on error
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setOpen(false);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem("hasSeenPopupAd", "true");
    }
  };

  const handlePrimaryAction = () => {
    if (ad?.link) {
      window.open(ad.link, '_blank');
    }
    handleClose();
  };

  // Don't render anything if we shouldn't show the ad
  if (!shouldShow || !ad) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="
        max-w-[90vw] 
        sm:max-w-md 
        md:max-w-lg 
        p-0 
        overflow-hidden 
        border-0 
        rounded-xl 
        md:rounded-2xl
        shadow-2xl 
        shadow-black/20
        bg-transparent
        animate-in 
        zoom-in-95 
        fade-in 
        duration-200
      ">
        {/* Compact close button */}
        <Button
          variant="ghost"
          size="icon"
          className="
            absolute 
            right-2 
            top-2 
            z-30 
            bg-white/10 
            backdrop-blur-sm 
            hover:bg-white/20 
            text-white 
            rounded-full 
            transition-all 
            duration-150
            border 
            border-white/20
            shadow-md
            size-7
            md:size-8
          "
          onClick={handleClose}
          aria-label="Close"
        >
          <X className="h-3.5 w-3.5 md:h-4 md:w-4" />
        </Button>

        {/* Main container - compact layout */}
        <div className="relative cursor-pointer">
          {/* Gradient accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />

          {/* Image with badge */}
          {ad?.image && (
            <div className="relative overflow-hidden h-32 md:h-40">
              <Image
                src={ad.image}
                alt={ad.title}
                fill
                sizes="(max-width: 768px) 90vw, 400px"
                className="object-cover"
                priority
              />
              
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/30" />
              
              {/* Badge */}
              {ad.badge && (
                <div className="
                  absolute 
                  top-2 
                  left-2 
                  px-2 
                  py-1 
                  bg-gradient-to-r from-primary to-accent 
                  text-white 
                  text-xs 
                  font-semibold 
                  rounded-md 
                  backdrop-blur-sm
                  shadow-md
                  flex 
                  items-center 
                  gap-1
                ">
                  <Clock className="h-3 w-3" />
                  {ad.badge}
                </div>
              )}
            </div>
          )}

          {/* Content section - compact */}
          <div className="p-4 md:p-5 bg-white dark:bg-gray-900">
            {/* Title and icon */}
            <div className="flex items-start gap-3 mb-3">
              <div className="
                flex-shrink-0 
                size-10 
                md:size-12
                bg-gradient-to-br from-primary/10 to-accent/10 
                rounded-lg 
                flex 
                items-center 
                justify-center
                border 
                border-primary/20
              ">
                <Sparkles className="h-5 w-5 md:h-6 md:w-6 text-primary" />
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="
                  text-lg 
                  md:text-xl 
                  font-bold 
                  text-foreground 
                  dark:text-white
                  leading-tight
                  line-clamp-2
                ">
                  {ad?.title}
                </h3>
                
                {/* Quick features - compact */}
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-primary font-medium">🔥 25% OFF</span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs text-muted-foreground">First Ride</span>
                </div>
              </div>
            </div>

            {/* Description */}
            {ad?.description && (
              <p className="
                text-sm 
                text-foreground/80 
                dark:text-gray-300 
                mb-4 
                leading-relaxed
                line-clamp-3
              ">
                {ad.description}
              </p>
            )}

            {/* Quick benefits */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              {['Premium Cars', '24/7 Support', 'Safe Rides', 'Best Price'].map((feature) => (
                <div 
                  key={feature}
                  className="
                    flex 
                    items-center 
                    gap-2 
                    text-xs 
                    text-foreground/70 
                    dark:text-gray-400
                  "
                >
                  <Check className="h-3 w-3 text-primary flex-shrink-0" />
                  <span className="truncate">{feature}</span>
                </div>
              ))}
            </div>

            {/* Action buttons - compact */}
            <div className="flex gap-2">
              <Button
                size="sm"
                className="
                  flex-1 
                  bg-gradient-to-r 
                  from-primary 
                  to-primary/90 
                  hover:from-primary/90 
                  hover:to-primary/80
                  text-white 
                  text-sm 
                  font-semibold 
                  transition-all 
                  duration-200
                  h-9
                  rounded-lg
                  group/btn
                "
                onClick={handlePrimaryAction}
              >
                <span className="flex items-center justify-center gap-1.5">
                  <Target className="h-3.5 w-3.5" />
                  {ad?.ctaText || 'Claim Offer'}
                  <ArrowRight className="h-3.5 w-3.5 ml-0.5 transition-transform group-hover/btn:translate-x-0.5" />
                </span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={handleClose}
                className="
                  flex-1 
                  h-9
                  text-sm
                  rounded-lg
                  border-gray-300 
                  dark:border-gray-700
                  hover:bg-gray-50 
                  dark:hover:bg-gray-800
                  transition-colors
                "
              >
                Later
              </Button>
            </div>

            {/* Footer note - subtle */}
            <p className="
              mt-3 
              text-xs 
              text-gray-400 
              dark:text-gray-500 
              text-center
              border-t 
              border-gray-100 
              dark:border-gray-800 
              pt-3
            ">
              Offer valid once per user. Expires soon.
            </p>
          </div>

          {/* Bottom gradient accent */}
          <div className="h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        </div>
      </DialogContent>
    </Dialog>
  );
};