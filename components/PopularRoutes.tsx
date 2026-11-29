// ============================================
// FILE: components/PopularRoutes.tsx
// Popular Routes Component for SEO and Internal Linking
// ============================================

'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin, IndianRupee } from 'lucide-react';
import { getPopularCityPairs, getCityBySlug, generateRouteSlug } from '@/lib/cities';
import { useTranslation } from 'react-i18next';

interface PopularRoutesProps {
  currentCity?: string;
  limit?: number;
  title?: string;
  showPricing?: boolean;
}

export function PopularRoutes({
  currentCity,
  limit = 6,
  title,
  showPricing = false
}: PopularRoutesProps) {
  const { t } = useTranslation();
  const popularPairs = getPopularCityPairs();
  const sectionTitle = title || t('popularRoutes.title');

  // Filter routes if currentCity is provided
  const filteredPairs = currentCity
    ? popularPairs.filter(pair =>
        pair.from.slug === currentCity ||
        pair.to.slug === currentCity
      )
    : popularPairs;

  const displayPairs = filteredPairs.slice(0, limit);

  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">{sectionTitle}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t('popularRoutes.description')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayPairs.map(({ from, to }, index) => (
              <Card key={`${from.slug}-${to.slug}`} className="hover:shadow-lg transition-all hover:-translate-y-1">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium text-muted-foreground">
                        {from.region}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </div>
                  <CardTitle className="text-lg flex items-center gap-2">
                    {from.name}
                    <ArrowRight className="w-4 h-4 text-primary" />
                    {to.name}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t('popularRoutes.from')}:</span>
                      <span className="font-medium">{from.name}, {from.state}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t('popularRoutes.to')}:</span>
                      <span className="font-medium">{to.name}, {to.state}</span>
                    </div>
                    {showPricing && (
                      <div className="flex justify-between border-t pt-2">
                        <span className="text-muted-foreground">{t('popularRoutes.startingFrom')}:</span>
                        <span className="font-bold text-primary flex items-center gap-1">
                          <IndianRupee className="w-3 h-3" />
                          9/{t('vehicles.perKm')}
                        </span>
                      </div>
                    )}
                  </div>

                  <Button
                    className="w-full"
                    size="sm"
                    asChild
                  >
                    <Link href={`/cab-from-${from.slug}-to-${to.slug}`}>
                      {t('popularRoutes.viewDetails')}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* SEO-friendly internal links */}
          <div className="mt-8 text-center">
            <div className="flex flex-wrap justify-center gap-2 text-sm">
              {displayPairs.slice(0, 10).map(({ from, to }) => (
                <Link
                  key={`link-${from.slug}-${to.slug}`}
                  href={`/cab-from-${from.slug}-to-${to.slug}`}
                  className="text-primary hover:underline"
                >
                  {t('popularRoutes.cabFrom')} {from.name} {t('popularRoutes.to')} {to.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Compact version for sidebars or smaller spaces
export function PopularRoutesCompact({ limit = 5 }: { limit?: number }) {
  const { t } = useTranslation();
  const popularPairs = getPopularCityPairs().slice(0, limit);

  return (
    <div className="space-y-2">
      <h3 className="font-semibold text-sm mb-3">{t('popularRoutes.title')}</h3>
      {popularPairs.map(({ from, to }) => (
        <Link
          key={`${from.slug}-${to.slug}`}
          href={`/cab-from-${from.slug}-to-${to.slug}`}
          className="block p-2 rounded-md hover:bg-muted transition-colors"
        >
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">
              {from.name} → {to.name}
            </span>
            <ArrowRight className="w-3 h-3 text-primary" />
          </div>
          <p className="text-xs text-muted-foreground">
            {t('popularRoutes.fromPrice')} ₹11/{t('vehicles.perKm')} • {t('popularRoutes.verifiedDrivers')}
          </p>
        </Link>
      ))}

      <div className="pt-2 border-t">
        <Link
          href="/vehicles"
          className="text-primary text-sm hover:underline"
        >
          {t('popularRoutes.viewAllVehicles')} →
        </Link>
      </div>
    </div>
  );
}
