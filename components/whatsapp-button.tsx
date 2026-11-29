// components/whatsapp-button.tsx
"use client";

import React from 'react';
// No extra imports
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

const WhatsAppIcon = ({ className, size }: { className?: string, size?: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size || 24} 
    height={size || 24} 
    viewBox="0 0 24 24" 
    fill="currentColor"
    className={className}
    style={!className ? { fill: 'white' } : undefined}
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
  </svg>
);

interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
}

export function WhatsAppButton({
  phoneNumber = '+917654466209',
  message = 'Hello!',
  className,
  size = 'lg',
  position = 'bottom-right',
}: WhatsAppButtonProps) {
  const handleClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  // Position classes
  const positionClasses = {
    'bottom-right': 'bottom-4 right-4 md:bottom-12 md:right-12',
    'bottom-left': 'bottom-4 left-4 md:bottom-12 md:left-12',
    'top-right': 'top-4 right-4 md:top-12 md:right-12',
    'top-left': 'top-4 left-4 md:top-12 md:right-12',
  };

  // Size classes
  const sizeClasses = {
    sm: 'h-9 w-9 md:h-12 md:w-12',
    md: 'h-10 w-10 md:h-14 md:w-14',
    lg: 'h-11 w-11 md:h-16 md:w-16',
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24,
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            onClick={handleClick}
            size="icon"
            aria-label="Contact us on WhatsApp"
            className={cn(
              'fixed z-50 rounded-full shadow-lg',
              'bg-[#25D366] hover:bg-[#128C7E]',
              'transition-all duration-300 ease-in-out',
              'hover:scale-110 active:scale-95',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2',
              positionClasses[position],
              sizeClasses[size],
              className
            )}
          >
            <WhatsAppIcon 
              size={iconSizes[size]} 
              className="text-white fill-white" 
            />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left" className="bg-card text-card-foreground">
          <p>Contact us on WhatsApp</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

// ============================================
// ALTERNATIVE: Without Tooltip (Simpler)
// ============================================

export function WhatsAppButtonSimple({
  phoneNumber = '+917654466209',
  message = 'Hello!',
  className,
  size = 'lg',
  position = 'bottom-right',
}: WhatsAppButtonProps) {
  const handleClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const positionClasses = {
    'bottom-right': 'bottom-4 right-4 md:bottom-12 md:right-12',
    'bottom-left': 'bottom-4 left-4 md:bottom-12 md:left-12',
    'top-right': 'top-4 right-4 md:top-12 md:right-12',
    'top-left': 'top-4 left-4 md:top-12 md:right-12',
  };

  const sizeClasses = {
    sm: 'h-9 w-9 md:h-12 md:w-12',
    md: 'h-10 w-10 md:h-14 md:w-14',
    lg: 'h-11 w-11 md:h-16 md:w-16',
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24,
  };

  return (
    <button
      onClick={handleClick}
      aria-label="Contact us on WhatsApp"
      className={cn(
        'fixed z-50 rounded-full shadow-lg',
        'bg-[#25D366] hover:bg-[#128C7E]',
        'transition-all duration-300 ease-in-out',
        'hover:scale-110 active:scale-95',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2',
        'flex items-center justify-center',
        positionClasses[position],
        sizeClasses[size],
        className
      )}
    >
      <WhatsAppIcon 
        size={iconSizes[size]} 
        className="text-white fill-white" 
      />
    </button>
  );
}

// ============================================
// ALTERNATIVE: With Pulse Animation
// ============================================

export function WhatsAppButtonAnimated({
  phoneNumber = '+917654466209',
  message = 'Hello!',
  className,
  size = 'lg',
  position = 'bottom-right',
}: WhatsAppButtonProps) {
  const handleClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const positionClasses = {
    'bottom-right': 'bottom-4 right-4 md:bottom-12 md:right-12',
    'bottom-left': 'bottom-4 left-4 md:bottom-12 md:left-12',
    'top-right': 'top-4 right-4 md:top-12 md:right-12',
    'top-left': 'top-4 left-4 md:top-12 md:right-12',
  };

  const sizeClasses = {
    sm: 'h-10 w-10 md:h-12 md:w-12',
    md: 'h-12 w-12 md:h-14 md:w-14',
    lg: 'h-14 w-14 md:h-16 md:w-16',
  };

  const iconSizes = {
    sm: 18,
    md: 22,
    lg: 26,
  };

  return (
    <div className={cn('fixed z-50', positionClasses[position])}>
      {/* Pulse animation rings */}
      <div className={cn(
        'absolute inset-0 rounded-full bg-[#25D366] opacity-75',
        'animate-ping',
        sizeClasses[size]
      )} />
      
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              onClick={handleClick}
              aria-label="Contact us on WhatsApp"
              className={cn(
                'relative flex items-center justify-center rounded-full shadow-lg',
                'bg-[#25D366] hover:bg-[#128C7E]',
                'transition-all duration-300 ease-in-out',
                'hover:scale-110 active:scale-95',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2',
                sizeClasses[size],
                className
              )}
            >
              <WhatsAppIcon 
                size={iconSizes[size]} 
                className="text-white fill-white" 
              />
            </button>
          </TooltipTrigger>
          <TooltipContent side="left" className="bg-card text-card-foreground">
            <p>Contact us on WhatsApp</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
}