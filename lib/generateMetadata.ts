
// ============================================
// FILE 4: lib/generateMetadata.ts (helper for dynamic pages)
// ============================================
import type { Metadata } from 'next';

interface MetadataProps {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  canonical?: string;
}

export function generatePageMetadata({
  title,
  description,
  keywords,
  ogImage = 'https://www.cabatdoor.com/assets/img/logo/featured-image.jpg',
  canonical,
}: MetadataProps): Metadata {
  const fullTitle = title ? `${title} | CabAtDoor` : 'CabAtDoor';
  const fullDescription = description || 'Book outstation cab from all over India at best price.';

  return {
    title: fullTitle,
    description: fullDescription,
    keywords: keywords || ['cab booking', 'taxi service', 'car rental'],
    openGraph: {
      title: fullTitle,
      description: fullDescription,
      images: [ogImage],
      url: canonical || 'https://cabatdoor.com',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: fullDescription,
      images: [ogImage],
    },
    alternates: canonical ? {
      canonical,
    } : undefined,
  };
}

// ============================================
// USAGE EXAMPLE: app/services/page.tsx
// ============================================
// import { generatePageMetadata } from '@/lib/generateMetadata';
//
// export const metadata = generatePageMetadata({
//   title: 'Our Services',
//   description: 'Outstation cabs, airport taxi, local rentals at best prices',
//   keywords: ['outstation cabs', 'airport taxi', 'car rental'],
//   canonical: 'https://cabatdoor.com/services',
// });
//
// export default function ServicesPage() {
//   return <div>Services content...</div>;
// }