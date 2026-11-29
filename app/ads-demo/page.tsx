// ============================================
// FILE: app/ads-demo/page.tsx - Ad Components Demo Page
// ============================================

'use client';

import { Advertisement } from '@/components/Advertisement';
import AdBanner from '@/components/AdBanner';
import { AdDialog } from '@/components/AdDialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { populateSampleAds } from '@/lib/adManagement';
import { Sparkles, Target, Zap, Eye, MousePointer } from 'lucide-react';

export default function AdsDemoPage() {
  const handlePopulateAds = () => {
    populateSampleAds();
    alert('Sample ads populated! Refresh the page to see them.');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary/5 border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Sparkles className="w-8 h-8 text-primary animate-pulse" />
              <h1 className="text-4xl font-bold text-primary">Ad Components Demo</h1>
              <Target className="w-8 h-8 text-accent animate-bounce" />
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Showcase of enhanced advertisement components with eye-catching animations and improved user experience
            </p>
            <div className="mt-6">
              <Button onClick={handlePopulateAds} className="animate-pulse">
                <Zap className="w-4 h-4 mr-2" />
                Populate Sample Ads
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Features Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="text-center">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Enhanced Visibility</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Eye-catching animations and visual effects to grab user attention
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MousePointer className="w-6 h-6 text-accent" />
              </div>
              <CardTitle>Better Engagement</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Interactive hover effects and smooth animations increase click-through rates
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Performance Optimized</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Lazy loading, error handling, and smooth animations for better UX
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Banner Ad Demo */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Badge variant="secondary" className="text-sm">Banner Ads</Badge>
            <h2 className="text-2xl font-bold">Banner Advertisement</h2>
          </div>
          <Card className="p-6">
            <AdBanner position="banner" />
          </Card>
          <p className="text-sm text-muted-foreground mt-4">
            Large banner ads with shimmer effects, animated borders, and enhanced call-to-action buttons
          </p>
        </section>

        {/* Sidebar Ad Demo */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Badge variant="secondary" className="text-sm">Sidebar Ads</Badge>
            <h2 className="text-2xl font-bold">Sidebar Advertisements</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3">
              <Card className="p-6">
                <div className="space-y-4">
                  <Advertisement placement="sidebar" />
                </div>
              </Card>
            </div>
            <div className="lg:col-span-1">
              <Card className="p-4">
                <p className="text-sm text-muted-foreground">
                  Sidebar ads with floating animations, gradient borders, and smooth hover effects
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Top Banner Demo */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Badge variant="secondary" className="text-sm">Top Banner</Badge>
            <h2 className="text-2xl font-bold">Top Banner Advertisement</h2>
          </div>
          <Card className="p-4">
            <AdBanner position="top" />
          </Card>
          <p className="text-sm text-muted-foreground mt-4">
            Top banner with enhanced animations and premium positioning
          </p>
        </section>

        {/* Bottom Banner Demo */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Badge variant="secondary" className="text-sm">Bottom Banner</Badge>
            <h2 className="text-2xl font-bold">Bottom Banner Advertisement</h2>
          </div>
          <Card className="p-4">
            <AdBanner position="bottom" />
          </Card>
          <p className="text-sm text-muted-foreground mt-4">
            Bottom banner with persistent visibility and engaging animations
          </p>
        </section>

        {/* Animation Features */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Animation Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="text-center p-4">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Sparkles className="w-5 h-5 text-primary animate-spin" />
              </div>
              <h3 className="font-semibold mb-2">Sparkle Effects</h3>
              <p className="text-sm text-muted-foreground">Floating sparkle animations</p>
            </Card>

            <Card className="text-center p-4">
              <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Target className="w-5 h-5 text-accent animate-pulse" />
              </div>
              <h3 className="font-semibold mb-2">Pulse Effects</h3>
              <p className="text-sm text-muted-foreground">Gentle pulsing animations</p>
            </Card>

            <Card className="text-center p-4">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Zap className="w-5 h-5 text-primary animate-bounce" />
              </div>
              <h3 className="font-semibold mb-2">Bounce Effects</h3>
              <p className="text-sm text-muted-foreground">Playful bouncing elements</p>
            </Card>

            <Card className="text-center p-4">
              <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <div className="w-4 h-4 bg-accent rounded-full animate-ping"></div>
              </div>
              <h3 className="font-semibold mb-2">Ping Effects</h3>
              <p className="text-sm text-muted-foreground">Attention-grabbing pings</p>
            </Card>
          </div>
        </section>

        {/* Technical Features */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Technical Enhancements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Error Handling</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    Graceful fallbacks for failed image loads
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    Sample ad data for development
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    Loading states with animations
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    API error recovery
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Performance Features</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    Lazy loading for images
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    Optimized animations
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    Session-based ad dismissal
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    Efficient re-rendering
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Call-to-Action */}
        <section className="text-center py-12">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Ready to Boost Your Ad Performance?</h2>
              <p className="text-muted-foreground mb-6">
                These enhanced ad components are designed to maximize visibility and engagement,
                helping you achieve better conversion rates for your advertising campaigns.
              </p>
              <div className="flex gap-4 justify-center">
                <Button size="lg">
                  <Target className="w-4 h-4 mr-2" />
                  Start Advertising
                </Button>
                <Button variant="outline" size="lg">
                  <Eye className="w-4 h-4 mr-2" />
                  View Analytics
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>

      {/* Ad Dialog - will show after delay */}
      <AdDialog />
    </div>
  );
}