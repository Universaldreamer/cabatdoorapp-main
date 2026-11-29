"use client"

import React from 'react';
import { useRouter } from 'next/navigation';
import { EnhancedNavigation } from "@/components/EnhancedNavigation";
import EnhancedHero from "@/components/EnhancedHero";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Location } from '@/types';
import dynamic from 'next/dynamic';
import Script from 'next/script';
import LandingSearch from "@/components/LandingSearch";
import { Advertisement } from '@/components/Advertisement';
import { useTranslation } from 'react-i18next';
import PromoBanners from '@/components/PromoBanners';

const Stats = dynamic(() => import('@/components/Stats'), { ssr: false });
const Testimonials = dynamic(() => import('@/components/Testimonials'), { ssr: false });
const Footer = dynamic(() => import('@/components/Footer'), { ssr: true });
const OfferBanner = dynamic(() => import('@/components/OfferBanner'), { ssr: false });
const AdDialog = dynamic(() => import('@/components/AdDialog').then(mod => mod.AdDialog), { ssr: false });
const PopularRoutes = dynamic(() => import('@/components/PopularRoutes').then(mod => mod.PopularRoutes), { ssr: true });
const NotificationPrompt = dynamic(() => import('@/components/NotificationPrompt').then(mod => mod.NotificationPrompt), { ssr: false });

const Index = () => {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background">
      <Script 
        src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`}
        strategy="lazyOnload"
      />
      
      {/* Schema Markup for SEO Audit - LocalBusiness & TaxiService */}
      <Script id="organization-schema" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "CabAtDoor",
          "url": "https://www.cabatdoor.com",
          "logo": "https://www.cabatdoor.com/neww.jpeg",
          "sameAs": [
            "https://www.facebook.com/people/Cab-AT-Door/61575107704343/",
            "https://www.instagram.com/cabatdoor/",
            "https://www.linkedin.com/company/cabatdoor/"
          ],
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+91-7654466209",
            "contactType": "customer service"
          }
        })}
      </Script>
      <Script id="taxi-service-schema" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TaxiService",
          "name": "CabAtDoor - Outstation Cab Service",
          "description": "Premium outstation cab service in Bihar, UP, West Bengal, and Jharkhand. Affordable rates starting from ₹9/km.",
          "provider": {
            "@type": "LocalBusiness",
            "name": "CabAtDoor",
            "image": "https://www.cabatdoor.com/neww.jpeg",
            "telephone": "+91-7654466209",
            "priceRange": "₹₹",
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
            }
          },
          "areaServed": ["Bihar", "Uttar Pradesh", "West Bengal", "Jharkhand"],
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Cab Services",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": { "@type": "Service", "name": "One Way Cab" }
              },
              {
                "@type": "Offer",
                "itemOffered": { "@type": "Service", "name": "Round Trip Cab" }
              }
            ]
          }
        })}
      </Script>
      <Script id="howto-schema" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          "name": "How to Book a Cab on CabAtDoor",
          "description": "Follow these 3 simple steps to book your outstation cab instantly.",
          "step": [
            {
              "@type": "HowToStep",
              "name": "Enter Trip Details",
              "text": "Enter your pickup location, destination, and select your preferred travel date and time.",
              "url": "https://www.cabatdoor.com/#search-section"
            },
            {
              "@type": "HowToStep",
              "name": "Choose Vehicle",
              "text": "Select from our range of vehicles including Swift Dzire, Sedan, or SUV based on your needs.",
              "url": "https://www.cabatdoor.com/#search-section"
            },
            {
              "@type": "HowToStep",
              "name": "Get Confirmation",
              "text": "Receive your booking confirmation and driver details instantly via WhatsApp.",
              "url": "https://www.cabatdoor.com/#search-section"
            }
          ]
        })}
      </Script>

      {/* WebSite SearchAction Schema – Sitelinks Search Box (AEO Appendix) */}
      <Script id="website-searchaction-schema" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "url": "https://www.cabatdoor.com",
          "name": "CabAtDoor",
          "potentialAction": {
            "@type": "SearchAction",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": "https://www.cabatdoor.com/search?q={search_term_string}"
            },
            "query-input": "required name=search_term_string"
          }
        })}
      </Script>

      {/* Speakable Schema – Voice Search / AEO Section 3.3 */}
      <Script id="speakable-schema" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "url": "https://www.cabatdoor.com",
          "speakable": {
            "@type": "SpeakableSpecification",
            "cssSelector": [".hero-tagline", ".pricing-summary", ".booking-cta"]
          }
        })}
      </Script>

      <AdDialog />
      <OfferBanner />
      <EnhancedNavigation />

      {/* Modern Hero + Search Grid */}
      <section className="relative pt-20 pb-12 overflow-hidden bg-background">
        {/* Subtle Grid Background */}
        <div className="absolute inset-0 bg-grid-black/[0.02] dark:bg-grid-white/[0.02]" />
        
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-96 h-96 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 items-center gap-12 pt-8 lg:pt-16">
            {/* Hero - Text Content */}
            <div className="w-full">
              <EnhancedHero align="left" />
            </div>

            {/* Search Form */}
            <div className="w-full">
              <div id="search-section" className="relative group">
                {/* Glow Effect behind form */}
                <div className="absolute inset-0 bg-primary/10 blur-2xl rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <LandingSearch />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 mt-20 space-y-24 mb-20">
        {/* Promo Section */}
        <section className="animate-in fade-in slide-in-from-bottom-10 duration-700">
          <PromoBanners />
        </section>

        {/* Stats Section */}
        <section className="animate-in fade-in slide-in-from-bottom-10 duration-700 delay-100">
          <Stats />
        </section>

        {/* Main Grid: Content + Sidebar */}
        <div className="flex flex-col lg:flex-row gap-16 item-start">
          <div className="flex-1 space-y-24">
            <PopularRoutes title="Popular Cab Routes" limit={9} showPricing={true} />
            <Testimonials />
          </div>

          {/* Uber-style Sidebar */}
          <aside className="lg:w-80 space-y-8 sticky top-24 h-fit">
            <Card className="rounded-[2.5rem] border-none bg-muted/40 shadow-none p-2">
              <CardHeader>
                <CardTitle className="text-xl font-black uppercase tracking-tighter px-2">{t('common.whyChooseUs')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-sm">
                {[
                  { title: t('common.transparentPricing'), desc: t('common.noHiddenCharges'), icon: "💰" },
                  { title: t('common.available24x7'), desc: t('common.bookAnytime'), icon: "⏰" },
                  { title: t('common.instantConfirmation'), desc: t('common.getWhatsAppConfirmation'), icon: "📱" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="w-10 h-10 rounded-2xl bg-background flex items-center justify-center shrink-0 shadow-sm border border-border group-hover:scale-110 transition-transform duration-300">
                      <span className="text-lg">{item.icon}</span>
                    </div>
                    <div>
                      <p className="font-bold text-foreground">{item.title}</p>
                      <p className="text-muted-foreground leading-relaxed text-xs">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
            
            <div className="rounded-[2rem] overflow-hidden shadow-xl border border-border/50">
              <Advertisement placement="sidebar" />
            </div>
          </aside>
        </div>
      </div>

      <NotificationPrompt />
      <Footer />
    </div>
  );
};

export default Index;
