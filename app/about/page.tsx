"use client"

// app/about/page.tsx — E-E-A-T enhanced version (Audit §4.1)
import { Navigation } from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Shield, Clock, Award, MapPin, Star, Phone, CheckCircle } from "lucide-react";
import Image from "next/image";
import Script from "next/script";
import { useTranslation } from "react-i18next";
import miniCar from "@/assets/mini-car.jpg";
import sedanCar from "@/assets/sedan-car.jpg";
import suvCar from "@/assets/suv-car.jpg";

export default function About() {
  const { t } = useTranslation();

  const features = [
    {
      icon: Users,
      title: t('about.features.professionalDrivers'),
      description: t('about.features.professionalDriversDesc'),
    },
    {
      icon: Shield,
      title: t('about.features.safeSecure'),
      description: t('about.features.safeSecureDesc'),
    },
    {
      icon: Clock,
      title: t('about.features.onTime'),
      description: t('about.features.onTimeDesc'),
    },
    {
      icon: Award,
      title: t('about.features.bestRates'),
      description: t('about.features.bestRatesDesc'),
    },
  ];

  const vehicles = [
    { name: "Mini / WagonR", model: "₹9/km", image: miniCar, capacity: "4 Seater" },
    { name: "Sedan / Dzire", model: "₹10/km", image: sedanCar, capacity: "4 Seater" },
    { name: "SUV / Innova", model: "₹14/km", image: suvCar, capacity: "7 Seater" },
  ];

  // E-E-A-T trust stats
  const trustStats = [
    { label: "Years in Business", value: "5+", icon: "🏢" },
    { label: "Routes Served", value: "500+", icon: "🗺️" },
    { label: "Happy Customers", value: "10,000+", icon: "😊" },
    { label: "Rating", value: "4.7 ★", icon: "⭐" },
    { label: "States Covered", value: "4", icon: "📍" },
    { label: "Availability", value: "24×7", icon: "🕐" },
  ];

  // Organization schema for About page (E-E-A-T)
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    "name": "CabAtDoor",
    "url": "https://www.cabatdoor.com",
    "logo": "https://www.cabatdoor.com/newlogobg.png",
    "foundingDate": "2020",
    "description": "CabAtDoor is an outstation cab booking service founded in 2020, serving Bihar, Uttar Pradesh, West Bengal, and Jharkhand. Transparent per-km pricing with no hidden charges.",
    "telephone": "+91-7654466209",
    "email": "support@cabatdoor.com",
    "priceRange": "₹9–₹18 per km",
    "paymentAccepted": ["Cash", "UPI", "WhatsApp Pay"],
    "areaServed": ["Bihar", "Uttar Pradesh", "West Bengal", "Jharkhand"],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jagdeo Path",
      "addressLocality": "Patna",
      "addressRegion": "Bihar",
      "postalCode": "800014",
      "addressCountry": "IN"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.7",
      "reviewCount": "384",
      "bestRating": "5"
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Script id="about-org-schema" type="application/ld+json">
        {JSON.stringify(orgSchema)}
      </Script>

      <Navigation />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">

          {/* Hero Section */}
          <section className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('about.title').split('CabAtDoor')[0]}{' '}
              <span className="text-primary">CabAtDoor</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('about.subtitle')}
            </p>
          </section>

          {/* E-E-A-T Trust Stats — Audit §4.1 */}
          <section className="mb-16">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {trustStats.map((stat, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center p-5 bg-card border border-border rounded-2xl hover:shadow-md transition-shadow text-center"
                >
                  <span className="text-3xl mb-2">{stat.icon}</span>
                  <p className="text-2xl font-black text-primary">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1 leading-tight">{stat.label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Features */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-300"
                style={{ animation: `fadeIn 0.5s ease-out ${index * 100}ms both` }}
              >
                <CardContent className="p-6 text-center">
                  <feature.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </section>

          {/* Our Fleet */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-foreground text-center mb-8">
              {t('about.fleet')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {vehicles.map((vehicle, index) => (
                <Card
                  key={index}
                  className="overflow-hidden hover:shadow-xl transition-shadow duration-300"
                  style={{ animation: `fadeIn 0.5s ease-out ${index * 100}ms both` }}
                >
                  <div className="relative h-48 w-full">
                    <Image
                      src={vehicle.image}
                      alt={`${vehicle.name} outstation cab – CabAtDoor`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      {vehicle.name}
                    </h3>
                    <p className="text-primary font-bold text-lg mb-1">{vehicle.model}</p>
                    <p className="text-sm text-muted-foreground font-semibold">
                      {vehicle.capacity}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* E-E-A-T Business Details — Audit §4.1 */}
          <section className="mb-16 grid md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-primary" />
                  Business Information
                </h2>
                <div className="space-y-4 text-sm">
                  {[
                    { label: "Founded", value: "2020" },
                    { label: "Headquarters", value: "Jagdeo Path, Patna, Bihar – 800014" },
                    { label: "Phone", value: "+91-7654466209" },
                    { label: "Email", value: "support@cabatdoor.com" },
                    { label: "Service Area", value: "Bihar, Uttar Pradesh, West Bengal, Jharkhand" },
                    { label: "Languages", value: "Hindi, English" },
                    { label: "Payment", value: "Cash, UPI, WhatsApp Pay" },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex gap-3">
                      <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-foreground">{label}: </span>
                        <span className="text-muted-foreground">{value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Star className="w-6 h-6 text-primary" />
                  Why CabAtDoor?
                </h2>
                <div className="space-y-4 text-sm text-muted-foreground">
                  <p>CabAtDoor was started in 2020 by a team of locals who understood the need for reliable, transparent outstation cab services in Bihar and surrounding states.</p>
                  <p>Unlike aggregator apps, we operate our own verified driver network ensuring quality, punctuality, and honest pricing with no surge charges.</p>
                  <p>Our rates are fixed per-km with no hidden charges. Tolls and state taxes are billed transparently and paid separately.</p>
                  <div className="flex items-center gap-3 pt-2">
                    <a
                      href="tel:+917654466209"
                      className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity"
                    >
                      <Phone className="w-4 h-4" />
                      Call Us
                    </a>
                    <a
                      href={`https://wa.me/917654466209?text=${encodeURIComponent('Hi, I want to book a cab')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity"
                    >
                      📱 WhatsApp
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Company Story */}
          <Card className="bg-card">
            <CardContent className="p-8 md:p-12">
              <h2 className="text-3xl font-bold text-foreground mb-6">
                {t('about.story.title')}
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                <p>{t('about.story.p1')}</p>
                <p>{t('about.story.p2')}</p>
                <p>{t('about.story.p3')}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}