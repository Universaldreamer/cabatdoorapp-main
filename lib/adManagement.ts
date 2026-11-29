// ============================================
// FILE: lib/adManagement.ts - Ad Management Utilities
// ============================================

export interface AdData {
  _id: string;
  title: string;
  description?: string;
  image: string;
  link?: string;
  position: string;
  isActive: boolean;
  priority?: number;
  startDate?: string;
  endDate?: string;
}

// Sample ad data for development and testing
export const SAMPLE_ADS: AdData[] = [
  // Sidebar ads
  {
    _id: 'sample-sidebar-1',
    title: '🚗 Premium Sedan Service',
    description: 'Book verified drivers with AC sedans for your comfort',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop',
    link: '/booking',
    position: 'sidebar',
    isActive: true,
    priority: 1
  },
  {
    _id: 'sample-sidebar-2',
    title: '🎯 24/7 Customer Support',
    description: 'Round the clock assistance for all your travel needs',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    link: '/contact',
    position: 'sidebar',
    isActive: true,
    priority: 2
  },

  // Banner ads
  {
    _id: 'sample-banner-1',
    title: '🎉 Special Launch Offer: 20% Off First Ride!',
    description: 'Book your cab now and save big on your first journey across Bihar, UP & Jharkhand',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=300&fit=crop',
    link: '/booking',
    position: 'banner',
    isActive: true,
    priority: 1
  },
  {
    _id: 'sample-banner-2',
    title: '🏆 Trusted by 10,000+ Customers',
    description: 'Join thousands of satisfied customers who choose CabAtDoor for reliable taxi service',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&h=300&fit=crop',
    link: '/about',
    position: 'banner',
    isActive: true,
    priority: 2
  },

  // Top banner
  {
    _id: 'sample-top-1',
    title: '📍 Service Available in 137+ Cities',
    description: 'Comprehensive coverage across Bihar, Uttar Pradesh, and Jharkhand',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=200&fit=crop',
    link: '/vehicles',
    position: 'top',
    isActive: true,
    priority: 1
  },

  // Bottom banner
  {
    _id: 'sample-bottom-1',
    title: '💳 Easy Payment Options',
    description: 'Pay cash, online, UPI, or card - choose what suits you best',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=250&fit=crop',
    link: '/booking',
    position: 'bottom',
    isActive: true,
    priority: 1
  },

  // Popup ads
  {
    _id: 'sample-popup-1',
    title: '🎊 Diwali Special: 25% Off!',
    description: 'Celebrate this festive season with amazing discounts on all cab bookings. Limited time offer!',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
    link: '/booking',
    position: 'popup',
    isActive: true,
    priority: 1,
    startDate: '2024-12-01',
    endDate: '2024-12-31'
  },
  {
    _id: 'sample-popup-2',
    title: '🚀 New Year Celebration Offer!',
    description: 'Start 2025 with amazing savings! Get 30% off on your first booking this New Year.',
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop',
    link: '/booking',
    position: 'popup',
    isActive: false, // Disabled for now
    priority: 2,
    startDate: '2024-12-28',
    endDate: '2025-01-05'
  }
];

// Ad management utilities
export class AdManager {
  private static instance: AdManager;
  private ads: AdData[] = [];

  private constructor() {
    this.loadAds();
  }

  static getInstance(): AdManager {
    if (!AdManager.instance) {
      AdManager.instance = new AdManager();
    }
    return AdManager.instance;
  }

  private loadAds(): void {
    // In production, this would fetch from API
    // For development, use sample data
    if (typeof window !== 'undefined') {
      const storedAds = localStorage.getItem('cabatdoor_ads');
      if (storedAds) {
        this.ads = JSON.parse(storedAds);
      } else {
        this.ads = SAMPLE_ADS;
        this.saveAds();
      }
    }
  }

  private saveAds(): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('cabatdoor_ads', JSON.stringify(this.ads));
    }
  }

  // Get ads by position
  getAdsByPosition(position: string): AdData[] {
    return this.ads
      .filter(ad => ad.position === position && ad.isActive)
      .sort((a, b) => (b.priority || 0) - (a.priority || 0));
  }

  // Get single ad by position (for popups, etc.)
  getAdByPosition(position: string): AdData | null {
    const ads = this.getAdsByPosition(position);
    return ads.length > 0 ? ads[0] : null;
  }

  // Add or update ad
  saveAd(ad: AdData): void {
    const existingIndex = this.ads.findIndex(a => a._id === ad._id);
    if (existingIndex >= 0) {
      this.ads[existingIndex] = ad;
    } else {
      this.ads.push(ad);
    }
    this.saveAds();
  }

  // Delete ad
  deleteAd(adId: string): void {
    this.ads = this.ads.filter(ad => ad._id !== adId);
    this.saveAds();
  }

  // Toggle ad active status
  toggleAd(adId: string): void {
    const ad = this.ads.find(a => a._id === adId);
    if (ad) {
      ad.isActive = !ad.isActive;
      this.saveAds();
    }
  }

  // Get all ads
  getAllAds(): AdData[] {
    return [...this.ads];
  }

  // Reset to sample data
  resetToSample(): void {
    this.ads = [...SAMPLE_ADS];
    this.saveAds();
  }

  // Validate ad data
  validateAd(ad: Partial<AdData>): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!ad.title || ad.title.trim().length < 3) {
      errors.push('Title must be at least 3 characters long');
    }

    if (!ad.position) {
      errors.push('Position is required');
    }

    if (ad.image && !ad.image.match(/^https?:\/\/.+/)) {
      errors.push('Image must be a valid URL');
    }

    if (ad.link && !ad.link.match(/^https?:\/\/.+/)) {
      errors.push('Link must be a valid URL');
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }
}

// Export singleton instance
export const adManager = AdManager.getInstance();

// Helper functions for components
export function getSampleAd(position: string): AdData | null {
  return SAMPLE_ADS.find(ad => ad.position === position && ad.isActive) || null;
}

export function getSampleAds(position: string): AdData[] {
  return SAMPLE_ADS.filter(ad => ad.position === position && ad.isActive);
}

// Performance tracking for ads (without external analytics)
export function trackAdImpression(adId: string, position: string): void {
  if (typeof window !== 'undefined') {
    console.log(`Ad impression: ${adId} at ${position}`);

    // Store in localStorage for development/analytics
    try {
      const impressions = JSON.parse(localStorage.getItem('ad_impressions') || '{}');
      impressions[adId] = (impressions[adId] || 0) + 1;
      localStorage.setItem('ad_impressions', JSON.stringify(impressions));
    } catch (e) {
      console.warn('Could not track ad impression:', e);
    }
  }
}

export function trackAdClick(adId: string, position: string, link?: string): void {
  if (typeof window !== 'undefined') {
    console.log(`Ad click: ${adId} at ${position}`, link ? `-> ${link}` : '');

    // Store in localStorage for development/analytics
    try {
      const clicks = JSON.parse(localStorage.getItem('ad_clicks') || '{}');
      clicks[adId] = (clicks[adId] || 0) + 1;
      localStorage.setItem('ad_clicks', JSON.stringify(clicks));
    } catch (e) {
      console.warn('Could not track ad click:', e);
    }
  }
}

// Development helper to populate sample ads
export function populateSampleAds(): void {
  if (typeof window !== 'undefined') {
    SAMPLE_ADS.forEach(ad => {
      adManager.saveAd(ad);
    });
    console.log('Sample ads populated successfully');
  }
}
