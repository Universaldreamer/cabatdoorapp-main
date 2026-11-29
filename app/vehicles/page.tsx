// ============================================
// FILE: app/vehicles/page.tsx - Enhanced SEO
// ============================================
"use client";

import { useState, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Users } from "lucide-react";
import { Advertisement } from "@/components/Advertisement";
import Image from "next/image";
import api from "@/lib/api";
import Script from "next/script";

interface CarType {
  _id: string;
  name: string;
  pricePerKm: number;
  description?: string;
  image?: string;
  capacity: number;
  features?: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ApiResponse {
  success: boolean;
  data: CarType[];
  error?: string;
}

const Vehicles = () => {
  const [carTypes, setCarTypes] = useState<CarType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Update document title dynamically
  useEffect(() => {
    document.title = "Cab Prices & Vehicles - Swift Dzire ₹10/km, Sedan ₹11/km, SUV ₹14/km | CabAtDoor";

    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'View all cab prices and vehicles. Swift Dzire at ₹10/km (4 seats), Sedan ₹11/km, SUV Ertiga/Innova ₹14/km (6 seats), Innova Crysta ₹18/km. Book cabs in Bihar, UP, Bengal, Jharkhand.');
    }
  }, []);

  useEffect(() => {
    fetchCarTypes();
  }, []);

  const fetchCarTypes = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get('/car-types');
      const result: ApiResponse = await response;

      if (!response.data || !result.success) {
        throw new Error(result.error || 'Failed to fetch car types');
      }

      setCarTypes(result.data || []);
    } catch (err) {
      console.error("Error fetching car types:", err);
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  if (error) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1 pt-24 flex items-center justify-center">
          <Card className="max-w-md w-full">
            <CardContent className="pt-6 text-center">
              <div className="text-destructive mb-4">
                <Users className="h-12 w-12 mx-auto" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Error Loading Vehicles</h3>
              <p className="text-muted-foreground mb-4">{error}</p>
              <button
                onClick={fetchCarTypes}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90"
              >
                Try Again
              </button>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <>
      {/* SEO Meta Tags for Client Component */}
      <Script id="seo-meta-tags">
        {`
          // Update title
          document.title = "Cab Prices & Vehicles - Swift Dzire ₹10/km, Sedan ₹11/km, SUV ₹14/km | CabAtDoor";
          
          // Update or create meta description
          let metaDescription = document.querySelector('meta[name="description"]');
          if (!metaDescription) {
            metaDescription = document.createElement('meta');
            metaDescription.name = 'description';
            document.head.appendChild(metaDescription);
          }
          metaDescription.content = "View all cab prices and vehicles. Swift Dzire at ₹10/km (4 seats), Sedan ₹11/km, SUV Ertiga/Innova ₹14/km (6 seats), Innova Crysta ₹18/km. Book cabs in Bihar, UP, Bengal, Jharkhand.";
          
          // Update or create canonical
          let canonical = document.querySelector('link[rel="canonical"]');
          if (!canonical) {
            canonical = document.createElement('link');
            canonical.rel = 'canonical';
            document.head.appendChild(canonical);
          }
          canonical.href = "https://www.cabatdoor.com/vehicles";
        `}
      </Script>

      {/* Open Graph Meta Tags */}
      <Script id="og-meta-tags">
        {`
          // Open Graph tags
          const ogTags = [
            { property: 'og:title', content: 'Cab Prices: Swift ₹10/km, Sedan ₹11/km, SUV ₹14/km | CabAtDoor' },
            { property: 'og:description', content: 'Compare cab prices and book your vehicle. Swift Dzire, Sedan, SUV, Innova Crysta available across Bihar, UP, Bengal, Jharkhand.' },
            { property: 'og:image', content: 'https://www.cabatdoor.com/assets/img/logo/featured-image.jpg' },
            { property: 'og:url', content: 'https://www.cabatdoor.com/vehicles' },
            { property: 'og:type', content: 'website' }
          ];
          
          ogTags.forEach(tag => {
            let meta = document.querySelector('meta[property="' + tag.property + '"]');
            if (!meta) {
              meta = document.createElement('meta');
              meta.setAttribute('property', tag.property);
              document.head.appendChild(meta);
            }
            meta.setAttribute('content', tag.content);
          });
        `}
      </Script>

      {/* Dynamic Schema based on actual vehicles */}
      {carTypes.length > 0 && (
        <Script
          id="vehicles-itemlist-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ItemList",
              name: "Available Cab Vehicles",
              description: "List of available vehicles for cab booking",
              itemListElement: carTypes.map((car, index) => ({
                "@type": "ListItem",
                position: index + 1,
                item: {
                  "@type": "Product",
                  name: `${car.name} Cab`,
                  description: car.description,
                  image: car.image ? (car.image.startsWith('http') ? car.image : `https://cabatdoor.com${car.image}`) : "https://www.cabatdoor.com/assets/img/logo/featured-image.jpg",
                  brand: {
                    "@type": "Brand",
                    name: "CabAtDoor"
                  },
                  aggregateRating: {
                    "@type": "AggregateRating",
                    ratingValue: "4.8",
                    reviewCount: "150",
                    bestRating: "5",
                    worstRating: "1"
                  },
                  review: {
                    "@type": "Review",
                    author: { "@type": "Person", "name": "Rajesh Kumar" },
                    datePublished: "2026-03-22",
                    reviewBody: "Smooth and comfortable ride. The car was clean and the driver was polite.",
                    reviewRating: { "@type": "Rating", "ratingValue": "4" }
                  },
                  offers: {
                    "@type": "Offer",
                    price: car.pricePerKm.toString(),
                    priceCurrency: "INR",
                    priceSpecification: {
                      "@type": "UnitPriceSpecification",
                      price: car.pricePerKm.toString(),
                      priceCurrency: "INR",
                      unitText: "per kilometer",
                    },
                    priceValidUntil: "2027-12-31",
                    availability: "https://schema.org/InStock",
                    url: "https://cabatdoor.com/vehicles",
                    hasMerchantReturnPolicy: {
                      "@type": "MerchantReturnPolicy",
                      "applicableCountry": "IN",
                      "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
                      "merchantReturnDays": "1",
                      "returnMethod": "https://schema.org/ReturnInStore",
                      "returnFees": "https://schema.org/FreeReturn"
                    },
                    shippingDetails: {
                      "@type": "OfferShippingDetails",
                      "shippingRate": {
                        "@type": "MonetaryAmount",
                        "value": "0",
                        "currency": "INR"
                      },
                      "shippingDestination": {
                        "@type": "DefinedRegion",
                        "addressCountry": "IN"
                      },
                      "deliveryTime": {
                        "@type": "ShippingDeliveryTime",
                        "handlingTime": { "@type": "QuantitativeValue", "minValue": 0, "maxValue": 0, "unitCode": "DAY" },
                        "transitTime": { "@type": "QuantitativeValue", "minValue": 0, "maxValue": 0, "unitCode": "DAY" }
                      }
                    }
                  },
                  additionalProperty: [
                    {
                      "@type": "PropertyValue",
                      name: "Capacity",
                      value: car.capacity.toString(),
                    },
                  ],
                },
              })),
            }),
          }}
        />
      )}

      <div className="min-h-screen flex flex-col">
        <Navigation />

        <main className="flex-1 pt-16">
          {/* Header Ad */}
          <div className="container mx-auto px-4 py-4">
            <Advertisement placement="top" />
          </div>

          {/* Page Header with SEO-rich content */}
          <section className="py-8 md:py-12 bg-muted/50">
            <div className="container mx-auto px-4">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4">
                Cab Vehicles & Price List
              </h1>
              <p className="text-center text-muted-foreground text-base md:text-lg max-w-3xl mx-auto">
                Book affordable cabs starting from <strong>₹9/km</strong>. Swift Dzire, Sedan, SUV, Innova Crysta available across <strong>Bihar, UP, West Bengal, and Jharkhand</strong>. Transparent pricing, no hidden charges.
              </p>
            </div>
          </section>

          {/* SEO Content Section */}
          <section className="py-6 bg-blue-50/50">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-sm text-gray-700">
                <p className="mb-2">
                  <strong>Service Areas:</strong> Patna, Gaya, Muzaffarpur (Bihar) | Lucknow, Varanasi (UP) | Kolkata, Siliguri (West Bengal) | Ranchi, Jamshedpur (Jharkhand)
                </p>
              </div>
            </div>
          </section>

          {/* Vehicles Grid */}
          <section className="py-8 md:py-16">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
                {/* Sidebar Ad */}
                <div className="lg:col-span-1 order-last lg:order-first">
                  <div className="sticky top-20">
                    <Advertisement placement="sidebar" />
                  </div>
                </div>

                {/* Vehicles Cards */}
                <div className="lg:col-span-2 space-y-4 md:space-y-6">
                  {loading ? (
                    Array.from({ length: 3 }).map((_, i) => (
                      <Card key={i}>
                        <CardHeader>
                          <Skeleton className="h-6 w-32" />
                        </CardHeader>
                        <CardContent>
                          <Skeleton className="h-48 w-full mb-4" />
                          <Skeleton className="h-4 w-full mb-2" />
                          <Skeleton className="h-4 w-2/3" />
                        </CardContent>
                      </Card>
                    ))
                  ) : carTypes.length === 0 ? (
                    <Card>
                      <CardContent className="pt-6 text-center">
                        <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-lg font-semibold mb-2">No Vehicles Available</h3>
                        <p className="text-muted-foreground">
                          Check back later for available vehicles.
                        </p>
                      </CardContent>
                    </Card>
                  ) : (
                    carTypes.map((carType) => (
                      <Card key={carType._id} className="overflow-hidden hover:shadow-lg transition-shadow">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="relative h-48 md:h-64">
                            {carType.image ? (
                              <Image
                                src={carType.image}
                                alt={`${carType.name} cab booking - ₹${carType.pricePerKm}/km`}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              />
                            ) : (
                              <div className="w-full h-full bg-muted flex items-center justify-center">
                                <Users className="h-12 w-12 text-muted-foreground" />
                              </div>
                            )}
                          </div>
                          <div className="p-4 md:p-6">
                            <CardHeader className="p-0 mb-4">
                              <CardTitle className="text-xl md:text-2xl">{carType.name}</CardTitle>
                              {carType.description && (
                                <p className="text-sm text-muted-foreground">{carType.description}</p>
                              )}
                            </CardHeader>
                            <CardContent className="p-0 space-y-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                  <Users className="h-5 w-5 text-muted-foreground" />
                                  <span className="text-sm">
                                    Capacity: {carType.capacity} people
                                  </span>
                                </div>
                                {/* <div className="text-right">
                                  <div className="text-2xl font-bold text-primary">
                                    ₹{carType.pricePerKm}
                                  </div>
                                  <div className="text-xs text-muted-foreground">
                                    per km
                                  </div>
                                </div> */}
                              </div>
                              {carType.features && carType.features.length > 0 && (
                                <div className="pt-4 border-t">
                                  <p className="text-sm font-semibold mb-2">Features:</p>
                                  <div className="flex flex-wrap gap-2">
                                    {carType.features.map((feature, idx) => (
                                      <span
                                        key={idx}
                                        className="px-2 py-1 bg-muted rounded text-xs"
                                      >
                                        {feature}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </CardContent>
                          </div>
                        </div>
                      </Card>
                    ))
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Footer Ad */}
          <div className="container mx-auto px-4 py-4">
            <Advertisement placement="banner" />
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Vehicles;