// ============================================
// FILE: lib/seo.ts - SEO Utilities for City-to-City Pages
// ============================================

import { Metadata } from 'next';
import { CityData, getCityBySlug } from './cities';

export interface SEOData {
  title: string;
  description: string;
  keywords: string[];
  canonical: string;
  structuredData: object[]; // Changed to array to support multiple schemas
  openGraph: object;
  twitter: object;
}

export function generateCityToCitySEO(fromCity: CityData, toCity: CityData, distance?: number, price?: number): SEOData {
  const baseUrl = 'https://cabatdoor.com';
  const routeUrl = `${baseUrl}/cab-from-${fromCity.slug}-to-${toCity.slug}`;

  // Generate title (Trimmed for SEO audit: under 60 chars where possible)
  const title = `Cab from ${fromCity.name} to ${toCity.name} | CabAtDoor`;
  
  // Generate unique description with distance and CTA
  const distanceText = distance ? `${distance.toFixed(0)} km` : '';
  const description = `Book affordable cabs from ${fromCity.name} to ${toCity.name} ${distanceText ? `(${distanceText})` : ''}. Swift Dzire ₹10/km, SUV ₹14/km. One way & round trip available. Instant booking on CabAtDoor.`;

  // Generate keywords
  const keywords = [
    // Primary keywords
    `cab from ${fromCity.name} to ${toCity.name}`,
    `taxi ${fromCity.name} ${toCity.name}`,
    `car rental ${fromCity.name} to ${toCity.name}`,
    `outstation cab ${fromCity.name}`,

    // Service keywords
    `taxi service ${fromCity.name}`,
    `cab booking ${fromCity.name} ${toCity.name}`,
    `cheap cab ${fromCity.name}`,
    `affordable taxi ${fromCity.name} ${toCity.name}`,
    `one way cab ${fromCity.name}`,
    `round trip taxi ${fromCity.name}`,

    // Vehicle keywords
    `swift dzire ${fromCity.name}`,
    `sedan taxi ${fromCity.name}`,
    `suv rental ${fromCity.name}`,
    `innova booking ${fromCity.name}`,

    // Location keywords
    `${fromCity.name} to ${toCity.name} taxi`,
    `${fromCity.name} ${toCity.name} cab service`,
    `cab hire ${fromCity.name} ${toCity.name}`,

    // Additional service keywords
    `verified drivers ${fromCity.name}`,
    `24x7 cab service ${fromCity.name}`,
    `instant cab booking ${fromCity.name}`,
    `whatsapp cab booking ${fromCity.name}`
  ];

  // Structured data for Google
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `Cab Service from ${fromCity.name} to ${toCity.name}`,
    "description": description,
    "provider": {
      "@type": "Organization",
      "name": "CabAtDoor",
      "url": baseUrl,
      "telephone": "+91-7654466209",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": fromCity.name,
        "addressRegion": fromCity.region,
        "addressCountry": "IN"
      }
    },
    "areaServed": [
      {
        "@type": "City",
        "name": fromCity.name,
        "addressRegion": fromCity.region,
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": fromCity.latitude,
          "longitude": fromCity.longitude
        }
      },
      {
        "@type": "City",
        "name": toCity.name,
        "addressRegion": toCity.region,
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": toCity.latitude,
          "longitude": toCity.longitude
        }
      }
    ],
    "serviceType": "Taxi Service",
    "offers": {
      "@type": "Offer",
      "price": price?.toString() || "9",
      "priceCurrency": "INR",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": price?.toString() || "9",
        "priceCurrency": "INR",
        "unitText": "per kilometer"
      },
      "availability": "https://schema.org/InStock",
      "url": routeUrl
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "1150",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  // 2. Organization Schema with GEO
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "CabAtDoor",
    "alternateName": "Cab At Door",
    "url": baseUrl,
    "logo": `${baseUrl}/neww.jpeg`,
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-7654466209",
      "contactType": "customer service",
      "areaServed": "IN",
      "availableLanguage": ["en", "hi"]
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "House No. 25, Jagdeo Path Rukanpura",
      "addressLocality": "Patna",
      "addressRegion": "Bihar",
      "postalCode": "800014",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 25.6095,
      "longitude": 85.0745
    },
    "sameAs": [
      "https://www.facebook.com/cabatdoor",
      "https://twitter.com/cabatdoor",
      "https://www.instagram.com/cabatdoor"
    ]
  };

  // 3. LocalBusiness Schema (Great for GEO/AEO)
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    "name": `CabAtDoor - ${fromCity.name} to ${toCity.name} Route`,
    "description": description,
    "image": `${baseUrl}/neww.jpeg`,
    "telephone": "+91-7654466209",
    "priceRange": "₹₹",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": fromCity.name,
      "addressRegion": fromCity.region,
      "addressCountry": "IN"
    }
  };

  // Open Graph data
  const openGraph = {
    title,
    description,
    url: routeUrl,
    siteName: 'CabAtDoor',
    images: [
      {
        url: 'https://cabatdoor.com/assets/img/logo/featured-image.jpg',
        width: 1200,
        height: 630,
        alt: `Cab from ${fromCity.name} to ${toCity.name}`,
      },
    ],
    locale: 'en_IN',
    type: 'website',
  };

  // Twitter Card data
  const twitter = {
    card: 'summary_large_image',
    site: '@cabatdoor',
    title,
    description,
    images: ['https://cabatdoor.com/assets/img/logo/featured-image.jpg'],
  };

  return {
    title,
    description,
    keywords,
    canonical: routeUrl,
    structuredData: [
      serviceSchema, 
      organizationSchema, 
      localBusinessSchema, 
      generateRouteFAQStructuredData(fromCity, toCity),
      generateBreadcrumbStructuredData(fromCity, toCity)
    ],
    openGraph,
    twitter
  };
}

export function generateCitySEO(city: CityData): SEOData {
  const baseUrl = 'https://cabatdoor.com';
  const cityUrl = `${baseUrl}/${city.region.toLowerCase().replace(' ', '-')}/${city.slug}`;

  const title = `Cab Service in ${city.name} | Book Taxi ₹9/km | Outstation Cabs | CabAtDoor`;
  const description = `Book affordable cabs in ${city.name}, ${city.region}. Outstation taxi service starting ₹9/km. Swift Dzire ₹10/km, Sedan ₹11/km, SUV ₹14/km. One way & round trip available. 24x7 service, verified drivers.`;

  const keywords = [
    `cab service ${city.name}`,
    `taxi ${city.name}`,
    `car rental ${city.name}`,
    `outstation cab ${city.name}`,
    `taxi booking ${city.name}`,
    `cab hire ${city.name}`,
    `cheap taxi ${city.name}`,
    `affordable cab ${city.name}`,
    `verified drivers ${city.name}`,
    `24x7 cab service ${city.name}`
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    "name": `Cab Service in ${city.name}`,
    "description": description,
    "provider": {
      "@type": "Organization",
      "name": "CabAtDoor",
      "url": baseUrl,
      "telephone": "+91-7654466209"
    },
    "areaServed": {
      "@type": "City",
      "name": city.name,
      "addressRegion": city.region,
      "addressCountry": "IN",
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": city.latitude,
        "longitude": city.longitude
      }
    },
    "offers": {
      "@type": "Offer",
      "price": "9",
      "priceCurrency": "INR",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": "9",
        "priceCurrency": "INR",
        "unitText": "per kilometer"
      }
    }
  };

  const openGraph = {
    title,
    description,
    url: cityUrl,
    siteName: 'CabAtDoor',
    locale: 'en_IN',
    type: 'website',
  };

  const twitter = {
    card: 'summary_large_image',
    site: '@cabatdoor',
    title,
    description,
  };

  return {
    title,
    description,
    keywords,
    canonical: cityUrl,
    structuredData: [
      structuredData,
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "CabAtDoor",
        "url": baseUrl,
        "logo": `${baseUrl}/assets/img/logo/logo.jpeg`
      }
    ],
    openGraph,
    twitter
  };
}

// Generate FAQ structured data for city-to-city pages
export function generateRouteFAQStructuredData(fromCity: CityData, toCity: CityData) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `What is the cab fare from ${fromCity.name} to ${toCity.name}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Cab fare from ${fromCity.name} to ${toCity.name} starts from ₹9 per km. Swift Dzire costs ₹10/km, Sedan ₹11/km, and SUV ₹14/km. The total fare depends on the distance and vehicle type chosen.`
        }
      },
      {
        "@type": "Question",
        "name": `How to book a cab from ${fromCity.name} to ${toCity.name}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Booking a cab from ${fromCity.name} to ${toCity.name} is simple. Select your pickup and drop locations, choose your preferred vehicle, enter your details, and confirm booking. You'll receive instant confirmation via WhatsApp.`
        }
      },
      {
        "@type": "Question",
        "name": `What types of vehicles are available from ${fromCity.name} to ${toCity.name}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `We offer Swift Dzire (4 seats, ₹10/km), Sedan (4 seats, ₹11/km), SUV like Ertiga/Innova (6 seats, ₹14/km), and premium vehicles like Innova Crysta (7 seats, ₹18/km) for your journey from ${fromCity.name} to ${toCity.name}.`
        }
      },
      {
        "@type": "Question",
        "name": `Is advance payment required for cab booking from ${fromCity.name} to ${toCity.name}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Yes, 10% advance payment is required to confirm your cab booking from ${fromCity.name} to ${toCity.name}. This helps secure your ride and driver assignment.`
        }
      },
      {
        "@type": "Question",
        "name": `Are the drivers verified for ${fromCity.name} to ${toCity.name} route?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Yes, all our drivers for the ${fromCity.name} to ${toCity.name} route are thoroughly verified with proper documentation, background checks, and trained for safe and professional service.`
        }
      }
    ]
  };
}

// Generate breadcrumb structured data
export function generateBreadcrumbStructuredData(fromCity: CityData, toCity: CityData) {
  const baseUrl = 'https://cabatdoor.com';

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": baseUrl
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Cab Services",
        "item": `${baseUrl}/vehicles`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": `Cab from ${fromCity.name} to ${toCity.name}`,
        "item": `${baseUrl}/cab-from-${fromCity.slug}-to-${toCity.slug}`
      }
    ]
  };
}
