// ============================================
// FILE: app/layout.tsx - Enhanced SEO Version
// ============================================
import type { Metadata } from "next";
import { Inter, Roboto_Mono, Outfit } from "next/font/google";
import "./globals.css";
import Providers from "@/provider/providers";
import { I18nProvider } from "@/provider/I18nProvider";
import { GoogleMapsProvider } from "@/provider/GoogleMapsProvider";
import AuthProvider from "@/components/providers/AuthProvider";
import Script from "next/script";
import { WhatsAppButtonAnimated } from "@/components/whatsapp-button";
import { ServiceWorkerRegistration } from "@/components/ServiceWorkerRegistration";
import { EnhancedPWAInstallPrompt } from "@/components/EnhancedPWAInstallPrompt";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cabatdoor.com"),
  title: {
    default: "CabAtDoor – Book Outstation Cabs from ₹9/Km | Bihar, UP, Bengal, Jharkhand",
    template: "%s | CabAtDoor",
  },
  description: "Book outstation cabs in Bihar, UP, West Bengal, Jharkhand from ₹9/Km. One way taxi, round trip, airport transfer. Swift Dzire ₹10/km, SUV ₹14/km. Instant booking on CabAtDoor.",
  keywords: [
    "outstation cab Bihar",
    "taxi service Patna",
    "cab booking Lucknow",
    "car rental Kolkata",
    "airport taxi Ranchi",
    "one way cab Bihar",
    "cheap cab booking",
    "affordable taxi Bihar UP",
    "outstation taxi West Bengal",
    "cab fare calculator",
    "online cab booking Jharkhand",
    "पटना से गया कैब",
    "बिहार टैक्सी सर्विस",
    "कैब बुकिंग पटना",
    "सस्ती कैब सेवा",
  ],
  authors: [{ name: "CabAtDoor" }],
  publisher: "CabAtDoor",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "CabAtDoor - Book Cabs from ₹9/Km | Bihar, UP, Bengal, Jharkhand",
    description: "Best cab rates: Swift Dzire ₹10/km, Sedan ₹11/km, SUV ₹14/km. Book outstation, one way, round trip cabs.",
    url: "https://www.cabatdoor.com",
    siteName: "CabAtDoor",
    images: [
      {
        url: "https://www.cabatdoor.com/neww.jpeg",
        width: 1200,
        height: 630,
        alt: "CabAtDoor - Affordable Cab Booking",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@cabatdoor",
    title: "CabAtDoor - Cab Booking from ₹9/Km",
    description: "Swift Dzire ₹10/km | Sedan ₹11/km | SUV ₹14/km. Book cabs in Bihar, UP, Bengal, Jharkhand.",
    images: ["https://www.cabatdoor.com/neww.jpeg"],
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  alternates: {
    canonical: "https://www.cabatdoor.com",
    languages: {
      "en-IN": "https://www.cabatdoor.com",
      "hi-IN": "https://www.cabatdoor.com/hi",
    },
  },
};

// Vehicle pricing schema
const vehicleSchemas = [
  {
    name: "Swift Dzire",
    pricePerKm: 10,
    capacity: 4,
    description: "Comfortable sedan for outstation trips",
  },
  {
    name: "Sedan (Etios/Xcent)",
    pricePerKm: 11,
    capacity: 4,
    description: "Premium sedan with spacious interior",
  },
  {
    name: "SUV (Ertiga/Innova)",
    pricePerKm: 14,
    capacity: 6,
    description: "Spacious SUV for family trips",
  },
  {
    name: "Innova Crysta",
    pricePerKm: 18,
    capacity: 7,
    description: "Luxury SUV with premium comfort",
  },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preload critical images */}
        <link
          rel="preload"
          fetchPriority="high"
          as="image"
          href="/main-mobile.webp"
          type="image/webp"
        />

        {/* SEO and Performance optimizations */}
        <link rel="dns-prefetch" href="//maps.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://maps.googleapis.com" />

        {/* Mobile optimization */}
        <meta name="theme-color" content="#f59e0b" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="CabAtDoor" />

        {/* Performance hints */}
        <link rel="preload" href="/neww.jpeg" as="image" type="image/jpeg" />
        <link rel="preload" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" as="style" />

        {/* PWA Manifest */}
        <link rel="manifest" href="/manifest.json" />

        {/* Apple Touch Icons */}
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="apple-touch-icon" sizes="152x152" href="/icon-152x152.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="apple-touch-icon" sizes="167x167" href="/icon-192x192.png" />

        {/* TaxiService Schema with full GEO + E-E-A-T signals */}
        <Script
          id="organization-schema-global"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "TaxiService",
              "name": "CabAtDoor",
              "url": "https://www.cabatdoor.com",
              "logo": "https://www.cabatdoor.com/newlogobg.png",
              "description": "Outstation cab booking service in Bihar, UP, West Bengal, and Jharkhand. Rates start at ₹9/km. Available 24x7.",
              "telephone": "+91-7654466209",
              "priceRange": "₹9–₹18 per km",
              "paymentAccepted": ["Cash", "UPI", "WhatsApp Pay"],
              "availableLanguage": ["Hindi", "English"],
              "areaServed": [
                { "@type": "State", "name": "Bihar", "addressCountry": "IN" },
                { "@type": "State", "name": "Uttar Pradesh", "addressCountry": "IN" },
                { "@type": "State", "name": "West Bengal", "addressCountry": "IN" },
                { "@type": "State", "name": "Jharkhand", "addressCountry": "IN" }
              ],
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Jagdeo Path",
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
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "customer service",
                "telephone": "+91-7654466209",
                "availableLanguage": ["Hindi", "English"]
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.7",
                "reviewCount": "384",
                "bestRating": "5"
              }
            })
          }}
        />

        {/* Service Schema with AEO FAQ */}
        <Script
          id="service-schema-global"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              "serviceType": "Taxi Service",
              "provider": {
                "@type": "Organization",
                "name": "CabAtDoor"
              },
              "areaServed": [
                { "@type": "State", name: "Bihar" },
                { "@type": "State", name: "Uttar Pradesh" },
                { "@type": "State", name: "Jharkhand" },
                { "@type": "State", name: "West Bengal" }
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Outstation Cab Services",
                "itemListElement": vehicleSchemas.map(v => ({
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": v.name
                  },
                  "price": v.pricePerKm,
                  "priceCurrency": "INR"
                }))
              }
            })
          }}
        />

        {/* FAQ Schema (AEO) */}
        <Script
          id="faq-schema-global"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "What is the cab fare per km in Bihar?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Outstation cab fares in Bihar start from ₹9/km. Swift Dzire costs ₹10/km, SUV ₹14/km."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How to book outstation cab in Bihar?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You can book an outstation cab easily through CabAtDoor.com or via WhatsApp at +91-7654466209."
                  }
                }
              ]
            })
          }}
        />
        {/* Product Schema for Vehicles */}
        {vehicleSchemas.map((vehicle, index) => (
          <Script
            key={`vehicle-${index}`}
            id={`vehicle-schema-${vehicle.name.replace(/\s+/g, "-").toLowerCase()}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Product",
                name: `${vehicle.name} Cab Booking`,
                description: `${vehicle.description}. Book ${vehicle.name} for outstation trips in Bihar, UP, West Bengal, Jharkhand at ₹${vehicle.pricePerKm}/km`,
                image: "https://www.cabatdoor.com/neww.jpeg",
                brand: {
                  "@type": "Brand",
                  name: "CabAtDoor",
                },
                aggregateRating: {
                  "@type": "AggregateRating",
                  ratingValue: "4.8",
                  reviewCount: "150",
                  bestRating: "5",
                  worstRating: "1",
                },
                offers: {
                  "@type": "Offer",
                  price: vehicle.pricePerKm.toString(),
                  priceCurrency: "INR",
                  priceSpecification: {
                    "@type": "UnitPriceSpecification",
                    price: vehicle.pricePerKm.toString(),
                    priceCurrency: "INR",
                    unitText: "per kilometer",
                  },
                  availability: "https://schema.org/InStock",
                  url: "https://www.cabatdoor.com",
                  seller: {
                    "@type": "Organization",
                    name: "CabAtDoor",
                  },
                },
              }),
            }}
          />
        ))}

        {/* Breadcrumb Schema */}
        <Script
          id="breadcrumb-schema-global"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://www.cabatdoor.com",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Vehicles",
                  item: "https://www.cabatdoor.com/vehicles",
                },
              ],
            }),
          }}
        />

        {/* WebSite Schema with SearchAction (AEO/Voice Search) */}
        <Script
          id="website-schema-global"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "CabAtDoor",
              url: "https://www.cabatdoor.com",
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: "https://www.cabatdoor.com/search?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />

        {/* WebMCP Tool Definitions – Agent-Ready Discovery */}
        <Script id="webmcp-tools" strategy="afterInteractive">
          {`
            if (typeof navigator !== 'undefined' && navigator.modelContext && navigator.modelContext.provideContext) {
              navigator.modelContext.provideContext({
                tools: [
                  {
                    name: "calculate_fare",
                    description: "Get cab fare estimate between two cities in Bihar, UP, Bengal, or Jharkhand",
                    inputSchema: {
                      type: "object",
                      properties: {
                        from: { type: "string", description: "Departure city slug (e.g. patna)" },
                        to: { type: "string", description: "Destination city slug (e.g. gaya)" },
                        cabType: { type: "string", enum: ["dzire", "sedan", "suv", "innova"] }
                      },
                      required: ["from", "to"]
                    },
                    execute: async (args) => {
                      const res = await fetch(\`/api/fare?from=\${args.from}&to=\${args.to}&type=\${args.cabType || 'dzire'}\`);
                      return await res.json();
                    }
                  },
                  {
                    name: "book_cab_whatsapp",
                    description: "Initiate WhatsApp booking for a cab route",
                    inputSchema: {
                      type: "object",
                      properties: {
                        from: { type: "string" },
                        to: { type: "string" }
                      },
                      required: ["from", "to"]
                    },
                    execute: (args) => {
                      const text = encodeURIComponent(\`Book cab from \${args.from} to \${args.to} – CabAtDoor\`);
                      window.open(\`https://wa.me/917654466209?text=\${text}\`, '_blank');
                      return { success: true, message: "WhatsApp booking initiated" };
                    }
                  }
                ]
              });
            }
          `}
        </Script>
      </head>
      <body
        className={`${inter.variable} ${outfit.variable} ${robotoMono.variable} antialiased`}
        suppressHydrationWarning
      >
        {/* Skip to Content Link for Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-6 focus:py-3 focus:bg-primary focus:text-primary-foreground focus:rounded-lg focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 font-medium"
        >
          Skip to main content
        </a>
        <AuthProvider>
          <GoogleMapsProvider>
            <I18nProvider>
              <Providers>{children}</Providers>
            </I18nProvider>
          </GoogleMapsProvider>
        </AuthProvider>
        <ServiceWorkerRegistration />
        <EnhancedPWAInstallPrompt />
        <WhatsAppButtonAnimated />
      </body>
    </html>
  );
}
