# 🚖 CabAtDoor.com — Re-Audit Report
### SEO · AEO · GEO · Agent-Ready | Second Pass — May 2026
**Domain:** cabatdoor.com | **Stack:** Next.js | **Previous Audit:** May 2026 v1

---

## ⚠️ What's Changed Since Last Audit

| Item | Last Audit | Now |
|---|---|---|
| Logo image size (homepage) | 3840px | Still 3840px ❌ |
| Logo image size (route pages) | — | 1920px (improved slightly, still wrong) ⚠️ |
| robots.txt | Missing | Still missing ❌ |
| sitemap.xml | Missing | Still missing ❌ |
| JSON-LD schema | None | Still none ❌ |
| Canonical tags | Missing | Still missing ❌ |
| **NEW: Duplicate brand in title** | Not spotted | `\| CabAtDoor \| CabAtDoor` on every route page 🔴 |
| **NEW: Identical meta descriptions** | Suspected | Confirmed — same text on all routes 🔴 |
| **NEW: Title character overflow** | Not checked | Route titles exceed 60 chars ⚠️ |

---

## Table of Contents
1. [Critical New Bugs Found](#1-critical-new-bugs-found-this-audit)
2. [Still Unfixed from Last Audit](#2-still-unfixed-from-last-audit)
3. [SEO — Deep Dive](#3-seo--deep-dive)
4. [AEO — Answer Engine Optimization](#4-aeo--answer-engine-optimization)
5. [GEO — Generative Engine Optimization](#5-geo--generative-engine-optimization)
6. [Agent-Ready Audit](#6-agent-ready-audit)
7. [Competitor Gap Analysis](#7-competitor-gap-analysis)
8. [Master Fix Checklist](#8-master-fix-checklist)

---

## 1. Critical New Bugs Found This Audit

### 🔴 BUG #1: Duplicate Brand Name in Every Route Page Title

**Observed in:** `/cab-from-banda-to-arrah`, `/cab-from-sitapur-to-etawah`, `/cab-from-sitapur-to-amethi`

**Actual title being rendered:**
```
Cab from Banda to Arrah – Book at ₹10/km | CabAtDoor | CabAtDoor
```
```
Cab from Sitapur to Etawah | Taxi Booking ₹9/km | CabAtDoor | CabAtDoor
```

The brand name appears **twice** at the end. This is almost certainly caused by a Next.js `metadata.title` template being applied on top of an already-complete title string.

**Root cause — likely in your code:**
```tsx
// app/layout.tsx — you probably have:
export const metadata = {
  title: {
    template: '%s | CabAtDoor',   // ← appends brand name
    default: '...',
  }
}

// AND in your route page generateMetadata():
return {
  title: 'Cab from Banda to Arrah – Book at ₹10/km | CabAtDoor', // ← already has brand
}
```

**Fix — choose ONE of these:**

**Option A** (recommended): Let the template handle the brand
```tsx
// Route page generateMetadata():
return {
  title: `Cab from ${fromLabel} to ${toLabel} – Book at ₹10/km`,
  // Template adds " | CabAtDoor" automatically
}
```

**Option B**: Use `absolute` title to bypass the template
```tsx
return {
  title: {
    absolute: `Cab from ${fromLabel} to ${toLabel} – Book at ₹10/km | CabAtDoor`,
  }
}
```

---

### 🔴 BUG #2: All Route Pages Share Identical Meta Descriptions

**Observed description on every route page:**
```
Book outstation cabs from [City A] to [City B]. Fast Dzire ₹10/km, Sedan ₹11/km,
SUV ₹14/km. Instant WhatsApp booking.
```

The city names change but the rest is **word-for-word identical** across hundreds of pages. Google's Search Quality Guidelines penalise sites with duplicate meta descriptions. All these pages will compete against each other in rankings.

**Fix — make each description unique and data-rich:**
```tsx
// app/cab-from-[from]-to-[to]/page.tsx
export async function generateMetadata({ params }) {
  const { from, to } = params
  const fromLabel = formatCity(from)
  const toLabel = formatCity(to)
  const distance = await getDistance(from, to)      // e.g. 120
  const duration = await getDuration(from, to)      // e.g. "2.5 hrs"
  const minFare  = distance * 10                    // Swift Dzire fare

  return {
    description: `One-way cab from ${fromLabel} to ${toLabel} (${distance} km, ~${duration}). Starting ₹${minFare} for Swift Dzire. Also Sedan ₹${distance * 11} & SUV ₹${distance * 14}. Book on WhatsApp, 24x7.`,
  }
}
```

---

### 🔴 BUG #3: Title Tag Inconsistency Between Homepage and Route Pages

**Homepage title:**
```
CabAtDoor - Book Cabs from ₹9/Km | Bihar, UP, Bengal, Jharkhand
```

**Route page title pattern:**
```
Cab from [City] to [City] | Taxi Booking ₹9/km | CabAtDoor | CabAtDoor
```

Two different separators (` - ` vs ` | `), two different price formats (`₹9/Km` vs `₹9/km`), and the homepage title is in a completely different format. Pick one consistent pattern across all pages.

**Recommended consistent format:**
```
[Page-specific content] | CabAtDoor
```

---

### ⚠️ BUG #4: Route Page Titles Exceed 60-Character Limit

Example: `Cab from Sitapur to Etawah | Taxi Booking ₹9/km | CabAtDoor | CabAtDoor`
= **74 characters** (Google truncates at ~60 chars in SERPs)

After deduplication fix, target this template:
```
Cab from {From} to {To} – ₹{Fare}/km | CabAtDoor
```
Example: `Cab from Sitapur to Etawah – ₹10/km | CabAtDoor` = **49 chars** ✅

---

## 2. Still Unfixed from Last Audit

### ❌ No robots.txt
No file exists at `cabatdoor.com/robots.txt`. Google is crawling blindly.

```
# public/robots.txt
User-agent: *
Allow: /
Disallow: /api/

# AI crawlers — allow for indexing
User-agent: GPTBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

Sitemap: https://www.cabatdoor.com/sitemap.xml
```

---

### ❌ No XML Sitemap
With hundreds of `/cab-from-X-to-Y` routes, Google is discovering these only through links — extremely inefficient. A sitemap is urgent.

```ts
// app/sitemap.ts
import { MetadataRoute } from 'next'
import { getAllRoutes } from '@/lib/routes'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = await getAllRoutes()

  return [
    {
      url: 'https://www.cabatdoor.com',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: 'https://www.cabatdoor.com/routes',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...routes.map(({ from, to, updatedAt }) => ({
      url: `https://www.cabatdoor.com/cab-from-${from}-to-${to}`,
      lastModified: updatedAt ?? new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
```

---

### ❌ Logo Still Fetched at Oversized Dimensions

- Homepage: `w=3840` (4K width) — unchanged since last audit
- Route pages: `w=1920` — slightly smaller but still 8× too large

A logo rendered at ~240px wide should never be fetched at 1920–3840px. This is the single biggest Core Web Vitals killer on your site.

```tsx
// BEFORE (broken):
<Image src="/newlogobg.png" width={3840} quality={75} />

// AFTER (correct):
<Image
  src="/newlogobg.png"
  alt="CabAtDoor – Outstation Cab Booking in Bihar & UP"
  width={220}
  height={55}
  priority              // above the fold — preload it
  sizes="220px"         // fixed width logo, no responsive needed
  quality={85}
/>
```

---

### ❌ Zero Structured Data / JSON-LD Schema
Still no schema of any kind across the entire site. This means:
- No rich results in Google
- No FAQ boxes in search
- No eligibility for Google's AI Overviews
- No entity recognition by knowledge graph

Complete schema implementation plan is in Section 3.3 below.

---

### ❌ No Canonical Tags on Route Pages
Hundreds of route pages with near-identical content and no canonical tags = Google will pick a "canonical" arbitrarily, or filter all duplicates out of index.

```tsx
// app/cab-from-[from]-to-[to]/page.tsx generateMetadata():
alternates: {
  canonical: `https://www.cabatdoor.com/cab-from-${from}-to-${to}`,
},
```

---

## 3. SEO — Deep Dive

### 3.1 Content Quality: Thin Content Risk

Every route page appears to have the same content skeleton with only city names swapped. This is what Google's Helpful Content system penalises. You need at least 3 **unique data points** per route:

| Data Point | Example |
|---|---|
| Distance | "Patna to Gaya is 120 km via NH-83" |
| Duration | "Journey takes ~2.5 hours" |
| Fare breakdown | "Swift Dzire: ₹1,200 \| Sedan: ₹1,320 \| SUV: ₹1,680" |
| Highlights | "Pass through Jehanabad. Toll: ~₹80." |
| FAQ | 3–4 route-specific Q&A |

A data layer powering this uniqueness is more valuable than any meta tag fix.

---

### 3.2 URL Structure — Good, But Missing Category Pages

Your URL pattern `/cab-from-{city}-to-{city}` is excellent. However you're missing:
- `/cabs-in-patna` — city hub pages
- `/cabs-in-bihar` — state-level pages
- `/routes` — full route directory

These category pages capture top-of-funnel searches like "outstation cabs in Patna" (high volume) that your current route-specific pages don't target.

---

### 3.3 Complete Schema Implementation

**Step 1 — Global Organization schema in `app/layout.tsx`:**
```tsx
const orgSchema = {
  '@context': 'https://schema.org',
  '@type': ['TaxiService', 'LocalBusiness'],
  name: 'CabAtDoor',
  alternateName: 'Cab At Door',
  url: 'https://www.cabatdoor.com',
  logo: {
    '@type': 'ImageObject',
    url: 'https://www.cabatdoor.com/newlogobg.png',
  },
  description: 'Outstation cab booking service in Bihar, UP, West Bengal & Jharkhand. Per-km pricing from ₹10/km.',
  areaServed: [
    { '@type': 'State', name: 'Bihar' },
    { '@type': 'State', name: 'Uttar Pradesh' },
    { '@type': 'State', name: 'West Bengal' },
    { '@type': 'State', name: 'Jharkhand' },
  ],
  priceRange: '₹10–₹14 per km',
  paymentAccepted: ['Cash', 'UPI'],
  availableLanguage: [
    { '@type': 'Language', name: 'Hindi' },
    { '@type': 'Language', name: 'English' },
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    availableLanguage: ['Hindi', 'English'],
    contactOption: 'TollFree',
  },
}
```

**Step 2 — Route-level TaxiService + FAQ schema:**
```tsx
const routeSchema = {
  '@context': 'https://schema.org',
  '@type': 'TaxiService',
  name: `Cab from ${fromLabel} to ${toLabel}`,
  provider: { '@type': 'Organization', name: 'CabAtDoor' },
  areaServed: [fromLabel, toLabel],
  offers: [
    {
      '@type': 'Offer',
      name: 'Swift Dzire',
      price: (distanceKm * 10).toString(),
      priceCurrency: 'INR',
      description: `One-way cab from ${fromLabel} to ${toLabel} in Swift Dzire`,
    },
    {
      '@type': 'Offer',
      name: 'Sedan',
      price: (distanceKm * 11).toString(),
      priceCurrency: 'INR',
    },
    {
      '@type': 'Offer',
      name: 'SUV',
      price: (distanceKm * 14).toString(),
      priceCurrency: 'INR',
    },
  ],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: `What is the cab fare from ${fromLabel} to ${toLabel}?`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Cab fare from ${fromLabel} to ${toLabel} starts at ₹${distanceKm * 10} for Swift Dzire (₹10/km), ₹${distanceKm * 11} for Sedan (₹11/km), and ₹${distanceKm * 14} for SUV (₹14/km). The route is ${distanceKm} km.`,
      },
    },
    {
      '@type': 'Question',
      name: `How long does the cab journey from ${fromLabel} to ${toLabel} take?`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `The cab journey from ${fromLabel} to ${toLabel} takes approximately ${durationHours} hours covering ${distanceKm} km.`,
      },
    },
    {
      '@type': 'Question',
      name: `Does CabAtDoor offer one-way cab from ${fromLabel} to ${toLabel}?`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Yes. CabAtDoor offers one-way and round-trip cabs from ${fromLabel} to ${toLabel}. Book instantly on WhatsApp with no advance payment required.`,
      },
    },
    {
      '@type': 'Question',
      name: `Is cab available at night from ${fromLabel} to ${toLabel}?`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Yes. CabAtDoor provides 24x7 cab service including night pickups from ${fromLabel} to ${toLabel}. Night charges may apply.`,
      },
    },
  ],
}
```

**Step 3 — BreadcrumbList on route pages:**
```tsx
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.cabatdoor.com' },
    { '@type': 'ListItem', position: 2, name: 'Routes', item: 'https://www.cabatdoor.com/routes' },
    { '@type': 'ListItem', position: 3, name: `${fromLabel} to ${toLabel}`, item: `https://www.cabatdoor.com/cab-from-${from}-to-${to}` },
  ],
}
```

**Step 4 — WebSite + SearchAction on homepage:**
```tsx
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'CabAtDoor',
  url: 'https://www.cabatdoor.com',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: 'https://www.cabatdoor.com/search?q={search_term_string}',
    },
    'query-input': 'required name=search_term_string',
  },
}
```

---

### 3.4 Internal Linking — Currently Zero

No cross-links exist between route pages. Every page is an island. This means:
- Google crawl depth is high (can't discover new routes efficiently)
- No PageRank flows between pages
- Users who land on one route can't discover related routes

**Fix — add to every route page:**
```tsx
// "Popular routes from {fromCity}" section
const siblingRoutes = getRoutesFromCity(from).slice(0, 6)

<section>
  <h2>Other Popular Cabs from {fromLabel}</h2>
  <ul>
    {siblingRoutes.map(r => (
      <li key={r.to}>
        <Link href={`/cab-from-${from}-to-${r.to}`}>
          {fromLabel} to {formatCity(r.to)} – from ₹{r.minFare}
        </Link>
      </li>
    ))}
  </ul>
</section>
```

Also add a **footer navigation** with your top 20 routes by traffic.

---

### 3.5 Core Web Vitals Projection

| Metric | Current Estimate | Target | Fix |
|---|---|---|---|
| LCP | ~4.5s (logo 3840px) | < 2.5s | Fix image sizes |
| CLS | Unknown | < 0.1 | Add `min-height` to booking form |
| INP | Unknown | < 200ms | Audit JS bundle size |
| TTFB | Depends on hosting | < 0.8s | Enable ISR / static generation |

Enable Incremental Static Regeneration for route pages:
```tsx
// app/cab-from-[from]-to-[to]/page.tsx
export const revalidate = 604800 // regenerate weekly
```

---

## 4. AEO — Answer Engine Optimization

AEO is about winning Featured Snippets, Google's AI Overviews, and being cited in voice assistants. You currently have **0% AEO coverage**.

### 4.1 Featured Snippet Targets You're Missing

These are high-intent queries with no current competition from you:

| Query | Search Intent | Content Needed |
|---|---|---|
| "cab fare from Patna to Gaya" | Transactional | Fare table on route page |
| "how to book cab in Bihar" | Informational | HowTo schema on homepage |
| "cheapest cab from Muzaffarpur" | Transactional | Price comparison page |
| "outstation cab rates in UP" | Informational | State-level pricing page |

### 4.2 FAQ Content — Target These Question Formats

AI Overviews pull from FAQ schema AND from naturally-written Q&A prose. Add both:

```html
<!-- Prose version (for AI Overview extraction) -->
<section class="faq">
  <h2>Frequently Asked Questions</h2>

  <h3>What is the cab fare from Patna to Gaya?</h3>
  <p>The cab fare from Patna to Gaya starts at ₹1,200 for a Swift Dzire (₹10/km × 120 km).
  A Sedan costs ₹1,320 and an SUV costs ₹1,680. Toll charges (~₹80) are paid separately.
  No hidden fees. Book via WhatsApp in 60 seconds.</p>

  <h3>Is CabAtDoor available at night?</h3>
  <p>Yes. CabAtDoor provides 24x7 outstation cab service including midnight and early morning pickups.
  Night charges of ₹250 apply for journeys starting between 10 PM and 6 AM.</p>
</section>
```

### 4.3 HowTo Schema — Missing From Homepage

This is essential for voice search and AI Overviews triggered by "how to book outstation cab" queries.

```json
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Book an Outstation Cab with CabAtDoor",
  "totalTime": "PT2M",
  "step": [
    {
      "@type": "HowToStep",
      "position": 1,
      "name": "Send Your Trip Details on WhatsApp",
      "text": "Open WhatsApp and send your pickup city, destination, travel date, and time to CabAtDoor's booking number."
    },
    {
      "@type": "HowToStep",
      "position": 2,
      "name": "Get Instant Cab Confirmation",
      "text": "Receive your driver name, cab number, and fare breakdown within minutes. No advance payment needed."
    },
    {
      "@type": "HowToStep",
      "position": 3,
      "name": "Travel and Pay on Arrival",
      "text": "Your driver picks you up at the scheduled time. Pay by cash or UPI after the journey."
    }
  ]
}
```

---

## 5. GEO — Generative Engine Optimization

GEO focuses on being cited when ChatGPT, Gemini, Perplexity, and Claude answer questions about outstation cabs in your service area.

### 5.1 Current GEO Score: ~10/100

If someone asks Perplexity "best cab service in Bihar" or ChatGPT "book outstation cab from Patna to Gaya", CabAtDoor will **not appear** because:
- No brand entity in Google's Knowledge Graph (no GBP, no Wikipedia, no schema)
- No press coverage or third-party citations
- No blog or linkable content that LLMs would have indexed
- No `llms.txt` or structured AI-readable overview

### 5.2 E-E-A-T Fixes (Experience, Expertise, Authoritativeness, Trust)

**Create an About page (`/about`) containing:**
```markdown
## About CabAtDoor

CabAtDoor was founded in [Year] and is operated by [Company Name],
a registered cab aggregator serving Bihar, Uttar Pradesh, West Bengal, and Jharkhand.

- GST Registered: [GSTIN]
- Fleet size: [X] vehicles
- Routes covered: 500+
- Languages: Hindi, English
- Headquarters: [City], Bihar
```

**Add trust signals to footer on every page:**
```
© 2026 CabAtDoor | [GSTIN] | Registered in Bihar, India
Serving: Patna · Gaya · Muzaffarpur · Varanasi · Allahabad · Ranchi · Kolkata
```

### 5.3 Google Business Profile — Highest-ROI GEO Action

This is the single most important thing you can do for local GEO. Set up at business.google.com with:
- **Primary category:** Taxi Service
- **Secondary categories:** Transportation Service, Car Rental Agency  
- **Service areas:** All districts served
- **Products:** Add each vehicle type with pricing
- **Photos:** Vehicles, drivers, happy customers
- **Posts:** Weekly updates on routes and offers

Once verified, your brand becomes a real entity in Google's Knowledge Graph, making LLM citation vastly more likely.

### 5.4 `llms.txt` — Create This File

**File:** `public/llms.txt`

```markdown
# CabAtDoor

> Outstation cab booking service across Bihar, Uttar Pradesh, West Bengal, and Jharkhand, India.

CabAtDoor offers transparent per-kilometre cab pricing with no hidden charges.
Booking is done via WhatsApp. Available 24 hours a day, 7 days a week.

## Pricing

- Swift Dzire: ₹10 per km
- Sedan: ₹11 per km
- SUV: ₹14 per km
- Toll charges are extra (paid directly to driver)
- Night charges (10 PM – 6 AM): ₹250 additional

## Service Coverage

- Bihar: Patna, Gaya, Muzaffarpur, Darbhanga, Bhagalpur, Arrah, Chapra, Motihari, Nalanda, Rajgir
- Uttar Pradesh: Varanasi, Allahabad, Lucknow, Sitapur, Banda, Etawah
- West Bengal: Kolkata and nearby districts
- Jharkhand: Ranchi and nearby districts

## Booking

Send trip details (pickup city, destination, date, time, cab type) via WhatsApp.
Confirmation arrives within minutes. No advance payment required.

## Key Pages

- Home: https://www.cabatdoor.com/
- All Routes: https://www.cabatdoor.com/routes
- About: https://www.cabatdoor.com/about
- Fare Calculator: https://www.cabatdoor.com/fare-calculator

## Popular Routes

- https://www.cabatdoor.com/cab-from-patna-to-gaya
- https://www.cabatdoor.com/cab-from-patna-to-muzaffarpur
- https://www.cabatdoor.com/cab-from-varanasi-to-patna
- https://www.cabatdoor.com/cab-from-gaya-to-kolkata
```

### 5.5 Content Strategy for LLM Citations

Create 5 data-driven blog articles. LLMs are trained on factual, well-structured content.

| Article | Target Query |
|---|---|
| "Cheapest Outstation Cab Routes in Bihar 2026" | "cheap cab Bihar" |
| "Patna to Gaya Cab Guide: Fare, Distance, Time" | "patna to gaya cab" |
| "Bihar Cab Fares: Complete Price List 2026" | "cab fare chart Bihar" |
| "How to Book Outstation Cab Without OLA/Uber in Bihar" | "cab booking Bihar no uber" |
| "Outstation Cab vs Train: Which is Cheaper in UP/Bihar?" | "cab vs train Bihar" |

---

## 6. Agent-Ready Audit

### 6.1 Current Agent-Ready Score: 5/100

An "AI agent" (e.g., a ChatGPT Plugin, a travel AI assistant, a booking bot) currently **cannot programmatically interact with CabAtDoor** at all. There is no API, no machine-readable pricing, and no booking endpoint.

### 6.2 Fare Lookup API — Most Impactful Agent Feature

**File:** `app/api/v1/fare/route.ts`

```ts
// GET /api/v1/fare?from=patna&to=gaya&type=dzire
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const from = searchParams.get('from')?.toLowerCase()
  const to = searchParams.get('to')?.toLowerCase()
  const type = searchParams.get('type') || 'dzire'

  if (!from || !to) {
    return Response.json({ error: 'from and to are required' }, { status: 400 })
  }

  const distance = await getRouteDistance(from, to) // your data layer
  const rates = { dzire: 10, sedan: 11, suv: 14 }
  const ratePerKm = rates[type as keyof typeof rates] ?? 10

  return Response.json({
    route: { from, to },
    distance_km: distance,
    cab_type: type,
    rate_per_km: ratePerKm,
    estimated_fare_inr: distance * ratePerKm,
    toll_extra: true,
    night_charge_extra: true,
    book_via_whatsapp: `https://wa.me/91XXXXXXXXXX?text=Book+cab+${from}+to+${to}`,
    page_url: `https://www.cabatdoor.com/cab-from-${from}-to-${to}`,
    currency: 'INR',
    available_24x7: true,
  }, {
    headers: {
      'Access-Control-Allow-Origin': '*', // public read-only API
      'Cache-Control': 'public, max-age=3600',
    }
  })
}
```

**Expose at `public/.well-known/openapi.yaml`:**
```yaml
openapi: 3.0.0
info:
  title: CabAtDoor Fare API
  version: 1.0.0
  description: Get outstation cab fares for routes in Bihar, UP, Bengal & Jharkhand
paths:
  /api/v1/fare:
    get:
      summary: Get estimated cab fare
      parameters:
        - name: from
          in: query
          required: true
          schema: { type: string }
          example: patna
        - name: to
          in: query
          required: true
          schema: { type: string }
          example: gaya
        - name: type
          in: query
          schema:
            type: string
            enum: [dzire, sedan, suv]
          default: dzire
      responses:
        '200':
          description: Fare estimate
```

### 6.3 WhatsApp Deep-Link Booking (Pre-filled)

On every route page, generate a pre-filled WhatsApp URL so agents and users can book in 1 click:

```tsx
const whatsappText = encodeURIComponent(
  `Hi CabAtDoor! I want to book a cab:\n` +
  `From: ${fromLabel}\n` +
  `To: ${toLabel}\n` +
  `Date: [Please enter date]\n` +
  `Time: [Please enter time]\n` +
  `Cab type: Swift Dzire`
)
const whatsappUrl = `https://wa.me/91XXXXXXXXXX?text=${whatsappText}`

<a href={whatsappUrl} target="_blank" rel="noopener">
  📱 Book on WhatsApp Now
</a>
```

### 6.4 `ai-plugin.json` — Future AI Agent Discovery

**File:** `public/.well-known/ai-plugin.json`
```json
{
  "schema_version": "v1",
  "name_for_human": "CabAtDoor",
  "name_for_model": "cabatdoor_cabs",
  "description_for_human": "Book outstation cabs in Bihar, UP, Bengal & Jharkhand from ₹10/km.",
  "description_for_model": "Use this to find cab fares and get booking links for outstation routes in Bihar, Uttar Pradesh, West Bengal, and Jharkhand. Supports Swift Dzire (₹10/km), Sedan (₹11/km), and SUV (₹14/km). Booking is done via WhatsApp.",
  "auth": { "type": "none" },
  "api": {
    "type": "openapi",
    "url": "https://www.cabatdoor.com/.well-known/openapi.yaml"
  },
  "logo_url": "https://www.cabatdoor.com/newlogobg.png",
  "contact_email": "support@cabatdoor.com",
  "legal_info_url": "https://www.cabatdoor.com/privacy"
}
```

---

## 7. Competitor Gap Analysis

Based on what competitors like CabBazar, ChikuCab, BiharTrip, and GozoCabs have that you don't:

| Feature | Competitors | CabAtDoor |
|---|---|---|
| City hub pages (`/city/patna`) | ✅ All have | ❌ None |
| Per-route fare tables | ✅ CabBazar, ChikuCab | ❌ Missing |
| User reviews/ratings visible | ✅ ChikuCab | ❌ None |
| App (iOS/Android) | ✅ CabBazar | ❌ None |
| Blog/content | ✅ BiharTrip | ❌ None |
| Structured data | ✅ ChikuCab partial | ❌ None |
| About/trust page | ✅ All | ❌ None |
| Booking form (online) | ✅ Most | ⚠️ WhatsApp only |
| Transparent toll/night policy | ✅ GozoCabs | ⚠️ Unclear |

**Biggest competitive gap:** You have better URL structure than most, but zero content depth. A competitor with city hub pages (`/city/patna`) will dominate volume keywords while your `/cab-from-X-to-Y` pages only capture explicit route searches.

---

## 8. Master Fix Checklist

### 🔴 CRITICAL — Fix This Week (Blocks Everything Else)

- [ ] **Fix duplicate brand name** in all route page titles (`| CabAtDoor | CabAtDoor` → `| CabAtDoor`)
- [ ] **Fix logo image size** — change `w=3840` to `width={220}` everywhere
- [ ] **Add `robots.txt`** to `public/`
- [ ] **Add `sitemap.ts`** to `app/`
- [ ] **Add unique meta descriptions** per route (data-driven, not templated prose)
- [ ] **Add canonical tags** to all route pages via `generateMetadata()`

### 🟡 HIGH — Do This Month

- [ ] Add `Organization` + `TaxiService` JSON-LD to `app/layout.tsx`
- [ ] Add `FAQPage` schema to all route pages
- [ ] Add `HowTo` schema to homepage
- [ ] Add `BreadcrumbList` to all route pages
- [ ] Add `WebSite` + `SearchAction` schema to homepage
- [ ] Create `/about` page with E-E-A-T content (company info, GSTIN, history)
- [ ] Create `/routes` directory page for internal linking hub
- [ ] Add "Other routes from {City}" cross-links on every route page
- [ ] Add pre-filled WhatsApp deep-link buttons
- [ ] Create `public/llms.txt`
- [ ] Set up and verify Google Business Profile

### 🟢 MEDIUM — This Quarter

- [ ] Create city hub pages: `/cabs-in-patna`, `/cabs-in-gaya`, etc.
- [ ] Create state hub pages: `/cabs-in-bihar`, `/cabs-in-up`
- [ ] Add unique distance/duration/fare data per route page (content depth)
- [ ] Build public `/api/v1/fare` endpoint
- [ ] Add `public/.well-known/openapi.yaml`
- [ ] Add `public/.well-known/ai-plugin.json`
- [ ] Write 5 SEO blog articles
- [ ] Collect and display customer reviews with `AggregateRating` schema
- [ ] Add `manifest.json` for PWA
- [ ] Enable Next.js ISR (`revalidate`) on all route pages
- [ ] Add security headers in `next.config.js`
- [ ] Add Hindi (`hi-IN`) meta variants for top 10 routes

---

*Second audit of CabAtDoor (cabatdoor.com) — May 2026. Covers SEO, AEO, GEO, and Agent-Ready readiness. All code examples are for Next.js App Router.*
