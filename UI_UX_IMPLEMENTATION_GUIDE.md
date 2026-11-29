# 🛠️ CabAtDoor UI/UX Implementation Guide
## Step-by-Step Code Implementation

---

## 📋 Table of Contents

1. [Design System Updates](#design-system-updates)
2. [Component Upgrades](#component-upgrades)
3. [Animation Library Setup](#animation-library-setup)
4. [Mobile Optimizations](#mobile-optimizations)
5. [Accessibility Enhancements](#accessibility-enhancements)
6. [Performance Optimizations](#performance-optimizations)

---

## 🎨 Design System Updates

### Step 1: Update `globals.css`

Add these enhancements to your existing `globals.css`:

```css
/* Add after existing @theme inline block */

@layer base {
  :root {
    /* Enhanced Spacing System */
    --spacing-xs: 0.25rem;
    --spacing-sm: 0.5rem;
    --spacing-md: 1rem;
    --spacing-lg: 1.5rem;
    --spacing-xl: 2rem;
    --spacing-2xl: 3rem;
    --spacing-3xl: 4rem;

    /* Enhanced Shadow System */
    --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
    --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
    --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
    --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1);
    --shadow-2xl: 0 25px 50px -12px rgb(0 0 0 / 0.25);
    --shadow-inner: inset 0 2px 4px 0 rgb(0 0 0 / 0.05);

    /* Enhanced Border Radius */
    --radius-xs: 0.25rem;
    --radius-sm: 0.375rem;
    --radius-md: 0.5rem;
    --radius-lg: 0.75rem;
    --radius-xl: 1rem;
    --radius-2xl: 1.5rem;
    --radius-full: 9999px;

    /* Transition Timings */
    --transition-fast: 150ms;
    --transition-base: 200ms;
    --transition-slow: 300ms;
    --transition-slower: 500ms;

    /* Z-Index Scale */
    --z-dropdown: 1000;
    --z-sticky: 1020;
    --z-fixed: 1030;
    --z-modal-backdrop: 1040;
    --z-modal: 1050;
    --z-popover: 1060;
    --z-tooltip: 1070;
  }
}

/* Enhanced Utility Classes */
@layer utilities {
  /* Glassmorphism */
  .glass {
    background: var(--glass-effect);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.18);
  }

  .glass-strong {
    background: rgba(255, 255, 255, 0.25);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.3);
  }

  /* Gradient Text */
  .text-gradient-primary {
    @apply bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent;
  }

  .text-gradient-hero {
    @apply bg-gradient-to-br from-primary via-accent to-secondary bg-clip-text text-transparent;
  }

  /* Enhanced Hover Effects */
  .hover-scale {
    @apply transition-transform duration-300 hover:scale-105;
  }

  .hover-lift {
    @apply transition-all duration-300 hover:-translate-y-2 hover:shadow-xl;
  }

  .hover-glow {
    @apply transition-all duration-300 hover:shadow-[0_0_20px_var(--primary)];
  }

  /* Button Effects */
  .btn-ripple {
    position: relative;
    overflow: hidden;
  }

  .btn-ripple::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.5);
    transform: translate(-50%, -50%);
    transition: width 0.6s, height 0.6s;
  }

  .btn-ripple:active::after {
    width: 300px;
    height: 300px;
  }

  /* Card Effects */
  .card-premium {
    @apply bg-card rounded-xl shadow-lg border border-border/50;
    @apply hover:shadow-2xl hover:border-primary/30;
    @apply transition-all duration-300;
  }

  .card-glass {
    @apply glass rounded-xl shadow-lg;
    @apply hover:shadow-2xl transition-all duration-300;
  }

  /* Skeleton Loading */
  .skeleton {
    @apply animate-pulse bg-muted rounded;
  }

  /* Focus Visible */
  .focus-ring {
    @apply focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2;
  }

  /* Smooth Scroll */
  .smooth-scroll {
    scroll-behavior: smooth;
  }

  /* Hide Scrollbar */
  .hide-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }

  .hide-scrollbar::-webkit-scrollbar {
    display: none;
  }
}

/* Enhanced Animations */
@layer utilities {
  @keyframes slide-in-bottom {
    from {
      transform: translateY(100%);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  @keyframes slide-in-top {
    from {
      transform: translateY(-100%);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  @keyframes scale-in {
    from {
      transform: scale(0.9);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
  }

  @keyframes bounce-in {
    0% {
      transform: scale(0.3);
      opacity: 0;
    }
    50% {
      transform: scale(1.05);
    }
    70% {
      transform: scale(0.9);
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }

  @keyframes shake {
    0%, 100% {
      transform: translateX(0);
    }
    10%, 30%, 50%, 70%, 90% {
      transform: translateX(-10px);
    }
    20%, 40%, 60%, 80% {
      transform: translateX(10px);
    }
  }

  @keyframes pulse-ring {
    0% {
      box-shadow: 0 0 0 0 var(--primary);
    }
    70% {
      box-shadow: 0 0 0 10px transparent;
    }
    100% {
      box-shadow: 0 0 0 0 transparent;
    }
  }

  .animate-slide-in-bottom {
    animation: slide-in-bottom 0.5s ease-out;
  }

  .animate-slide-in-top {
    animation: slide-in-top 0.5s ease-out;
  }

  .animate-scale-in {
    animation: scale-in 0.3s ease-out;
  }

  .animate-bounce-in {
    animation: bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  }

  .animate-shake {
    animation: shake 0.5s;
  }

  .animate-pulse-ring {
    animation: pulse-ring 2s cubic-bezier(0.455, 0.03, 0.515, 0.955) infinite;
  }
}

/* Responsive Typography */
@layer base {
  html {
    font-size: 16px;
  }

  @media (max-width: 640px) {
    html {
      font-size: 14px;
    }
  }

  h1 {
    @apply text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight;
  }

  h2 {
    @apply text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight;
  }

  h3 {
    @apply text-2xl md:text-3xl lg:text-4xl font-semibold;
  }

  h4 {
    @apply text-xl md:text-2xl lg:text-3xl font-semibold;
  }

  h5 {
    @apply text-lg md:text-xl lg:text-2xl font-medium;
  }

  h6 {
    @apply text-base md:text-lg lg:text-xl font-medium;
  }
}
```

---

## 🎬 Animation Library Setup

### Step 2: Install Framer Motion

```bash
pnpm add framer-motion
```

### Step 3: Create Animation Utilities

Create `lib/animations.ts`:

```typescript
import { Variants } from 'framer-motion';

// Fade In Variants
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.5 }
  }
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5 }
  }
};

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5 }
  }
};

// Scale Variants
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.3 }
  }
};

// Slide Variants
export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.5 }
  }
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.5 }
  }
};

// Stagger Children
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

// Button Hover
export const buttonHover = {
  scale: 1.05,
  transition: { duration: 0.2 }
};

export const buttonTap = {
  scale: 0.95
};

// Card Hover
export const cardHover = {
  y: -8,
  boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
  transition: { duration: 0.3 }
};

// Floating Animation
export const floating: Variants = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

// Pulse Animation
export const pulse: Variants = {
  animate: {
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};
```

---

## 🧩 Component Upgrades

### Step 4: Enhanced Navigation Component

Create `components/EnhancedNavigation.tsx`:

```typescript
"use client"

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const EnhancedNavigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/vehicles', label: 'Vehicles' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <motion.nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled 
          ? "bg-background/80 backdrop-blur-lg shadow-md" 
          : "bg-transparent"
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-2xl font-bold text-gradient-primary">
                CabAtDoor
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <motion.div
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-colors relative",
                    pathname === link.href
                      ? "text-primary"
                      : "text-foreground/80 hover:text-primary"
                  )}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {link.label}
                  {pathname === link.href && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                      layoutId="activeNav"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </motion.div>
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="btn-ripple">
                Book Now
              </Button>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-6 h-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="w-6 h-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className="md:hidden pb-4"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="space-y-2 pt-4">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "block px-4 py-2 rounded-lg text-base font-medium",
                        pathname === link.href
                          ? "text-primary bg-primary/10"
                          : "text-foreground/80 hover:text-primary hover:bg-accent"
                      )}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: navLinks.length * 0.1 }}
                >
                  <Button className="w-full mt-2">Book Now</Button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};
```

---

### Step 5: Enhanced Hero Component

Create `components/EnhancedHero.tsx`:

```typescript
"use client"

import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { fadeInUp, staggerContainer, floating } from '@/lib/animations';

export const EnhancedHero = () => {
  const scrollToSearch = () => {
    const searchSection = document.getElementById('search-section');
    searchSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20">
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            background: [
              'radial-gradient(circle at 0% 0%, var(--primary) 0%, transparent 50%)',
              'radial-gradient(circle at 100% 100%, var(--accent) 0%, transparent 50%)',
              'radial-gradient(circle at 0% 100%, var(--secondary) 0%, transparent 50%)',
              'radial-gradient(circle at 100% 0%, var(--primary) 0%, transparent 50%)',
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Content */}
      <motion.div
        className="container mx-auto px-4 relative z-10 text-center"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={fadeInUp} className="mb-6">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary">
            ⚡ Book Your Ride in 60 Seconds
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          variants={fadeInUp}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          <span className="text-gradient-hero">
            Your Journey,
          </span>
          <br />
          <span className="text-foreground">
            Our Priority
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeInUp}
          className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto"
        >
          Book affordable, reliable cab services across Bihar, UP, West Bengal & Jharkhand
        </motion.p>

        {/* Trust Indicators */}
        <motion.div
          variants={fadeInUp}
          className="flex flex-wrap items-center justify-center gap-6 mb-10"
        >
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
              <span className="text-green-500 text-xl">✓</span>
            </div>
            <span className="text-sm font-medium">Verified Drivers</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
              <span className="text-blue-500 text-xl">24/7</span>
            </div>
            <span className="text-sm font-medium">Always Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center">
              <span className="text-yellow-500 text-xl">₹</span>
            </div>
            <span className="text-sm font-medium">From ₹9/km</span>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeInUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              size="lg"
              className="btn-ripple text-lg px-8 py-6 animate-pulse-ring"
              onClick={scrollToSearch}
            >
              Book Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6"
            >
              View Pricing
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          variants={floating}
          animate="animate"
        >
          <button
            onClick={scrollToSearch}
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <span className="text-sm">Scroll to explore</span>
            <ChevronDown className="w-6 h-6" />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};
```

---

### Step 6: Enhanced Vehicle Card Component

Create `components/EnhancedCarCard.tsx`:

```typescript
"use client"

import { motion } from 'framer-motion';
import { Users, Briefcase, Star, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cardHover } from '@/lib/animations';

interface EnhancedCarCardProps {
  name: string;
  image: string;
  capacity: number;
  luggage: number;
  pricePerKm: number;
  totalPrice: number;
  isPopular?: boolean;
  onBook: () => void;
}

export const EnhancedCarCard = ({
  name,
  image,
  capacity,
  luggage,
  pricePerKm,
  totalPrice,
  isPopular = false,
  onBook
}: EnhancedCarCardProps) => {
  return (
    <motion.div
      whileHover="hover"
      initial="rest"
      animate="rest"
      className="relative"
    >
      {/* Popular Badge */}
      {isPopular && (
        <motion.div
          className="absolute -top-3 -right-3 z-10"
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: "spring" }}
        >
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
            <Star className="w-3 h-3 fill-current" />
            Most Popular
          </div>
        </motion.div>
      )}

      <Card className="card-premium overflow-hidden">
        <CardContent className="p-0">
          {/* Image Section */}
          <div className="relative h-48 bg-gradient-to-br from-muted to-muted/50 overflow-hidden">
            <motion.img
              src={image}
              alt={name}
              className="w-full h-full object-contain p-4"
              variants={{
                rest: { scale: 1 },
                hover: { scale: 1.1 }
              }}
              transition={{ duration: 0.3 }}
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          </div>

          {/* Content Section */}
          <div className="p-6 space-y-4">
            {/* Title */}
            <div>
              <h3 className="text-xl font-bold mb-1">{name}</h3>
              <p className="text-sm text-muted-foreground">
                Premium comfort for your journey
              </p>
            </div>

            {/* Features */}
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                <span>{capacity} Seats</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-primary" />
                <span>{luggage} Bags</span>
              </div>
            </div>

            {/* Pricing */}
            <div className="space-y-2 pt-4 border-t">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted-foreground">Per km</span>
                <motion.span
                  className="text-2xl font-bold text-primary"
                  variants={{
                    rest: { scale: 1 },
                    hover: { scale: 1.1 }
                  }}
                >
                  ₹{pricePerKm}
                </motion.span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium">Total Fare</span>
                <span className="text-xl font-bold">₹{totalPrice}</span>
              </div>
            </div>

            {/* CTA Button */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                className="w-full btn-ripple group"
                onClick={onBook}
              >
                Book Now
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
```

---

## 📱 Mobile Optimizations

### Step 7: Sticky Bottom CTA Component

Create `components/StickyBottomCTA.tsx`:

```typescript
"use client"

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface StickyBottomCTAProps {
  price: number;
  onBook: () => void;
  show?: boolean;
}

export const StickyBottomCTA = ({ price, onBook, show = true }: StickyBottomCTAProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show CTA when user scrolls down 200px
      setIsVisible(window.scrollY > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && isVisible && (
        <motion.div
          className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <div className="bg-background/95 backdrop-blur-lg border-t border-border p-4 shadow-2xl">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Total Fare</p>
                <p className="text-2xl font-bold text-primary">₹{price}</p>
              </div>
              <Button
                size="lg"
                className="btn-ripple flex-1 max-w-[200px]"
                onClick={onBook}
              >
                Book Now
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
```

---

### Step 8: Touch-Friendly Input Component

Create `components/TouchInput.tsx`:

```typescript
"use client"

import { forwardRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface TouchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: React.ReactNode;
}

export const TouchInput = forwardRef<HTMLInputElement, TouchInputProps>(
  ({ label, error, icon, className, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(false);

    return (
      <div className="relative">
        <motion.div
          className={cn(
            "relative rounded-lg border-2 transition-colors",
            isFocused ? "border-primary" : "border-border",
            error ? "border-destructive" : ""
          )}
          animate={{
            scale: isFocused ? 1.02 : 1
          }}
          transition={{ duration: 0.2 }}
        >
          {/* Icon */}
          {icon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
              {icon}
            </div>
          )}

          {/* Input */}
          <Input
            ref={ref}
            className={cn(
              "h-14 border-0 focus-visible:ring-0 focus-visible:ring-offset-0",
              icon ? "pl-12" : "pl-4",
              hasValue || isFocused ? "pt-6" : "",
              className
            )}
            onFocus={() => setIsFocused(true)}
            onBlur={(e) => {
              setIsFocused(false);
              setHasValue(!!e.target.value);
            }}
            {...props}
          />

          {/* Floating Label */}
          <motion.div
            className={cn(
              "absolute left-4 pointer-events-none transition-all",
              icon ? "left-12" : "left-4"
            )}
            animate={{
              top: hasValue || isFocused ? "8px" : "50%",
              fontSize: hasValue || isFocused ? "0.75rem" : "1rem",
              y: hasValue || isFocused ? 0 : "-50%"
            }}
            transition={{ duration: 0.2 }}
          >
            <span className={cn(
              "text-muted-foreground",
              isFocused && "text-primary"
            )}>
              {label}
            </span>
          </motion.div>
        </motion.div>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.p
              className="text-sm text-destructive mt-1 ml-1"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

TouchInput.displayName = 'TouchInput';
```

---

## ♿ Accessibility Enhancements

### Step 9: Skip to Content Link

Add to `app/layout.tsx`:

```typescript
<body>
  {/* Skip to Content Link */}
  <a
    href="#main-content"
    className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-lg"
  >
    Skip to main content
  </a>
  
  {/* Rest of your layout */}
  <AuthProvider>
    {/* ... */}
  </AuthProvider>
</body>
```

### Step 10: Accessible Button Component

Create `components/AccessibleButton.tsx`:

```typescript
"use client"

import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { Button, ButtonProps } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

interface AccessibleButtonProps extends ButtonProps {
  loading?: boolean;
  loadingText?: string;
}

export const AccessibleButton = forwardRef<HTMLButtonElement, AccessibleButtonProps>(
  ({ children, loading, loadingText = 'Loading...', disabled, ...props }, ref) => {
    return (
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button
          ref={ref}
          disabled={disabled || loading}
          aria-busy={loading}
          aria-live="polite"
          {...props}
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              <span className="sr-only">{loadingText}</span>
              <span aria-hidden="true">{loadingText}</span>
            </>
          ) : (
            children
          )}
        </Button>
      </motion.div>
    );
  }
);

AccessibleButton.displayName = 'AccessibleButton';
```

---

## 🚀 Performance Optimizations

### Step 11: Image Optimization Wrapper

Create `components/OptimizedImage.tsx`:

```typescript
import Image, { ImageProps } from 'next/image';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface OptimizedImageProps extends Omit<ImageProps, 'onLoad'> {
  fallback?: string;
}

export const OptimizedImage = ({ 
  src, 
  alt, 
  className,
  fallback = '/placeholder.png',
  ...props 
}: OptimizedImageProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  return (
    <div className="relative overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 bg-muted animate-pulse" />
      )}
      <Image
        src={error ? fallback : src}
        alt={alt}
        className={cn(
          "transition-opacity duration-300",
          isLoading ? "opacity-0" : "opacity-100",
          className
        )}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setError(true);
          setIsLoading(false);
        }}
        {...props}
      />
    </div>
  );
};
```

---

## 📊 Implementation Checklist

### Phase 1: Design System ✅
- [ ] Update globals.css with new utilities
- [ ] Add Framer Motion
- [ ] Create animation utilities
- [ ] Test dark mode compatibility

### Phase 2: Core Components
- [ ] Implement EnhancedNavigation
- [ ] Implement EnhancedHero
- [ ] Implement EnhancedCarCard
- [ ] Test responsive behavior

### Phase 3: Mobile Features
- [ ] Add StickyBottomCTA
- [ ] Implement TouchInput
- [ ] Test on real devices
- [ ] Optimize touch targets

### Phase 4: Accessibility
- [ ] Add skip links
- [ ] Implement AccessibleButton
- [ ] Test keyboard navigation
- [ ] Run axe DevTools audit

### Phase 5: Performance
- [ ] Optimize images
- [ ] Implement lazy loading
- [ ] Code splitting
- [ ] Run Lighthouse audit

---

## 🎯 Next Steps

1. **Install Dependencies**
   ```bash
   pnpm add framer-motion
   ```

2. **Update globals.css**
   - Copy enhanced utilities
   - Test in both light and dark modes

3. **Implement Components**
   - Start with EnhancedNavigation
   - Then EnhancedHero
   - Finally vehicle cards

4. **Test Thoroughly**
   - Desktop browsers
   - Mobile devices
   - Accessibility tools
   - Performance metrics

---

**Ready to implement?** Start with Phase 1 and work through each component systematically. Test each change before moving to the next!
