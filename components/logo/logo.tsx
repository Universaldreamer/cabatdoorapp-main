// components/logo.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  href?: string;
  variant?: 'default' | 'icon' | 'text';
  disabled?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
}

export const Logo = forwardRef<HTMLAnchorElement, LogoProps>(
  (
    { 
      className, 
      href = '/', 
      variant = 'default',
      disabled = false,
      width,
      height,
      priority = true,
    }, 
    ref
  ) => {
    // Configuration for different logo variants
    const logoConfig = {
      default: {
        src: '/newlogobg.png', // Your main logo
        alt: 'CabAtDoor - Reliable Cab Services',
        defaultWidth: 100,
        defaultHeight: 65,
        aspectRatio: '250 / 65'
      },
      icon: {
        src: '/neww.jpeg', // Your 1600x1546 image
        alt: 'CabAtDoor Icon',
        defaultWidth: 80,
        defaultHeight: 80,
        aspectRatio: '1 / 1'
      },
      text: {
        src: '/newlogobg.png', // Or create a text-only version
        alt: 'CabAtDoor',
        defaultWidth: 200,
        defaultHeight: 50,
        aspectRatio: '4 / 1'
      }
    };

    const config = logoConfig[variant];
    const finalWidth = width || config.defaultWidth;
    const finalHeight = height || config.defaultHeight;

    return (
      <Link
        ref={ref}
        href={disabled ? '#' : href}
        aria-label={config.alt}
        className={cn(
          'inline-flex shrink-0 items-center justify-center no-underline',
          'transition-opacity duration-200 hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
          disabled && 'pointer-events-none cursor-not-allowed opacity-50',
          'rounded-lg', // Optional: adds rounded corners
          className
        )}
        onClick={disabled ? (e) => e.preventDefault() : undefined}
      >
        <div 
          className="relative flex items-center justify-center"
          style={{
            width: finalWidth,
            height: finalHeight,
            aspectRatio: config.aspectRatio
          }}
        >
          <Image
            src={config.src}
            alt={config.alt}
            fill
            priority={priority}
            className="object-contain"
            sizes={`
              (max-width: 640px) ${finalWidth * 0.6}px,
              (max-width: 768px) ${finalWidth * 0.8}px,
              ${finalWidth}px
            `}
          />
        </div>
      </Link>
    );
  }
);

Logo.displayName = 'Logo';

// ============================================
// SIZE VARIANT COMPONENT (Recommended)
// ============================================

interface LogoSizeProps extends LogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

export const LogoSize = forwardRef<HTMLAnchorElement, LogoSizeProps>(
  (
    { 
      className, 
      href = '/', 
      variant = 'default',
      disabled = false,
      size = 'md',
      priority = true,
    }, 
    ref
  ) => {
    // Size configurations optimized for your 1600x1546 image
    const sizeConfig = {
      default: {
        xs: { width: 120, height: 32, class: 'w-30 h-8' },
        sm: { width: 160, height: 42, class: 'w-40 h-10' },
        md: { width: 200, height: 52, class: 'w-50 h-13' },
        lg: { width: 280, height: 72, class: 'w-70 h-18' },
        xl: { width: 320, height: 84, class: 'w-80 h-21' },
        '2xl': { width: 400, height: 104, class: 'w-100 h-26' }
      },
      icon: {
        xs: { width: 24, height: 24, class: 'w-6 h-6' },
        sm: { width: 32, height: 32, class: 'w-8 h-8' },
        md: { width: 48, height: 48, class: 'w-12 h-12' },
        lg: { width: 64, height: 64, class: 'w-16 h-16' },
        xl: { width: 80, height: 80, class: 'w-20 h-20' },
        '2xl': { width: 96, height: 96, class: 'w-24 h-24' }
      },
      text: {
        xs: { width: 100, height: 25, class: 'w-25 h-6' },
        sm: { width: 140, height: 35, class: 'w-35 h-8' },
        md: { width: 180, height: 45, class: 'w-45 h-11' },
        lg: { width: 220, height: 55, class: 'w-55 h-14' },
        xl: { width: 260, height: 65, class: 'w-65 h-16' },
        '2xl': { width: 300, height: 75, class: 'w-75 h-18' }
      }
    };

    const config = sizeConfig[variant][size];
    const logoConfig = {
      default: { src: '/newlogobg.png', alt: 'CabAtDoor - Reliable Cab Services' },
      icon: { src: '/neww.jpeg', alt: 'CabAtDoor Icon' },
      text: { src: '/newlogobg.png', alt: 'CabAtDoor' }
    };

    return (
      <Link
        ref={ref}
        href={disabled ? '#' : href}
        aria-label={logoConfig[variant].alt}
        className={cn(
          'inline-flex shrink-0 items-center justify-center no-underline',
          'transition-opacity duration-200 hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
          disabled && 'pointer-events-none cursor-not-allowed opacity-50',
          'rounded-lg',
          config.class,
          className
        )}
        onClick={disabled ? (e) => e.preventDefault() : undefined}
      >
        <div className="relative w-full h-full">
          <Image
            src={logoConfig[variant].src}
            alt={logoConfig[variant].alt}
            fill
            priority={priority}
            className="object-contain"
            sizes={`(max-width: 768px) ${config.width * 0.7}px, ${config.width}px`}
          />
        </div>
      </Link>
    );
  }
);

LogoSize.displayName = 'LogoSize';

// ============================================
// SPECIALIZED ICON LOGO (For your 1600x1546 image)
// ============================================

interface IconLogoProps extends Omit<LogoProps, 'variant'> {
  size?: number;
  responsive?: boolean;
}

export const IconLogo = forwardRef<HTMLAnchorElement, IconLogoProps>(
  (
    { 
      className, 
      href = '/', 
      disabled = false,
      size = 64,
      responsive = true,
      priority = true,
    }, 
    ref
  ) => {
    return (
      <Link
        ref={ref}
        href={disabled ? '#' : href}
        aria-label="CabAtDoor Icon"
        className={cn(
          'inline-flex shrink-0 items-center justify-center no-underline',
          'transition-all duration-200 hover:opacity-80 hover:scale-105',
          'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
          disabled && 'pointer-events-none cursor-not-allowed opacity-50',
          'rounded-lg bg-transparent',
          responsive ? 'w-16 h-16 md:w-20 md:h-20' : '',
          className
        )}
        style={responsive ? undefined : { width: size, height: size }}
        onClick={disabled ? (e) => e.preventDefault() : undefined}
      >
        <div className="relative w-full h-full">
          <Image
            src="/neww.jpeg" // Your 1600x1546 image
            alt="CabAtDoor Icon"
            fill
            priority={priority}
            className="object-contain drop-shadow-sm"
            sizes={`
              (max-width: 640px) 48px,
              (max-width: 768px) 64px,
              80px
            `}
          />
        </div>
      </Link>
    );
  }
);

IconLogo.displayName = 'IconLogo';