// ============================================
// FILE: app/sitemap.ts
// Generate sitemap.xml for all routes
// ============================================

import { MetadataRoute } from 'next';
import { CITIES, getCityBySlug } from '@/lib/cities';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.cabatdoor.com';
  const cities = CITIES;

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];

  // Generate route pages - ALL city-to-city combinations
  const routePages: MetadataRoute.Sitemap = [];

  // Target regions/states for comprehensive coverage
  const targetRegions = ['Bihar', 'Jharkhand', 'West Bengal', 'Uttar Pradesh'];
  const targetStates = ['BR', 'JH', 'WB', 'UP'];

  // Filter cities in target regions
  const targetCities = cities.filter(city =>
    targetRegions.includes(city.region) || targetStates.includes(city.state)
  );

  // Generate ALL combinations within target regions
  targetCities.forEach((fromCity) => {
    targetCities.forEach((toCity) => {
      // Validate slugs
      if (!fromCity.slug || !toCity.slug) return;

      // Skip same city
      if (fromCity.slug === toCity.slug) return;

      routePages.push({
        url: `${baseUrl}/cab-from-${fromCity.slug}-to-${toCity.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    });
  });

  // Also include popular routes (for cities outside target regions)
  cities.forEach((fromCity) => {
    if (fromCity.popularRoutes && fromCity.popularRoutes.length > 0) {
      fromCity.popularRoutes.forEach((toSlug) => {
        if (!toSlug) return;
        const toCity = getCityBySlug(toSlug);

        // Validate cities exist and have slugs
        if (toCity && toCity.slug && fromCity.slug && fromCity.slug !== toSlug) {
          const routeUrl = `${baseUrl}/cab-from-${fromCity.slug}-to-${toSlug}`;
          // Only add if not already included
          const exists = routePages.some(r => r.url === routeUrl);
          if (!exists) {
            routePages.push({
              url: routeUrl,
              lastModified: new Date(),
              changeFrequency: 'weekly',
              priority: 0.8,
            });
          }
        }
      });
    }
  });

  // Remove duplicate routes
  const uniqueRoutes = Array.from(
    new Map(routePages.map(item => [item.url, item])).values()
  );

  // Generate city landing pages
  const cityPages: MetadataRoute.Sitemap = cities.map((city) => ({
    url: `${baseUrl}/cabs-in-${city.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));
  
  // Add specialized high-priority routes for Bihar
  const biharCities = cities.filter(c => c.region === 'Bihar');
  const specializedRoutes: MetadataRoute.Sitemap = [];
  
  biharCities.forEach(city => {
    // Airport routes for cities with airports
    if (city.nearbyAirport) {
      specializedRoutes.push({
        url: `${baseUrl}/${city.slug}-airport-cab-service`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.9,
      });
    }
  });

  // Add Buddhist Circuit
  specializedRoutes.push({
    url: `${baseUrl}/bihar-buddhist-circuit-cab`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.9,
  });

  console.log(`✅ Generated sitemap with ${uniqueRoutes.length} route pages and ${specializedRoutes.length} specialized routes`);

  return [...staticPages, ...uniqueRoutes, ...cityPages, ...specializedRoutes];
}