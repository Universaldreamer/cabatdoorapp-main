// ============================================
// FILE: components/SEO/SEOHead.tsx
// Comprehensive SEO Head Component
// ============================================

import Head from 'next/head';
import { Metadata } from 'next';

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string[];
  url?: string;
  image?: string;
  type?: 'website' | 'article';
  structuredData?: object | object[];
  canonical?: string;
  noindex?: boolean;
  alternateLanguages?: Array<{ lang: string; url: string }>;
}

export function SEOHead({
  title,
  description,
  keywords = [],
  url = '',
  image = 'https://cabatdoor.com/assets/img/logo/featured-image.jpg',
  type = 'website',
  structuredData,
  canonical,
  noindex = false,
  alternateLanguages = []
}: SEOHeadProps) {
  const fullUrl = `https://cabatdoor.com${url}`;
  const canonicalUrl = canonical || fullUrl;

  // Prepare structured data
  const structuredDataArray = Array.isArray(structuredData) ? structuredData : structuredData ? [structuredData] : [];

  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords.length > 0 && <meta name="keywords" content={keywords.join(', ')} />}
      <meta name="author" content="CabAtDoor" />
      <meta name="publisher" content="CabAtDoor" />
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'} />
      <meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <link rel="canonical" href={canonicalUrl} />

      {/* Language and Locale */}
      <meta name="language" content="English" />
      <meta httpEquiv="content-language" content="en-IN" />

      {/* Viewport and Mobile Optimization */}
      <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      <meta name="theme-color" content="#f59e0b" />
      <meta name="msapplication-TileColor" content="#f59e0b" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      <meta name="apple-mobile-web-app-title" content="CabAtDoor" />
      <meta name="application-name" content="CabAtDoor" />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="format-detection" content="telephone=no" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={title} />
      <meta property="og:site_name" content="CabAtDoor" />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={fullUrl} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />
      <meta property="twitter:image:alt" content={title} />
      <meta property="twitter:site" content="@cabatdoor" />
      <meta property="twitter:creator" content="@cabatdoor" />

      {/* Additional SEO Meta Tags */}
      <meta name="distribution" content="global" />
      <meta name="rating" content="general" />
      <meta name="revisit-after" content="1 day" />
      <meta name="coverage" content="Worldwide" />
      <meta name="target" content="all" />

      {/* Business Specific Meta Tags */}
      <meta name="geo.region" content="IN" />
      <meta name="geo.country" content="India" />
      <meta name="geo.placename" content="Bihar, Uttar Pradesh, Jharkhand" />
      <meta name="ICBM" content="25.5941, 85.1376" />
      <meta name="DC.title" content={title} />
      <meta name="DC.creator" content="CabAtDoor" />
      <meta name="DC.subject" content="Taxi Booking, Cab Service, Outstation Cab" />
      <meta name="DC.description" content={description} />
      <meta name="DC.publisher" content="CabAtDoor" />

      {/* Performance and Caching */}
      <meta httpEquiv="Cache-Control" content="public, max-age=3600" />
      <meta httpEquiv="pragma" content="cache" />

      {/* Alternate Languages */}
      {alternateLanguages.map(({ lang, url: altUrl }) => (
        <link key={lang} rel="alternate" hrefLang={lang} href={altUrl} />
      ))}

      {/* Favicon and Icons */}
      <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="manifest" href="/site.webmanifest" />

      {/* Preconnect to external domains for performance */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="preconnect" href="https://maps.googleapis.com" />
      {/* DNS prefetch for performance */}
      <link rel="dns-prefetch" href="//maps.googleapis.com" />
      <link rel="dns-prefetch" href="//fonts.googleapis.com" />

      {/* Structured Data */}
      {structuredDataArray.map((data, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(data),
          }}
        />
      ))}

      {/* Analytics integration can be added here if needed in the future */}
      {/* <meta name="google-site-verification" content="your-google-site-verification-code" /> */}
      {/* <meta name="msvalidate.01" content="your-bing-site-verification-code" /> */}
    </Head>
  );
}

// Specialized SEO Head for taxi booking pages
export function TaxiBookingSEOHead({
  fromCity,
  toCity,
  distance,
  price,
  url
}: {
  fromCity: string;
  toCity: string;
  distance: number;
  price: number;
  url: string;
}) {
  const title = `Book Taxi from ${fromCity} to ${toCity} | Cab Service ₹${price}/km | CabAtDoor`;
  const description = `Book affordable taxi from ${fromCity} to ${toCity}. ${distance}km distance, Swift Dzire ₹10/km, Sedan ₹11/km, SUV ₹14/km. Verified drivers, 24x7 service, instant booking.`;
  const keywords = [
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
  ];

  const structuredData = [
    // Main Taxi Service Schema
    {
      "@context": "https://schema.org",
      "@type": "TaxiService",
      "name": `Cab Service from ${fromCity} to ${toCity}`,
      "description": description,
      "provider": {
        "@type": "Organization",
        "name": "CabAtDoor",
        "url": "https://cabatdoor.com",
        "telephone": "+91-7654466209"
      },
      "areaServed": [
        { "@type": "City", "name": fromCity },
        { "@type": "City", "name": toCity }
      ],
      "offers": [
        {
          "@type": "Offer",
          "name": `Swift Dzire from ${fromCity} to ${toCity}`,
          "price": price.toString(),
          "priceCurrency": "INR"
        }
      ]
    },

    // FAQ Schema
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": `What is the taxi fare from ${fromCity} to ${toCity}?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `Taxi fare starts from ₹${price}/km for ${distance}km distance.`
          }
        }
      ]
    },

    // Breadcrumb Schema
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://cabatdoor.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Book Cab",
          "item": "https://cabatdoor.com/booking"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": `Cab from ${fromCity} to ${toCity}`,
          "item": `https://cabatdoor.com${url}`
        }
      ]
    }
  ];

  return (
    <SEOHead
      title={title}
      description={description}
      keywords={keywords}
      url={url}
      type="website"
      structuredData={structuredData}
    />
  );
}
