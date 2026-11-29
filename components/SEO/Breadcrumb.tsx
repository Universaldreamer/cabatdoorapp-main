// ============================================
// FILE: components/SEO/Breadcrumb.tsx
// SEO-Optimized Breadcrumb Navigation
// ============================================

import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BreadcrumbItem {
  label: string;
  href?: string;
  isActive?: boolean;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  // Generate structured data for breadcrumbs
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.label,
      "item": item.href ? `https://cabatdoor.com${item.href}` : undefined
    }))
  };

  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className={cn("flex items-center space-x-1 text-sm text-muted-foreground mb-4", className)}
      >
        <ol className="flex items-center space-x-1">
          <li>
            <Link
              href="/"
              className="flex items-center hover:text-primary transition-colors"
            >
              <Home className="w-4 h-4 mr-1" />
              <span className="sr-only">Home</span>
            </Link>
          </li>

          {items.map((item, index) => (
            <li key={index} className="flex items-center">
              <ChevronRight className="w-4 h-4 mx-1 text-muted-foreground/50" />
              {item.href && !item.isActive ? (
                <Link
                  href={item.href}
                  className="hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className={cn(
                    "font-medium",
                    item.isActive ? "text-foreground" : "text-muted-foreground"
                  )}
                  aria-current={item.isActive ? "page" : undefined}
                >
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

// Pre-built breadcrumb generators for common pages
export function generateHomeBreadcrumb(): BreadcrumbItem[] {
  return [
    { label: "Home", href: "/", isActive: true }
  ];
}

export function generateBookingBreadcrumb(fromCity?: string, toCity?: string): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Book Cab", href: "/booking" }
  ];

  if (fromCity && toCity) {
    items.push({
      label: `Cab from ${fromCity} to ${toCity}`,
      isActive: true
    });
  } else {
    items[1].isActive = true;
  }

  return items;
}

export function generateCityToCityBreadcrumb(fromCity: string, toCity: string): BreadcrumbItem[] {
  return [
    { label: "Home", href: "/" },
    { label: "Book Cab", href: "/booking" },
    {
      label: `Cab from ${fromCity} to ${toCity}`,
      href: `/cab-from-${fromCity.toLowerCase().replace(/\s+/g, '-')}-to-${toCity.toLowerCase().replace(/\s+/g, '-')}`,
      isActive: true
    }
  ];
}

export function generateVehicleBreadcrumb(): BreadcrumbItem[] {
  return [
    { label: "Home", href: "/" },
    { label: "Vehicles", href: "/vehicles", isActive: true }
  ];
}

export function generateAboutBreadcrumb(): BreadcrumbItem[] {
  return [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about", isActive: true }
  ];
}

export function generateContactBreadcrumb(): BreadcrumbItem[] {
  return [
    { label: "Home", href: "/" },
    { label: "Contact Us", href: "/contact", isActive: true }
  ];
}

export function generateBlogBreadcrumb(): BreadcrumbItem[] {
  return [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog", isActive: true }
  ];
}
