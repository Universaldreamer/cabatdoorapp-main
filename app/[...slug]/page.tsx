// ============================================
// FILE: app/[...slug]/page.tsx
// Unified root-level catch-all for SEO routes
// ============================================

import { notFound } from 'next/navigation';
import { getCityBySlug, CITIES, getRouteInfo, parseRouteSlug, generateRouteSlug, type CityData } from '@/lib/cities';
import CityToCityClient from './CityToCityClient';
import type { Metadata } from 'next';
import Script from 'next/script';

interface PageProps {
  params: Promise<{
    slug: string[];
  }>;
}

// Pre-build target routes for speed
export async function generateStaticParams() {
  const params: Array<{ slug: string[] }> = [];

  // Regional/City pages (e.g. /bihar/patna)
  CITIES.forEach((city) => {
    if (city.slug) {
      const regionSlug = city.region.toLowerCase().replace(/\s+/g, '-');
      params.push({ slug: [regionSlug, city.slug] });
    }
  });

  // Popular routes (e.g. /cab-from-patna-to-gaya)
  // Limited set to prevent excessive build times, more are generated on-demand
  const targetRegions = ['Bihar', 'Jharkhand', 'Uttar Pradesh'];
  const targetCities = CITIES.filter(c => targetRegions.includes(c.region)).slice(0, 15);

  targetCities.forEach(from => {
    targetCities.forEach(to => {
      if (from.slug && to.slug && from.slug !== to.slug) {
        params.push({ slug: [generateRouteSlug(from, to)] });
      }
    });
  });

  return params;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  
  if (slug.length === 1) {
    const parsed = parseRouteSlug(slug[0]);
    if (!parsed) return { title: 'Invalid Route' };
    const from = getCityBySlug(parsed.fromCity);
    const to = getCityBySlug(parsed.toCity);
    if (!from || !to) return { title: 'Route Not Found' };
    
    // Get route data for dynamic descriptions
    const routeInfo = getRouteInfo(from.slug, to.slug);
    const distance = routeInfo?.distance || 0;
    
    // Dynamic description with unique distance & fare data
    const dynamicDescription = distance > 0
      ? `Book one-way cab from ${from.name} to ${to.name} (${distance} km, ~${routeInfo?.durationText || 'TBD'}). Starting ₹${distance * 10} (Swift Dzire), ₹${distance * 11} (Sedan), ₹${distance * 14} (SUV). 24x7 WhatsApp booking.`
      : `Book one-way or round-trip cab from ${from.name} to ${to.name}. Swift Dzire ₹10/km, Sedan ₹11/km, SUV ₹14/km. 24x7 service. Instant WhatsApp booking.`;
    
    return {
      title: `Cab from ${from.name} to ${to.name} – Book at ₹10/km`,
      description: dynamicDescription,
      keywords: `cab from ${from.name} to ${to.name}, taxi ${from.name} ${to.name}, outstation cab ${from.name}, ${from.name} to ${to.name} taxi fare`,
      alternates: { canonical: `https://www.cabatdoor.com/${slug[0]}` }
    };
  }

  if (slug.length === 2) {
    const city = getCityBySlug(slug[1]);
    if (!city) return { title: 'City not found' };
    return {
      title: `Reliable Cab Service in ${city.name}, ${city.region} | Book at ₹9/km`,
      description: `Best outstation and local taxis in ${city.name}. Reliable taxi service starting ₹9/km with verified drivers. Serving Bihar, UP, Bengal & Jharkhand.`,
      alternates: { canonical: `https://www.cabatdoor.com/${slug[0]}/${slug[1]}` }
    };
  }

  return { title: 'Not Found' };
}

export default async function CatchAllPage({ params }: PageProps) {
  const { slug } = await params;

  // Single Segment: Route Slugs (/cab-from-patna-to-gaya)
  if (slug.length === 1) {
    const parsed = parseRouteSlug(slug[0]);
    if (!parsed) notFound();

    const fromCity = getCityBySlug(parsed.fromCity);
    const toCity = getCityBySlug(parsed.toCity);
    
    if (!fromCity) notFound();
    if (parsed.type === 'route' && !toCity) notFound();

    const routeInfo = parsed.type === 'route' 
      ? getRouteInfo(fromCity.slug, toCity?.slug || '')
      : {
          fromCity,
          toCity: toCity || fromCity,
          distance: 0,
          distanceText: 'Local/Package',
          durationText: 'Variable',
          priceCalculationDistance: 0,
          type: parsed.type
        };

    if (!routeInfo && parsed.type === 'route') notFound();

    const destination = toCity || fromCity;

    // Generate FAQ Structured Data
    const faqStructuredData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": `What is the cab fare from ${fromCity.name} to ${destination.name}?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `The cab fare from ${fromCity.name} to ${destination.name} starts at ₹10/km for a Swift Dzire, ₹11/km for a Sedan, and ₹14/km for an SUV. The total cost depends on the actual distance covered.`
          }
        },
        {
          "@type": "Question",
          "name": `How long does it take to travel from ${fromCity.name} to ${destination.name} by cab?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `The cab journey from ${fromCity.name} to ${destination.name} takes approximately ${routeInfo.durationText} covering ${routeInfo.distanceText}.`
          }
        },
        {
          "@type": "Question",
          "name": `Is CabAtDoor available 24x7 for ${fromCity.name} to ${destination.name}?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `Yes, CabAtDoor provides 24x7 cab service on the ${fromCity.name} to ${destination.name} route. You can book instantly via WhatsApp at +91-7654466209.`
          }
        }
      ]
    };

    // Generate Breadcrumb Structured Data
    const breadcrumbStructuredData = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.cabatdoor.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": `Cabs in ${fromCity.name}`,
          "item": `https://www.cabatdoor.com/cabs-in-${fromCity.slug}`
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": `${fromCity.name} to ${destination.name} Cab`,
          "item": `https://www.cabatdoor.com/${slug[0]}`
        }
      ]
    };

    // Generate Local Business Structured Data
    const localBusinessStructuredData = {
      "@context": "https://schema.org",
      "@type": "TaxiService",
      "name": `CabAtDoor – ${fromCity.name} to ${destination.name} Cab Service`,
      "provider": {
        "@type": "Organization",
        "name": "CabAtDoor",
        "url": "https://www.cabatdoor.com",
        "telephone": "+91-7654466209"
      },
      "areaServed": [
        { "@type": "City", "name": fromCity.name },
        { "@type": "City", "name": destination.name }
      ],
      "offers": {
        "@type": "Offer",
        "priceCurrency": "INR",
        "price": "10",
        "description": "Per km rate for Swift Dzire"
      }
    };

    return <CityToCityClient 
             fromCity={fromCity} 
             toCity={destination} 
             routeData={routeInfo as any} 
             faqStructuredData={faqStructuredData} 
             breadcrumbStructuredData={breadcrumbStructuredData} 
             localBusinessStructuredData={localBusinessStructuredData} 
           />;
  }

  // Double Segment: State/City Landing (/bihar/patna)
  if (slug.length === 2) {
    const city = getCityBySlug(slug[1]);
    const stateSlug = slug[0];

    if (!city) notFound();

    const regionSlug = city.region.toLowerCase().replace(/\s+/g, '-');
    const stateShortSlug = city.state.toLowerCase();
    
    if (stateSlug !== regionSlug && stateSlug !== stateShortSlug) notFound();

    return (
      <main className="min-h-screen bg-background pt-24 font-sans text-foreground">
        <section className="container mx-auto px-4 py-16">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
              Premium Taxi Service in <span className="text-primary">{city.name}</span>
            </h1>
            <p className="text-xl opacity-80 mb-10 max-w-2xl">
              Reliable outstation and local cab booking starting at <span className="font-bold text-primary">₹9/km</span>. 
              Book with verified drivers and 24/7 customer support.
            </p>
            <div className="flex flex-wrap gap-4 mb-16">
               <a href="/booking" className="bg-primary text-primary-foreground px-8 py-4 rounded-2xl font-black hover:scale-105 transition-all shadow-glow">Book Instantly</a>
               <a href="tel:+917654466209" className="bg-secondary text-secondary-foreground px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all">Call: +91 76544 66209</a>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Best Price', desc: 'No hidden charges. Clear and transparent pricing starting at ₹9/km.' },
              { title: 'Safe Rides', desc: 'All drivers are background-verified and vehicles are GPS-tracked.' },
              { title: '24/7 Support', desc: 'Need help at 2 AM? Our team is always ready to assist you.' }
            ].map((f, i) => (
              <div key={i} className="p-8 bg-card border border-border rounded-3xl hover-lift">
                <h3 className="text-xl font-bold mb-4">{f.title}</h3>
                <p className="opacity-70">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Localized Schema for SEO */}
        <Script id="state-city-schema" type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TaxiService",
            "name": `CabAtDoor ${city.name}`,
            "provider": { "@type": "LocalBusiness", "name": "CabAtDoor", "telephone": "+91-7654466209" },
            "areaServed": [{ "@type": "City", "name": city.name, "addressRegion": city.region }]
          })}
        </Script>
      </main>
    );
  }

  notFound();
}

export const dynamic = 'force-static';
export const dynamicParams = true;
