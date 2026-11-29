// ============================================
// FILE: components/SEO/SEOPerformance.tsx
// Performance Optimization for SEO
// ============================================

import { useEffect } from 'react';

// Performance monitoring and optimization
export function useSEOPerformance() {
  useEffect(() => {
    // Basic performance monitoring (without external dependencies)
    if (typeof window !== 'undefined') {
      // Monitor page load performance
      const handleLoad = () => {
        const perfData = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        if (perfData) {
          const loadTime = perfData.loadEventEnd - perfData.fetchStart;
          console.log('Page load time:', loadTime, 'ms');
        }
      };
      
      window.addEventListener('load', handleLoad);

      // Monitor Largest Contentful Paint (LCP) - basic implementation
      let lcpObserver: PerformanceObserver | null = null;
      try {
        lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          console.log('LCP:', lastEntry.startTime, 'ms');
        });

        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
      } catch (e) {
        console.warn('LCP observation not supported in this browser');
      }

      // Lazy load images
      const images = document.querySelectorAll('img[data-src]');
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.classList.remove('lazy');
              imageObserver.unobserve(img);
            }
          }
        });
      });

      images.forEach(img => imageObserver.observe(img));

      // Preload critical resources
      const preloadLinks = [
        '/assets/img/logo/logo.jpeg',
        '/assets/hero-bg.jpg',
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'
      ];

      preloadLinks.forEach(href => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = href;
        link.as = href.includes('.css') ? 'style' : 'image';
        document.head.appendChild(link);
      });

      return () => {
        window.removeEventListener('load', handleLoad);
        imageObserver.disconnect();
        if (lcpObserver) {
          lcpObserver.disconnect();
        }
      };
    }
  }, []);
}

// Resource hints for performance
export function ResourceHints() {
  return (
    <>
      {/* DNS prefetch */}
      <link rel="dns-prefetch" href="//maps.googleapis.com" />
      <link rel="dns-prefetch" href="//fonts.googleapis.com" />

      {/* Preconnect */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="preconnect" href="https://maps.googleapis.com" />

      {/* Preload critical resources */}
      <link
        rel="preload"
        href="/assets/img/logo/logo.jpeg"
        as="image"
        type="image/jpeg"
      />
      <link
        rel="preload"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
        as="style"
        onLoad={(e) => {
          const target = e.target as HTMLLinkElement;
          target.rel = 'stylesheet';
        }}
      />
    </>
  );
}

// SEO-friendly image component with lazy loading
interface SEOImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  title?: string;
}

export function SEOImage({
  src,
  alt,
  width,
  height,
  priority = false,
  className = '',
  title
}: SEOImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={`seo-image ${className}`}
      title={title || alt}
      itemProp="image"
    />
  );
}

// Critical CSS inlining for above-the-fold content
export function CriticalCSS() {
  const criticalStyles = `
    .hero-section { background: linear-gradient(135deg, #f59e0b, #d97706); }
    .cta-button { background: #f59e0b; color: white; padding: 12px 24px; border-radius: 8px; }
    .navigation { background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px); }
    .logo { width: 48px; height: 48px; }
  `;

  return (
    <style dangerouslySetInnerHTML={{ __html: criticalStyles }} />
  );
}

// Service Worker registration for caching
export function registerServiceWorker() {
  if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then(registration => {
          console.log('SW registered: ', registration);
        })
        .catch(registrationError => {
          console.log('SW registration failed: ', registrationError);
        });
    });
  }
}

// SEO-friendly loading states
export function SEOLoadingState({ message = "Loading..." }: { message?: string }) {
  return (
    <div
      className="seo-loading"
      role="status"
      aria-live="polite"
      aria-label={message}
    >
      <div className="animate-pulse flex items-center justify-center p-8">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">{message}</p>
        </div>
      </div>
    </div>
  );
}

// Error boundary with SEO considerations
export function SEOErrorBoundary({ error, resetError }: { error: Error; resetError: () => void }) {
  return (
    <div
      className="seo-error-page"
      itemScope
      itemType="https://schema.org/WebPage"
    >
      <meta itemProp="name" content="Error - CabAtDoor" />
      <meta itemProp="description" content="Sorry, something went wrong. Please try again." />

      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center p-8">
          <h1 className="text-4xl font-bold text-destructive mb-4">
            Oops! Something went wrong
          </h1>
          <p className="text-muted-foreground mb-6">
            We're sorry for the inconvenience. Please try refreshing the page.
          </p>
          <button
            onClick={resetError}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
}

// Performance monitoring hook
export function usePerformanceMonitoring() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const observers: PerformanceObserver[] = [];

    // Monitor Largest Contentful Paint (LCP)
    try {
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        console.log('LCP:', lastEntry.startTime, 'ms');
      });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
      observers.push(lcpObserver);
    } catch (e) {
      console.warn('LCP observation not supported');
    }

    // Monitor First Input Delay (FID) - basic implementation
    try {
      const fidObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          const fidEntry = entry as PerformanceEventTiming;
          console.log('FID:', fidEntry.processingStart - fidEntry.startTime, 'ms');
        });
      });
      fidObserver.observe({ entryTypes: ['first-input'] });
      observers.push(fidObserver);
    } catch (e) {
      console.warn('FID observation not supported');
    }

    // Monitor Cumulative Layout Shift (CLS)
    try {
      let clsValue = 0;
      const clsObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          const layoutShiftEntry = entry as LayoutShift;
          if (!layoutShiftEntry.hadRecentInput) {
            clsValue += layoutShiftEntry.value;
          }
        });
        console.log('CLS:', clsValue);
      });
      clsObserver.observe({ entryTypes: ['layout-shift'] });
      observers.push(clsObserver);
    } catch (e) {
      console.warn('CLS observation not supported');
    }

    // Cleanup function
    return () => {
      observers.forEach(observer => observer.disconnect());
    };
  }, []);
}

// SEO-friendly pagination
interface SEOPaginationProps {
  currentPage: number;
  totalPages: number;
  baseUrl: string;
  className?: string;
}

export function SEOPagination({ currentPage, totalPages, baseUrl, className = '' }: SEOPaginationProps) {
  const pages = [];

  // Generate pagination links with proper rel attributes
  for (let i = Math.max(1, currentPage - 2); i <= Math.min(totalPages, currentPage + 2); i++) {
    const rel = i === currentPage 
      ? 'canonical' 
      : i === currentPage - 1 
        ? 'prev' 
        : i === currentPage + 1 
          ? 'next' 
          : undefined;
    
    pages.push(
      <link
        key={i}
        rel={rel}
        href={`${baseUrl}${i > 1 ? `?page=${i}` : ''}`}
      />
    );
  }

  return (
    <>
      {/* SEO pagination links */}
      {pages}

      {/* Structured data for pagination */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "url": `${baseUrl}${currentPage > 1 ? `?page=${currentPage}` : ''}`,
            "name": `Page ${currentPage} of ${totalPages}`,
            "isPartOf": {
              "@type": "WebSite",
              "name": "CabAtDoor",
              "url": "https://cabatdoor.com"
            },
            "pagination": {
              "currentPage": currentPage,
              "totalPages": totalPages
            }
          })
        }}
      />
    </>
  );
}

// Type definitions for PerformanceObserver entries
interface LayoutShift extends PerformanceEntry {
  value: number;
  hadRecentInput: boolean;
}