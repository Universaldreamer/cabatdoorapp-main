import { notFound } from 'next/navigation';
import { getCityBySlug, CITIES } from '@/lib/cities';
import BookingForm from '@/components/BookingForm';
import { PopularRoutes } from '@/components/PopularRoutes';
import { Metadata } from 'next';
import Script from 'next/script';

interface PageProps {
    params: Promise<{
        citySlug: string;
    }>;
}

// ============================================
// GENERATE STATIC PARAMS
// ============================================
export async function generateStaticParams() {
    return CITIES.map((city) => ({
        citySlug: city.slug,
    }));
}

// ============================================
// METADATA
// ============================================
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { citySlug } = await params;
    const city = getCityBySlug(citySlug);

    if (!city) {
        return {
            title: 'City Not Found | CabAtDoor',
        };
    }

    return {
        title: `Cabs in ${city.name} | Book Taxi Service | CabAtDoor`,
        description: `Book reliable cabs in ${city.name}. Local and outstation taxi service starting at ₹9/km. 24/7 service, verified drivers, and transparent pricing.`,
        keywords: `cabs in ${city.name}, taxi service ${city.name}, cab booking ${city.name}, outstation cab ${city.name}, car rental ${city.name}, taxi fare ${city.name}`,
        alternates: {
            canonical: `https://cabatdoor.com/cabs-in-${city.slug}`,
        },
        openGraph: {
            title: `Best Cab Service in ${city.name} | Book Online`,
            description: `Looking for a cab in ${city.name}? Book now with CabAtDoor for local and outstation trips. Affordable rates starting ₹9/km.`,
            url: `https://cabatdoor.com/cabs-in-${city.slug}`,
            type: 'website',
        },
    };
}

// ============================================
// PAGE COMPONENT
// ============================================
export default async function CityPage({ params }: PageProps) {
    const { citySlug } = await params;
    const city = getCityBySlug(citySlug);

    if (!city) {
        notFound();
    }

    // Local Business Structured Data
    const localBusinessSchema = {
        "@context": "https://schema.org",
        "@type": "TaxiService",
        "name": `CabAtDoor ${city.name}`,
        "image": "https://cabatdoor.com/assets/img/logo/logo.jpeg",
        "@id": `https://cabatdoor.com`,
        "url": `https://cabatdoor.com/cabs-in-${city.slug}`,
        "telephone": "+91-7654466209",
        "email": "info@cabatdoor.com",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": city.name,
            "addressRegion": city.region,
            "addressCountry": "IN",
            "postalCode": city.postalCode
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": city.latitude,
            "longitude": city.longitude
        },
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday"
            ],
            "opens": "00:00",
            "closes": "23:59"
        },
        "priceRange": "₹9-₹18 per km",
        "areaServed": [
            {
                "@type": "City",
                "name": city.name,
                "addressRegion": city.region
            }
        ]
    };

    return (
        <>
            <Script
                id="local-business-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(localBusinessSchema),
                }}
            />

            <main className="min-h-screen bg-background">
                {/* City Hero Section */}
                <section className="bg-primary/5 py-12 md:py-20">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-3xl md:text-5xl font-bold mb-4">
                            Premium Cab Service in {city.name}
                        </h1>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
                            Book safe, reliable, and affordable taxis in {city.name} for local and outstation travel.
                            Starting at just ₹9/km.
                        </p>
                    </div>
                </section>

                {/* Booking Form */}
                <div className="-mt-10 relative z-10 mb-12">
                    <BookingForm />
                </div>

                {/* Popular Routes from City */}
                <PopularRoutes
                    currentCity={city.slug}
                    title={`Popular Cab Routes from ${city.name}`}
                    showPricing={false}
                />

                {/* City Info Content */}
                <section className="py-16 container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <h2 className="text-3xl font-bold">Why Choose CabAtDoor in {city.name}?</h2>
                            <div className="space-y-4">
                                <div className="flex gap-4">
                                    <div className="bg-primary/10 p-3 rounded-full h-fit">
                                        <span className="text-2xl">🛡️</span>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg">Safe & Verified Drivers</h3>
                                        <p className="text-muted-foreground">All our drivers undergo background checks and are trained for outstation driving.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="bg-primary/10 p-3 rounded-full h-fit">
                                        <span className="text-2xl">💰</span>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg">Transparent Pricing</h3>
                                        <p className="text-muted-foreground">No hidden charges. You pay what shows on your booking receipt.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="bg-primary/10 p-3 rounded-full h-fit">
                                        <span className="text-2xl">🚕</span>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg">Multiple Car Options</h3>
                                        <p className="text-muted-foreground">Choose from Hatchback, Sedan, SUV, or Innova based on your needs.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-muted p-8 rounded-2xl">
                            <h3 className="text-xl font-bold mb-4">About {city.name} Taxi Service</h3>
                            <p className="text-muted-foreground mb-4">
                                CabAtDoor provides the best taxi service in {city.name}, served by a fleet of well-maintained cars.
                                Whether you need a cab for local sightseeing in {city.name}, airport transfer, or an outstation trip to nearby cities,
                                we have got you covered.
                            </p>
                            <p className="text-muted-foreground">
                                We cover all major locations in and around {city.name}, ensuring you reach your destination comfortably and on time.
                            </p>

                            <div className="mt-6 pt-6 border-t border-border">
                                <h4 className="font-semibold mb-2">Service Areas</h4>
                                <p className="text-sm text-muted-foreground">
                                    {city.name} City • {city.region} Region • Outstation to all major cities
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}
