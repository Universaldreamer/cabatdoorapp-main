// ============================================
// FILE: app/routes/page.tsx
// Complete Routes Directory – Internal Linking Hub
// Helps with crawlability and SEO value distribution
// ============================================

import { Metadata } from 'next';
import Link from 'next/link';
import { CITIES, generateRouteSlug } from '@/lib/cities';
import { Navigation } from '@/components/Navigation';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'All Outstation Cab Routes | CabAtDoor',
  description: 'Complete directory of all available outstation cab routes across Bihar, Uttar Pradesh, West Bengal, and Jharkhand. Find cab services from any city.',
  keywords: 'cab routes directory, outstation cab list, cab services list, taxi routes Bihar UP Bengal Jharkhand',
};

export default function RoutesPage() {
  const targetRegions = ['Bihar', 'Jharkhand', 'Uttar Pradesh', 'West Bengal'];
  const targetCities = CITIES.filter(c => targetRegions.includes(c.region));

  // Group cities by region for better organization
  const citiesByRegion = targetRegions.reduce((acc, region) => {
    acc[region] = targetCities.filter(c => c.region === region);
    return acc;
  }, {} as Record<string, typeof targetCities>);

  // Generate all route combinations
  const allRoutes = [];
  targetCities.forEach(from => {
    targetCities.forEach(to => {
      if (from.slug && to.slug && from.slug !== to.slug) {
        allRoutes.push({
          fromSlug: from.slug,
          toSlug: to.slug,
          fromName: from.name,
          toName: to.name,
          routeSlug: generateRouteSlug(from, to),
        });
      }
    });
  });

  // BreadcrumbList Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.cabatdoor.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Routes',
        item: 'https://www.cabatdoor.com/routes',
      },
    ],
  };

  // CollectionPage Schema for better indexing
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'All Outstation Cab Routes',
    url: 'https://www.cabatdoor.com/routes',
    description: 'Complete directory of all available outstation cab routes across Bihar, Uttar Pradesh, West Bengal, and Jharkhand.',
    mainEntity: allRoutes.map(route => ({
      '@type': 'ItemPage',
      url: `https://www.cabatdoor.com/${route.routeSlug}`,
      name: `Cab from ${route.fromName} to ${route.toName}`,
    })),
  };

  return (
    <div className="min-h-screen bg-background">
      <Script id="breadcrumb-schema" type="application/ld+json">
        {JSON.stringify(breadcrumbSchema)}
      </Script>
      <Script id="collection-schema" type="application/ld+json">
        {JSON.stringify(collectionSchema)}
      </Script>

      <Navigation />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <section className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              All Outstation Cab Routes
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
              Explore our complete directory of <strong>{allRoutes.length}+ outstation cab routes</strong> across Bihar, Uttar Pradesh, West Bengal, and Jharkhand. Find your route and book instantly.
            </p>
          </section>

          {/* Statistics */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-card rounded-lg p-6 text-center border border-border">
              <div className="text-3xl font-bold text-primary">{targetCities.length}</div>
              <div className="text-sm text-muted-foreground">Cities Covered</div>
            </div>
            <div className="bg-card rounded-lg p-6 text-center border border-border">
              <div className="text-3xl font-bold text-primary">{allRoutes.length}</div>
              <div className="text-sm text-muted-foreground">Routes Available</div>
            </div>
            <div className="bg-card rounded-lg p-6 text-center border border-border">
              <div className="text-3xl font-bold text-primary">{targetRegions.length}</div>
              <div className="text-sm text-muted-foreground">States Served</div>
            </div>
            <div className="bg-card rounded-lg p-6 text-center border border-border">
              <div className="text-3xl font-bold text-primary">24×7</div>
              <div className="text-sm text-muted-foreground">Available</div>
            </div>
          </section>

          {/* Routes by Region */}
          {Object.entries(citiesByRegion).map(([region, cities]) => (
            <section key={region} className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                {region}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cities.map(fromCity => (
                  <div
                    key={`${region}-${fromCity.slug}`}
                    className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
                  >
                    <h3 className="text-lg font-semibold text-foreground mb-4">
                      From {fromCity.name}
                    </h3>

                    <div className="space-y-2">
                      {targetCities
                        .filter(
                          toCity =>
                            toCity.slug !== fromCity.slug &&
                            toCity.region === region
                        )
                        .slice(0, 6)
                        .map(toCity => (
                          <Link
                            key={`${fromCity.slug}-${toCity.slug}`}
                            href={`/cab-from-${fromCity.slug}-to-${toCity.slug}`}
                            className="text-primary hover:underline text-sm flex items-center group"
                          >
                            <span className="mr-2 group-hover:mr-3 transition-all">→</span>
                            to {toCity.name}
                          </Link>
                        ))}

                      {/* Show more indicator */}
                      {targetCities.filter(
                        toCity =>
                          toCity.slug !== fromCity.slug &&
                          toCity.region === region
                      ).length > 6 && (
                        <p className="text-xs text-muted-foreground mt-2 pt-2 border-t border-border">
                          +{' '}
                          {targetCities.filter(
                            toCity =>
                              toCity.slug !== fromCity.slug &&
                              toCity.region === region
                          ).length - 6}{' '}
                          more routes
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}

          {/* Complete Route Table */}
          <section className="mt-16">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              Complete Route Directory
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {allRoutes.map(route => (
                <Link
                  key={`${route.fromSlug}-${route.toSlug}`}
                  href={`/${route.routeSlug}`}
                  className="bg-card border border-border rounded p-3 hover:bg-primary/5 transition-colors group"
                >
                  <div className="text-sm font-medium text-foreground group-hover:text-primary">
                    {route.fromName} → {route.toName}
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="mt-16 bg-primary/10 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Ready to Book Your Cab?
            </h2>
            <p className="text-muted-foreground mb-6">
              Find your route above, or use our instant booking form on the homepage.
            </p>
            <Link
              href="/"
              className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Book Now on WhatsApp
            </Link>
          </section>
        </div>
      </main>
    </div>
  );
}
