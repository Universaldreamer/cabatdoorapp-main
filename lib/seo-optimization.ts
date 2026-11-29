// ============================================
// FILE: lib/seo-optimization.ts - Advanced SEO Utilities
// ============================================

import { Metadata } from 'next';

// Enhanced meta tags for taxi booking pages
export function generateTaxiBookingMetaTags(
  title: string,
  description: string,
  keywords: string[],
  url: string,
  imageUrl: string = 'https://cabatdoor.com/assets/img/logo/featured-image.jpg'
): Metadata {
  const canonicalUrl = `https://cabatdoor.com${url}`;

  return {
    title,
    description,
    keywords: keywords.join(', '),
    authors: [{ name: 'CabAtDoor' }],
    creator: 'CabAtDoor',
    publisher: 'CabAtDoor',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL('https://cabatdoor.com'),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'CabAtDoor',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
          type: 'image/jpeg',
        },
        {
          url: 'https://cabatdoor.com/assets/img/logo/logo.jpeg',
          width: 400,
          height: 400,
          alt: 'CabAtDoor Logo',
          type: 'image/jpeg',
        },
      ],
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      site: '@cabatdoor',
      creator: '@cabatdoor',
      title,
      description,
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        noimageindex: false,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      google: 'your-google-site-verification-code',
      yandex: 'your-yandex-verification-code',
    },
  };
}

// Enhanced structured data for taxi services
export function generateEnhancedTaxiSchema(
  fromCity: string,
  toCity: string,
  price: number,
  distance: number,
  duration: string
) {
  const baseUrl = 'https://cabatdoor.com';

  return [
    // Main Taxi Service Schema
    {
      "@context": "https://schema.org",
      "@type": "TaxiService",
      "@id": `${baseUrl}#TaxiService`,
      "name": `Cab Service from ${fromCity} to ${toCity}`,
      "description": `Book affordable taxi from ${fromCity} to ${toCity}. Swift Dzire ₹10/km, Sedan ₹11/km, SUV ₹14/km. 24x7 service with verified drivers.`,
      "url": `${baseUrl}/cab-from-${fromCity.toLowerCase().replace(/\s+/g, '-')}-to-${toCity.toLowerCase().replace(/\s+/g, '-')}`,
      "provider": {
        "@type": "Organization",
        "@id": `${baseUrl}#Organization`,
        "name": "CabAtDoor",
        "url": baseUrl,
        "logo": {
          "@type": "ImageObject",
          "url": "https://cabatdoor.com/assets/img/logo/logo.jpeg",
          "width": 400,
          "height": 400
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+91-7654466209",
          "contactType": "customer service",
          "availableLanguage": "English",
          "hoursAvailable": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            "opens": "00:00",
            "closes": "23:59"
          }
        },
        "sameAs": [
          "https://www.facebook.com/cabatdoor",
          "https://twitter.com/cabatdoor",
          "https://www.instagram.com/cabatdoor"
        ]
      },
      "areaServed": [
        {
          "@type": "City",
          "name": fromCity,
          "addressCountry": "IN"
        },
        {
          "@type": "City",
          "name": toCity,
          "addressCountry": "IN"
        }
      ],
      "serviceType": "Outstation Taxi Service",
      "offers": [
        {
          "@type": "Offer",
          "name": `Swift Dzire from ${fromCity} to ${toCity}`,
          "price": "10",
          "priceCurrency": "INR",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": "10",
            "priceCurrency": "INR",
            "unitText": "per kilometer"
          },
          "description": "Comfortable sedan perfect for outstation trips"
        },
        {
          "@type": "Offer",
          "name": `Sedan from ${fromCity} to ${toCity}`,
          "price": "11",
          "priceCurrency": "INR",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": "11",
            "priceCurrency": "INR",
            "unitText": "per kilometer"
          },
          "description": "Premium sedan with modern features"
        },
        {
          "@type": "Offer",
          "name": `SUV from ${fromCity} to ${toCity}`,
          "price": "14",
          "priceCurrency": "INR",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": "14",
            "priceCurrency": "INR",
            "unitText": "per kilometer"
          },
          "description": "Spacious SUV for family trips"
        }
      ],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "reviewCount": "150",
        "bestRating": "5",
        "worstRating": "1"
      }
    },

    // Local Business Schema
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": `${baseUrl}#LocalBusiness`,
      "name": "CabAtDoor",
      "image": "https://cabatdoor.com/assets/img/logo/logo.jpeg",
      "description": "Leading outstation cab booking service in Bihar, Uttar Pradesh, and Jharkhand. Affordable taxi service starting from ₹9/km.",
      "url": baseUrl,
      "telephone": "+91-7654466209",
      "email": "support@cabatdoor.com",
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
        "latitude": "25.5941",
        "longitude": "85.1376"
      },
      "areaServed": [
        {
          "@type": "State",
          "name": "Bihar"
        },
        {
          "@type": "State",
          "name": "Uttar Pradesh"
        },
        {
          "@type": "State",
          "name": "Jharkhand"
        }
      ],
      "serviceType": ["Taxi Service", "Outstation Cab", "Airport Transfer", "Local Taxi"],
      "priceRange": "₹9-₹18",
      "paymentAccepted": ["Cash", "Online Payment", "UPI", "Card"],
      "currenciesAccepted": "INR",
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "00:00",
        "closes": "23:59"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "reviewCount": "150"
      },
      "review": [
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Customer"
          },
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "5",
            "bestRating": "5"
          },
          "reviewBody": "Excellent service! Driver was punctual and vehicle was clean."
        }
      ]
    },

    // WebSite Schema
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${baseUrl}#WebSite`,
      "url": baseUrl,
      "name": "CabAtDoor",
      "description": "Book outstation cabs from ₹9/km in Bihar, UP, West Bengal, Jharkhand. Swift Dzire ₹10/km, Sedan ₹11/km, SUV ₹14/km.",
      "publisher": {
        "@id": `${baseUrl}#Organization`
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": `${baseUrl}/results?pickup={search_term_string}&destination={destination}`
        },
        "query-input": "required name=search_term_string"
      },
      "inLanguage": "en-IN"
    },

    // Organization Schema
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${baseUrl}#Organization`,
      "name": "CabAtDoor",
      "url": baseUrl,
      "logo": {
        "@type": "ImageObject",
        "url": "https://cabatdoor.com/assets/img/logo/logo.jpeg",
        "width": 400,
        "height": 400
      },
      "description": "Leading cab booking service in Bihar, Uttar Pradesh, and Jharkhand with affordable rates starting from ₹9/km",
      "foundingDate": "2024",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-7654466209",
        "contactType": "customer service",
        "availableLanguage": "English",
        "hoursAvailable": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        }
      },
      "sameAs": [
        "https://www.facebook.com/cabatdoor",
        "https://twitter.com/cabatdoor",
        "https://www.instagram.com/cabatdoor"
      ]
    }
  ];
}

// FAQ Schema for taxi booking pages
export function generateTaxiFAQSchema(fromCity: string, toCity: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `What is the taxi fare from ${fromCity} to ${toCity}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Taxi fare from ${fromCity} to ${toCity} starts from ₹9 per km. Swift Dzire costs ₹10/km, Sedan ₹11/km, and SUV ₹14/km. The total fare depends on distance and vehicle type.`
        }
      },
      {
        "@type": "Question",
        "name": `How to book a taxi from ${fromCity} to ${toCity}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Booking is simple: Enter pickup (${fromCity}) and drop (${toCity}) locations, select vehicle type, enter details, and pay advance. Get instant confirmation via WhatsApp.`
        }
      },
      {
        "@type": "Question",
        "name": `What types of vehicles are available from ${fromCity} to ${toCity}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `We offer Swift Dzire (4 seats), Sedan/Etios/Xcent (4 seats), SUV/Ertiga/Innova (6 seats), and Innova Crysta (7 seats) for your journey from ${fromCity} to ${toCity}.`
        }
      },
      {
        "@type": "Question",
        "name": `Is advance payment required for taxi booking from ${fromCity} to ${toCity}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Yes, 10% advance payment is required to confirm booking. This helps secure your ride and driver assignment. Remaining payment to driver.`
        }
      },
      {
        "@type": "Question",
        "name": `Are the taxi drivers from ${fromCity} to ${toCity} verified?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `All our drivers are thoroughly verified with proper documentation, background checks, and trained for safe, professional service on ${fromCity} to ${toCity} routes.`
        }
      },
      {
        "@type": "Question",
        "name": `What are the terms and conditions for taxi booking from ${fromCity} to ${toCity}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Schedule ride 1.5 hours before pickup from ${fromCity}. For other locations, schedule 3 hours before. Toll/parking charges extra. 10% advance compulsory. Follow traffic rules.`
        }
      },
      {
        "@type": "Question",
        "name": `Can I cancel my taxi booking from ${fromCity} to ${toCity}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Cancellation policy: Free cancellation 2 hours before pickup. 50% deduction within 2 hours. No refund for no-show. Contact support for assistance.`
        }
      },
      {
        "@type": "Question",
        "name": `What documents do I need for taxi booking from ${fromCity} to ${toCity}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Valid ID proof, phone number, and pickup/drop addresses required. For outstation trips, carry necessary documents as per destination requirements.`
        }
      }
    ]
  };
}

// Breadcrumb Schema
export function generateBreadcrumbSchema(breadcrumbs: Array<{ name: string; url: string }>) {
  const baseUrl = 'https://cabatdoor.com';

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": crumb.name,
      "item": `${baseUrl}${crumb.url}`
    }))
  };
}

// Generate SEO-optimized content for taxi booking
export function generateTaxiContent(fromCity: string, toCity: string, distance: number, price: number) {
  return {
    heading: `Book Taxi from ${fromCity} to ${toCity} | Cab Service ₹${price}/km`,
    subheading: `Affordable outstation cab booking from ${fromCity} to ${toCity}. Swift Dzire ₹10/km, Sedan ₹11/km, SUV ₹14/km. ${distance}km distance, verified drivers, 24x7 service.`,
    metaDescription: `Book taxi from ${fromCity} to ${toCity} starting ₹${price}/km. ${distance}km distance, verified drivers, 24x7 service. Swift Dzire ₹10/km, Sedan ₹11/km, SUV ₹14/km. Instant booking.`,
    keywords: [
      `taxi from ${fromCity} to ${toCity}`,
      `cab booking ${fromCity} ${toCity}`,
      `outstation taxi ${fromCity} ${toCity}`,
      `car rental ${fromCity} to ${toCity}`,
      `cheap taxi ${fromCity} ${toCity}`,
      `${fromCity} to ${toCity} cab fare`,
      `taxi service ${fromCity} ${toCity}`,
      `book cab ${fromCity} ${toCity}`,
      `taxi hire ${fromCity} ${toCity}`,
      `cabs from ${fromCity} to ${toCity}`
    ]
  };
}

// Performance optimization meta tags
export function generatePerformanceMetaTags() {
  return {
    viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
    themeColor: '#f59e0b', // Primary color
    'msapplication-TileColor': '#f59e0b',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'apple-mobile-web-app-title': 'CabAtDoor',
    'application-name': 'CabAtDoor',
    'format-detection': 'telephone=no',
    'mobile-web-app-capable': 'yes',
  };
}

// Social sharing optimization
export function generateSocialMetaTags(title: string, description: string, url: string, image: string) {
  return {
    'og:title': title,
    'og:description': description,
    'og:url': url,
    'og:image': image,
    'og:image:width': '1200',
    'og:image:height': '630',
    'og:type': 'website',
    'og:site_name': 'CabAtDoor',
    'twitter:card': 'summary_large_image',
    'twitter:site': '@cabatdoor',
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': image,
  };
}
