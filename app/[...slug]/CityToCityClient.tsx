"use client";

import { useState, useEffect } from 'react';
import { Navigation } from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowRight, MapPin, Clock, IndianRupee, Users, Star, Check, Loader2, Phone, Mail } from 'lucide-react';
import Link from 'next/link';
import Script from 'next/script';
import Image from 'next/image';
import api from '@/lib/api';
import type { CityData } from '@/lib/cities';
import { CITIES } from '@/lib/cities';
import { useTranslation } from 'react-i18next';

interface VehicleType {
  _id: string;
  name: string;
  pricePerKm: number;
  description: string;
  image: string;
  capacity: number;
  isActive: boolean;
}

interface VehicleWithPrice extends VehicleType {
  distance: number;
  priceCalculationDistance: number;
  totalPrice: number;
  distanceText: string;
  durationText: string;
}

interface CityToCityClientProps {
  fromCity: CityData;
  toCity: CityData;
  routeData: {
    distance: number;
    distanceText: string;
    durationText: string;
    priceCalculationDistance: number;
    type?: 'route' | 'airport' | 'circuit';
  };
  faqStructuredData: any;
  breadcrumbStructuredData: any;
  localBusinessStructuredData: any;
}

export default function CityToCityClient({
  fromCity,
  toCity,
  routeData,
  faqStructuredData,
  breadcrumbStructuredData,
  localBusinessStructuredData,
}: CityToCityClientProps) {
  const { t } = useTranslation();
  const [vehicles, setVehicles] = useState<VehicleType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const result = await api.get('/car-types?activeOnly=true');
        if (!result.success) {
          throw new Error(result.error || 'Failed to fetch vehicles');
        }
        setVehicles(result.data || []);
      } catch (error: any) {
        console.error("Error fetching vehicles:", error);
        setError(error.message || "Failed to load vehicles");
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles();
  }, []);

  const pricing: VehicleWithPrice[] = vehicles.map(vehicle => ({
    ...vehicle,
    distance: routeData.distance,
    priceCalculationDistance: routeData.priceCalculationDistance,
    totalPrice: Math.round(routeData.priceCalculationDistance * vehicle.pricePerKm),
    distanceText: routeData.distanceText,
    durationText: routeData.durationText,
  }));

  const serviceStructuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `Cab from ${fromCity.name} to ${toCity.name}`,
    "description": `Book affordable cab from ${fromCity.name} to ${toCity.name} starting from ₹${vehicles.length > 0 ? Math.min(...vehicles.map(v => v.pricePerKm)) : 9} per km`,
    "provider": {
      "@type": "Organization",
      "name": "CabAtDoor",
      "url": "https://cabatdoor.com",
      "telephone": "+91-7654466209"
    },
    "areaServed": [
      {
        "@type": "City",
        "name": fromCity.name,
        "addressRegion": fromCity.region,
        "addressCountry": "IN"
      },
      {
        "@type": "City",
        "name": toCity.name,
        "addressRegion": toCity.region,
        "addressCountry": "IN"
      }
    ],
    "serviceType": "Taxi Service",
    "offers": pricing.map(vehicle => ({
      "@type": "Offer",
      "name": `${vehicle.name} from ${fromCity.name} to ${toCity.name}`,
      "price": vehicle.totalPrice.toString(),
      "priceCurrency": "INR",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": vehicle.pricePerKm.toString(),
        "priceCurrency": "INR",
        "unitText": "per kilometer"
      },
      "description": vehicle.description,
      "availability": "https://schema.org/InStock"
    })),
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "150",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  const minPrice = pricing.length > 0 ? Math.min(...pricing.map(v => v.totalPrice)) : 0;
  const minPricePerKm = vehicles.length > 0 ? Math.min(...vehicles.map(v => v.pricePerKm)) : 9;

  return (
    <>
      {/* Structured Data Scripts */}
      <Script
        id="service-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceStructuredData) }}
        strategy="afterInteractive"
      />
      <Script
        id="faq-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
        strategy="afterInteractive"
      />
      <Script
        id="breadcrumb-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }}
        strategy="afterInteractive"
      />
      <Script
        id="local-business-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessStructuredData) }}
        strategy="afterInteractive"
      />

      <div className="min-h-screen bg-background">
        <Navigation />

        {/* Hero Section */}
        <section className="relative pt-20 pb-12 bg-gradient-to-br from-primary/10 via-primary/5 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              {/* Breadcrumb */}
              <nav className="flex justify-center mb-4 text-sm text-muted-foreground">
                <Link href="/" className="hover:text-primary">{t('common.home')}</Link>
                <span className="mx-2">/</span>
                <Link href={`/cabs-in-${fromCity.slug}`} className="hover:text-primary">{fromCity.name}</Link>
                <span className="mx-2">/</span>
                <span className="text-foreground">{toCity.name}</span>
              </nav>

              <h1 className="text-3xl md:text-5xl font-bold mb-4">
                {routeData.type === 'airport' ? (
                  <>{fromCity.name} <span className="text-primary">Airport Transfer</span> Service</>
                ) : routeData.type === 'circuit' ? (
                  <><span className="text-primary">{fromCity.name}</span> Buddhist Circuit Cab</>
                ) : (
                  <>{t('cityToCity.cabFrom')} <span className="text-primary">{fromCity.name}</span> {t('cityToCity.to')}{' '}
                  <span className="text-primary">{toCity.name}</span></>
                )}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-6">
                {routeData.type === 'airport' 
                  ? `Reliable pickup & drop for ${fromCity.nearbyAirport || fromCity.name + ' Airport'}. Affordable fixed rates.`
                  : routeData.type === 'circuit'
                  ? `Explore Bodh Gaya, Rajgir, and Nalanda with our specialized Buddhist Circuit package.`
                  : `${t('cityToCity.bookAffordable')} ${t('cityToCity.startingFrom')} ₹${minPricePerKm}/${t('cityToCity.perKm')} • ${routeData.distanceText} • ${routeData.durationText}`}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-lg border">
                  <MapPin className="w-5 h-5 text-green-500" />
                  <span className="font-semibold">{fromCity.name}</span>
                </div>
                <ArrowRight className="w-5 h-5 text-primary rotate-90 sm:rotate-0" />
                <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-lg border">
                  <MapPin className="w-5 h-5 text-red-500" />
                  <span className="font-semibold">{toCity.name}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="bg-card p-4 rounded-lg border">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium">{t('common.distance')}</span>
                  </div>
                  <p className="text-2xl font-bold text-primary">{routeData.distanceText}</p>
                </div>
                <div className="bg-card p-4 rounded-lg border">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium">{t('common.duration')}</span>
                  </div>
                  <p className="text-2xl font-bold text-primary">{routeData.durationText}</p>
                </div>
                <div className="bg-card p-4 rounded-lg border">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <IndianRupee className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium">{t('common.startingPrice')}</span>
                  </div>
                  <p className="text-2xl font-bold text-primary">
                    {minPrice > 0 ? `₹${minPrice}` : t('common.loading')}
                  </p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="gap-2">
                  <Link href={`/?pickup=${encodeURIComponent(fromCity.name)}&destination=${encodeURIComponent(toCity.name)}`}>
                    <Phone className="w-4 h-4" />
                    {t('common.bookNow')}
                  </Link>
                </Button>
                {/* Pre-filled WhatsApp Deep Link – Agent-Ready (Audit §5.4) */}
                <Button size="lg" variant="outline" asChild className="gap-2 border-green-500 text-green-600 hover:bg-green-50 dark:hover:bg-green-950">
                  <a
                    href={`https://wa.me/917654466209?text=${encodeURIComponent(`Book cab from ${fromCity.name} to ${toCity.name} – Swift Dzire – CabAtDoor`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    📱 WhatsApp Booking
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild className="gap-2">
                  <a href="tel:+917654466209">
                    <Phone className="w-4 h-4" />
                    {t('common.call')}: +91-7654466209
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
                {t('common.chooseVehicleFor')} {fromCity.name} {t('cityToCity.to')} {toCity.name}
              </h2>

              {loading && (
                <div className="flex flex-col items-center justify-center py-12">
                  <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                  <p className="text-muted-foreground">{t('common.loadingVehicles')}</p>
                </div>
              )}

              {error && !loading && (
                <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-6 text-center">
                  <p className="text-destructive font-medium mb-2">{t('common.failedToLoad')}</p>
                  <p className="text-sm text-muted-foreground">{error}</p>
                  <Button onClick={() => window.location.reload()} variant="outline" className="mt-4">
                    {t('common.reload')}
                  </Button>
                </div>
              )}

              {!loading && !error && pricing.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {pricing.map((vehicle) => (
                    <Card key={vehicle._id} className="overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
                      <div className="relative aspect-video bg-gradient-to-br from-muted to-muted/50">
                        {vehicle.image ? (
                          <Image
                            src={vehicle.image}
                            alt={`${vehicle.name} for ${fromCity.name} to ${toCity.name}`}
                            fill
                            className="object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop';
                            }}
                          />
                        ) : (
                          <div className="flex items-center justify-center h-full">
                            <Users className="w-8 h-8 text-muted-foreground" />
                          </div>
                        )}
                      </div>

                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{vehicle.name}</CardTitle>
                          <Badge variant="secondary" className="flex items-center gap-1">
                            <Star className="w-3 h-3 fill-current" />
                            4.8
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{vehicle.description}</p>
                      </CardHeader>

                      <CardContent className="space-y-4">
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">{t('vehicles.capacity')}:</span>
                            <span className="font-medium">{vehicle.capacity} {t('vehicles.people')}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">{t('booking.price')}:</span>
                            <span className="font-medium">₹{vehicle.pricePerKm}/{t('vehicles.perKm')}</span>
                          </div>
                          <Separator />
                          <div className="flex justify-between font-semibold text-lg">
                            <span>{t('booking.price')}:</span>
                            <span className="text-primary">₹{vehicle.totalPrice}</span>
                          </div>
                        </div>

                        <Button className="w-full" asChild>
                          <Link href={`/?pickup=${encodeURIComponent(fromCity.name)}&destination=${encodeURIComponent(toCity.name)}&vehicle=${vehicle.name}`}>
                            {t('booking.book')} {vehicle.name}
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* About Route Section */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">
                About {fromCity.name} to {toCity.name} Cab Service
              </h2>

              <Card>
                <CardContent className="p-6 space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Looking for a reliable cab service from <strong>{fromCity.name}</strong> to <strong>{toCity.name}</strong>? 
                    CabAtDoor offers the best outstation taxi service covering <strong>{routeData.distanceText}</strong> with 
                    comfortable rides and professional drivers. Book your cab now and enjoy a hassle-free journey.
                  </p>

                  <p className="text-muted-foreground leading-relaxed">
                    The distance between {fromCity.name} ({fromCity.region}) and {toCity.name} ({toCity.region}) is 
                    approximately <strong>{routeData.distanceText}</strong>. The travel time is around{' '}
                    <strong>{routeData.durationText}</strong> depending on traffic and road conditions. Our transparent 
                    pricing starts from just <strong>₹{minPricePerKm} per kilometer</strong>.
                  </p>

                  <p className="text-muted-foreground leading-relaxed">
                    We provide various vehicle options including Swift Dzire, Sedan, SUV, and Innova Crysta to accommodate 
                    different group sizes and comfort preferences. All our drivers are verified, experienced, and well-versed 
                    with the {fromCity.name} to {toCity.name} route.
                  </p>

                  {(fromCity.popularHighway || toCity.popularHighway || fromCity.nearbyAirport || toCity.nearbyAirport) && (
                    <div className="grid sm:grid-cols-2 gap-6 pt-4">
                      {(fromCity.popularHighway || toCity.popularHighway) && (
                        <div className="space-y-3">
                          <h4 className="font-bold text-sm uppercase tracking-wider text-foreground/70 flex items-center gap-2">
                             <MapPin className="w-4 h-4" /> Recommended Route
                          </h4>
                          <div className="p-4 bg-muted/50 rounded-2xl border border-border/50">
                             <p className="text-sm font-medium">The most preferred route from {fromCity.name} to {toCity.name} is via <strong>{fromCity.popularHighway || toCity.popularHighway}</strong>, which offers the best road conditions and faster travel time.</p>
                          </div>
                        </div>
                      )}
                      {(fromCity.nearbyAirport || toCity.nearbyAirport) && (
                        <div className="space-y-3">
                          <h4 className="font-bold text-sm uppercase tracking-wider text-foreground/70 flex items-center gap-2">
                             <Loader2 className="w-4 h-4" /> Nearby Airports
                          </h4>
                          <div className="p-4 bg-muted/50 rounded-2xl border border-border/50">
                             <ul className="text-sm space-y-2">
                                {fromCity.nearbyAirport && <li>• {fromCity.name}: <strong>{fromCity.nearbyAirport}</strong></li>}
                                {toCity.nearbyAirport && <li>• {toCity.name}: <strong>{toCity.nearbyAirport}</strong></li>}
                             </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 mt-6">
                    <h3 className="font-semibold mb-4 text-lg flex items-center gap-2">
                      <Check className="w-5 h-5 text-primary" />
                      What's Included in Your {fromCity.name} to {toCity.name} Trip
                    </h3>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>Base fare covers {routeData.priceCalculationDistance} km journey</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>Verified and experienced drivers familiar with the route</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>Clean and well-maintained vehicles</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>24/7 customer support and assistance</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>Flexible pickup time and location</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Related Routes Section - Internal Linking for SEO */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">
                Popular Routes from {fromCity.name}
              </h2>
              
              {fromCity.popularRoutes && fromCity.popularRoutes.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {fromCity.popularRoutes.slice(0, 9).map(toSlug => {
                    // You would need to get the city name from slug
                    // For now, using the slug as display
                    const toCity_ = CITIES.find(c => c.slug === toSlug);
                    if (!toCity_ || toCity_.slug === fromCity.slug) return null;
                    
                    return (
                      <Link
                        key={toSlug}
                        href={`/cab-from-${fromCity.slug}-to-${toSlug}`}
                        className="group block bg-card hover:bg-primary/5 border border-border rounded-lg p-4 transition-all duration-200 hover:border-primary/50"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                              {fromCity.name} → {toCity_.name}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              Starting ₹9/km
                            </p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}

              {/* View All Routes Link */}
              <div className="text-center mt-8">
                <Link
                  href="/routes"
                  className="inline-block text-primary hover:underline font-semibold"
                >
                  View All 500+ Routes →
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
