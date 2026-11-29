---
name: modern-dashboard-design-wcag2.2
description: >
  Modern dashboard UI design patterns with WCAG 2.2 accessibility compliance.
  Covers component design, layout patterns, color systems, typography scales, motion guidelines,
  form design, data visualization, responsive design, dark mode, focus management, and keyboard navigation.
  Apply when building dashboards, admin panels, user profiles, analytics pages, and complex interactive interfaces.
  Includes accessibility best practices, contrast ratios, touch targets, semantic HTML, ARIA patterns,
  and modern design principles (gradient usage, glass morphism, micro-interactions, animations).
---

# Modern Dashboard Design + WCAG 2.2 Accessibility Guidelines

## Design System Foundation

### Color System & Contrast (WCAG 2.2 1.4.3, 1.4.11)
```
Primary Colors:
- Primary: #0967D2 (Blue) — 4.5:1 on white, use for CTAs
- Secondary: #6366F1 (Indigo) — 4.5:1 on white, use for accents
- Success: #10B981 (Emerald) — 4.5:1 on white, positive states
- Warning: #F59E0B (Amber) — 3:1 on white, caution states
- Danger: #EF4444 (Red) — 4.5:1 on white, destructive actions
- Info: #3B82F6 (Blue) — 4.5:1 on white, information

Neutral Colors (ensure 4.5:1 contrast for text):
- Foreground: #1F2937 (Dark Gray) on light — 9:1 contrast
- Muted: #6B7280 (Medium Gray) — 5.74:1 on white
- Border: #E5E7EB (Light Gray) — 2.8:1 on white (UI only)
- Background: #FFFFFF (White) or #F9FAFB (Off-white)
- Card: #FFFFFF with shadow

Gradients (modern dashboard style):
- Dashboard gradient: linear-gradient(135deg, #0967D2 0%, #6366F1 100%)
- Success gradient: linear-gradient(135deg, #10B981 0%, #059669 100%)
- Warning gradient: linear-gradient(135deg, #F59E0B 0%, #D97706 100%)
- Overlay: rgba(0,0,0,0.5) for modals, 2:1 minimum contrast

Dark Mode:
- Background: #0F172A (Dark Navy)
- Card: #1E293B (Slate) — 4.5:1 on background
- Text: #F1F5F9 (Off-white) — 9:1 on dark background
- Border: #334155 (Dark Gray) — 2.8:1 (UI only)
```

### Typography Scale (rem-based for 1.4.4 Resize compliance)
```
Heading Hierarchy:
- h1: 2.5rem (40px) — font-black (900), tracking-tight, brand/page title
- h2: 2rem (32px) — font-black (900), tracking-tight, major sections
- h3: 1.5rem (24px) — font-bold (700), tracking-tight, subsections
- h4: 1.25rem (20px) — font-bold (700), normal tracking
- h5: 1.125rem (18px) — font-semibold (600), normal tracking
- h6: 1rem (16px) — font-semibold (600), normal tracking

Body Text:
- Large: 1.125rem (18px) — font-medium (500), line-height 1.5
- Base: 1rem (16px) — font-medium (500), line-height 1.5 (body default)
- Small: 0.875rem (14px) — font-medium (500), line-height 1.5 (labels, metadata)
- Tiny: 0.75rem (12px) — font-bold (700), line-height 1.4 (badges, tags, secondary info)
- Micro: 0.625rem (10px) — font-bold (700), line-height 1.2 (icon labels, very small UI)

All text uses rem units. Line-height minimum 1.5 per WCAG 1.4.12 (Text Spacing).
```

### Spacing Scale (consistent, predictable layout)
```
Base unit: 0.25rem (4px) for micro-interactions
Spacing increments:
- xs: 0.5rem (8px)
- sm: 1rem (16px)
- md: 1.5rem (24px)
- lg: 2rem (32px)
- xl: 3rem (48px)
- 2xl: 4rem (64px)
- 3xl: 6rem (96px)

Grid gap: 1.5rem (24px) for columns, 2rem (32px) for sections
Section padding: 2rem (32px) horizontal, 2rem vertical
Card padding: 1.5rem (24px) standard, 2rem for larger cards
Button padding: 0.75rem (12px) vertical, 1rem (16px) horizontal
```

### Border Radius (soft, modern aesthetic)
```
- xs: 0.375rem (6px) — small buttons, small inputs
- sm: 0.75rem (12px) — standard form elements, small cards
- md: 1.25rem (20px) — normal cards, dropdowns
- lg: 2rem (32px) — featured cards, modals
- xl: 3rem (48px) — hero sections, large components
- full: 9999px — pills, full-circle avatars
```

## Component Patterns

### Cards (Modern Style)
```html
<!-- Standard Card -->
<div class="bg-card border border-border/40 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
  <h3 class="text-lg font-bold mb-4">Title</h3>
  <p class="text-sm text-muted-foreground">Content</p>
</div>

<!-- Glass Morphism Card (modern effect) -->
<div class="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 shadow-lg">
  <h3 class="text-lg font-bold text-white mb-4">Title</h3>
  <p class="text-sm text-white/80">Content</p>
</div>

<!-- Gradient Card -->
<div class="bg-gradient-to-r from-primary to-secondary rounded-2xl p-6 text-white shadow-lg">
  <h3 class="text-lg font-bold mb-4">Title</h3>
  <p class="text-sm text-white/90">Content</p>
</div>

<!-- Interactive Card with Hover Effect -->
<div class="group bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-primary/50 transition-all duration-300 cursor-pointer">
  <div class="flex items-center justify-between">
    <h3 class="text-lg font-bold group-hover:text-primary transition-colors">Title</h3>
    <ChevronRight class="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
  </div>
</div>
```

### Buttons (Touch Target: 2.5.8 AA)
```html
<!-- Primary Button (min 1.5rem, aim for 2.75rem) -->
<button class="bg-primary text-white font-bold px-6 py-3 rounded-lg hover:bg-primary/90 focus-visible:outline-2 outline-offset-2 outline-primary active:scale-95 transition-all">
  Button Text
</button>

<!-- Secondary Button -->
<button class="bg-secondary/10 text-secondary font-bold px-6 py-3 rounded-lg border border-secondary/20 hover:bg-secondary/20 focus-visible:outline-2 outline-primary active:scale-95 transition-all">
  Button Text
</button>

<!-- Icon Button (must be at least 1.5x1.5rem) -->
<button aria-label="Close dialog" class="p-2.5 hover:bg-muted rounded-lg focus-visible:outline-2 outline-primary transition-colors">
  <X class="w-5 h-5" />
</button>
```

### Form Elements (Labels, WCAG 3.3.2)
```html
<!-- Standard Input with Label -->
<div class="space-y-2">
  <label for="email" class="block text-sm font-semibold">
    Email Address <span class="text-danger">(required)</span>
  </label>
  <input id="email" type="email" autocomplete="email"
    class="w-full px-4 py-3 border border-border rounded-lg focus-visible:outline-2 outline-primary focus-visible:border-primary transition-colors"
    aria-describedby="email-hint" />
  <p id="email-hint" class="text-xs text-muted-foreground">We'll never share your email.</p>
</div>

<!-- Input with Error State -->
<div class="space-y-2">
  <label for="phone" class="block text-sm font-semibold">Phone</label>
  <input id="phone" type="tel" aria-invalid="true" aria-describedby="phone-error"
    class="w-full px-4 py-3 border-2 border-danger rounded-lg focus-visible:outline-2 outline-danger" />
  <p id="phone-error" role="alert" class="text-xs text-danger font-semibold">⚠ Invalid phone format. Use +1 (555) 123-4567</p>
</div>

<!-- Select Dropdown -->
<div class="space-y-2">
  <label for="cartype" class="block text-sm font-semibold">Vehicle Type</label>
  <select id="cartype"
    class="w-full px-4 py-3 border border-border rounded-lg focus-visible:outline-2 outline-primary appearance-none bg-card cursor-pointer">
    <option value="">Select a vehicle</option>
    <option value="sedan">Sedan</option>
    <option value="suv">SUV</option>
  </select>
</div>
```

### Status Badges (1.3.3 Not color-only)
```html
<!-- Pending: Color + Icon + Text -->
<span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-400 font-bold text-xs uppercase tracking-wider">
  <Clock class="w-3 h-3" />
  Pending
</span>

<!-- Confirmed: Color + Icon + Text -->
<span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-500/10 border border-blue-500/30 text-blue-700 dark:text-blue-400 font-bold text-xs uppercase tracking-wider">
  <CheckCircle class="w-3 h-3" />
  Confirmed
</span>

<!-- Completed: Color + Icon + Text -->
<span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider">
  <CheckCircle2 class="w-3 h-3" />
  Completed
</span>

<!-- Cancelled: Color + Icon + Text -->
<span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-400 font-bold text-xs uppercase tracking-wider">
  <AlertCircle class="w-3 h-3" />
  Cancelled
</span>
```

### Navigation & Sidebar (Landmarks, 4.1.2)
```html
<!-- Semantic Navigation -->
<nav class="flex items-center gap-6 px-6 py-4 border-b border-border/40">
  <a href="/dashboard" class="text-lg font-black hover:text-primary focus-visible:outline-2 outline-primary transition-colors">
    Dashboard
  </a>
  <a href="/bookings" class="text-lg font-black hover:text-primary focus-visible:outline-2 outline-primary transition-colors">
    Bookings
  </a>
</nav>

<!-- Sidebar with aria-label for multiple navs -->
<aside aria-label="Main navigation" class="w-64 bg-card border-r border-border/40 p-6 space-y-8 h-screen sticky top-0">
  <a href="/dashboard" class="block text-xl font-black">MyRide</a>
  <nav class="space-y-2" aria-label="Dashboard navigation">
    <a href="/dashboard" class="block px-4 py-2.5 rounded-lg hover:bg-muted focus-visible:outline-2 outline-primary text-sm font-bold">Home</a>
    <a href="/bookings" class="block px-4 py-2.5 rounded-lg hover:bg-muted focus-visible:outline-2 outline-primary text-sm font-bold">My Bookings</a>
  </nav>
</aside>
```

### Data Display (Tables, 1.3.1)
```html
<!-- Accessible Table -->
<table class="w-full border-collapse">
  <caption class="text-sm font-bold text-muted-foreground mb-4">Recent Bookings</caption>
  <thead class="bg-muted/50 border-b-2 border-border">
    <tr>
      <th scope="col" class="px-4 py-3 text-left font-bold text-sm">Booking ID</th>
      <th scope="col" class="px-4 py-3 text-left font-bold text-sm">Destination</th>
      <th scope="col" class="px-4 py-3 text-left font-bold text-sm">Status</th>
      <th scope="col" class="px-4 py-3 text-right font-bold text-sm">Amount</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-border/40 hover:bg-muted/30 transition-colors">
      <td class="px-4 py-3">#123456</td>
      <td class="px-4 py-3">Downtown</td>
      <td class="px-4 py-3"><StatusBadge status="completed" /></td>
      <td class="px-4 py-3 text-right font-semibold">₹450</td>
    </tr>
  </tbody>
</table>
```

### Modals & Dialogs (4.1.2 role="dialog", focus trap)
```html
<!-- Accessible Modal -->
<div role="dialog" aria-modal="true" aria-labelledby="dialog-title" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
  <div class="bg-card rounded-2xl max-w-md w-full max-h-[90vh] overflow-auto shadow-2xl">
    <div class="p-6 border-b border-border/40">
      <h2 id="dialog-title" class="text-xl font-bold">Confirm Action</h2>
    </div>
    <div class="p-6 space-y-6">
      <p class="text-sm text-muted-foreground">Are you sure you want to proceed?</p>
    </div>
    <div class="p-6 border-t border-border/40 flex gap-3 justify-end">
      <button class="px-4 py-2 rounded-lg border border-border hover:bg-muted focus-visible:outline-2 outline-primary transition-colors font-bold">
        Cancel
      </button>
      <button class="px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 focus-visible:outline-2 outline-primary transition-colors font-bold">
        Confirm
      </button>
    </div>
  </div>
</div>
```

## Layout Patterns

### Hero Section with Gradient
```html
<!-- Welcome/Hero Section -->
<section class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-secondary text-white shadow-xl p-8 md:p-12">
  <!-- Decorative blurred background element -->
  <div class="absolute top-0 right-0 -mr-16 -mt-16 w-56 h-56 rounded-full bg-white/10 blur-[4rem]" aria-hidden="true"></div>
  
  <div class="relative space-y-6">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md">
      <Sparkles class="w-4 h-4 text-amber-300" aria-hidden="true" />
      <span class="text-xs font-bold uppercase tracking-widest">Premium Status</span>
    </div>
    
    <div>
      <h1 class="text-4xl md:text-5xl font-black mb-3 tracking-tight">Welcome back, John!</h1>
      <p class="text-lg text-white/90 max-w-md">Manage bookings, track rides, and claim exclusive rewards.</p>
    </div>
    
    <button class="inline-block px-6 py-3 rounded-xl bg-white text-primary hover:bg-white/90 font-bold focus-visible:outline-2 outline-white transition-all active:scale-95">
      Book Your Next Ride
    </button>
  </div>
</section>
```

### Grid Layout (Stats Cards)
```html
<!-- Stats Overview Grid -->
<section class="space-y-6">
  <h2 class="text-2xl font-black tracking-tight">Overview</h2>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    <!-- Each card minimum 1.5x1.5rem for touch targets -->
    <article class="bg-card border border-border/40 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-sm font-bold text-muted-foreground uppercase tracking-wider">Total Bookings</h3>
        <div class="p-3 rounded-lg bg-blue-500/10">
          <Car class="w-5 h-5 text-blue-500" aria-hidden="true" />
        </div>
      </div>
      <p class="text-3xl font-black">42</p>
    </article>
  </div>
</section>
```

### Recent Activity Feed
```html
<!-- Activity List -->
<section class="space-y-4">
  <h2 class="text-2xl font-black tracking-tight">Recent Activity</h2>
  <ul class="space-y-3">
    <li class="bg-card border border-border/40 rounded-2xl p-4 hover:shadow-md transition-all">
      <article class="flex items-center gap-4">
        <div class="p-3 rounded-lg bg-emerald-500/10 flex-shrink-0">
          <CheckCircle class="w-5 h-5 text-emerald-500" aria-hidden="true" />
        </div>
        <div class="flex-1 min-w-0">
          <h3 class="font-bold text-sm">Trip Completed</h3>
          <p class="text-xs text-muted-foreground">Downtown → Airport • ₹450</p>
        </div>
        <time class="text-xs text-muted-foreground flex-shrink-0">2 hours ago</time>
      </article>
    </li>
  </ul>
</section>
```

## Motion & Animations (WCAG 2.3.3 & 2.4.7)

### Fade In Animation (Framer Motion)
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3, delay: 0.1 }}
>
  Content
</motion.div>
```

### Staggered List Items
```tsx
{items.map((item, index) => (
  <motion.div
    key={item.id}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.3) }}
  >
    {item.content}
  </motion.div>
))}
```

### Hover Scale Effect
```css
.card {
  transition: all 300ms ease-in-out;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0,0,0,0.1);
}
.card:active {
  transform: scale(0.98);
}
```

### Respect prefers-reduced-motion
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Keyboard Navigation (WCAG 2.1.1)

### Focus Management
- Every interactive element has visible focus: `focus-visible:outline-2 outline-offset-2`
- Tab order follows logical reading order
- Modals trap focus inside
- Escape key closes modals, dropdowns

### Keyboard Shortcuts
```tsx
// Example: Handle Escape in modal
useEffect(() => {
  const handleKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') closeModal();
  };
  window.addEventListener('keydown', handleKeydown);
  return () => window.removeEventListener('keydown', handleKeydown);
}, []);
```

## Responsive Design (WCAG 1.4.10 Reflow)

### Breakpoints
```
- Mobile: 320px - 640px (stacked, single column)
- Tablet: 641px - 1024px (2 columns, optimized spacing)
- Desktop: 1025px+ (full grid, sidebar layout)

Test at:
- 320px viewport (mobile)
- 768px viewport (tablet)
- 1280px viewport (desktop)
```

### Mobile-First Classes
```html
<!-- Single column mobile, 2 col tablet, 4 col desktop -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
  <article>...</article>
</div>

<!-- Hidden on mobile, visible on tablet+ -->
<aside class="hidden sm:block">...</aside>

<!-- Full width mobile, max-width on desktop -->
<div class="w-full max-w-6xl mx-auto">...</div>
```

## Dark Mode (prefers-color-scheme)

### Implementation
```css
/* Light mode (default) */
:root {
  --bg: white;
  --text: #1f2937;
  --border: #e5e7eb;
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #0f172a;
    --text: #f1f5f9;
    --border: #334155;
  }
}
```

### Tailwind Dark Mode
```html
<!-- Tailwind dark mode classes -->
<div class="bg-white dark:bg-slate-950">
  <h1 class="text-slate-900 dark:text-white">Title</h1>
  <p class="text-slate-600 dark:text-slate-400">Text</p>
</div>
```

## Accessibility Checklist for Dashboard

- [ ] All interactive elements are keyboard accessible (Tab, Enter, Space)
- [ ] Focus indicators are always visible (outline: 2px solid)
- [ ] Modals trap focus and have proper ARIA roles
- [ ] All images/icons have alt text or aria-label
- [ ] Contrast ratios meet 4.5:1 for text, 3:1 for UI components
- [ ] Form labels are properly associated with inputs (<label for="id">)
- [ ] Error messages use role="alert" and aria-invalid="true"
- [ ] Landmarks are used: <header>, <nav>, <main>, <aside>, <footer>
- [ ] Heading hierarchy is logical (h1 → h2 → h3, no skips)
- [ ] Buttons and links have descriptive text (no "click here")
- [ ] Tables have <caption>, <thead>, <th scope="col/row">
- [ ] Colors are not the only way to convey meaning (status + icon + text)
- [ ] Motion respects prefers-reduced-motion
- [ ] Touch targets are at least 1.5x1.5rem (24x24px recommended)
- [ ] Placeholder text is not the only label (use <label>)
- [ ] Status updates are announced (role="status" or role="alert")
- [ ] Skip navigation link is the first focusable element
- [ ] Content does not lock to portrait/landscape orientation
- [ ] Text is resizable to 200% without loss of content (use rem, not px)
- [ ] No autoplay media; no auto-submitting on focus

## Quick Reference: Contrast Ratios

| Element | Minimum ratio | Rule |
|---------|--------------|------|
| Normal text (<1.125rem / <0.875rem bold) | **4.5:1** | 1.4.3 AA |
| Large text (>=1.125rem / >=0.875rem bold) | **3:1** | 1.4.3 AA |
| UI components & graphical objects | **3:1** | 1.4.11 AA |
| Enhanced (AAA) normal text | **7:1** | 1.4.6 AAA |
| Enhanced (AAA) large text | **4.5:1** | 1.4.6 AAA |
| Focus indicator vs adjacent | **3:1** | 2.4.13 AAA |

## Quick Reference: Target Sizes

| Level | Minimum | Rule |
|-------|---------|------|
| AA | **1.5x1.5 rem** (or adequate spacing) | 2.5.8 NEW |
| AAA | **2.75x2.75 rem** | 2.5.5 |

---

## 1. Perceivable

### Images & Non-text Content (1.1.1 A)
- Every `<img>` needs `alt` text. Decorative images: `alt=""`
- Informative images: describe the content, not the appearance
- Complex images (charts, diagrams): provide long description nearby or via `aria-describedby`
- Icon buttons: `aria-label` on the button, `aria-hidden="true"` on the icon
- `<svg>`: use `role="img"` + `aria-label` or `<title>` inside

```html
<!-- Informative -->
<img src="chart.png" alt="Sales increased 40% in Q3 2024">

<!-- Decorative -->
<img src="divider.svg" alt="" role="presentation">

<!-- Icon button -->
<button aria-label="Close dialog">
  <svg aria-hidden="true">...</svg>
</button>
```

### Video & Audio (1.2.x A/AA)
- Prerecorded video: provide captions (1.2.2 A) and audio descriptions (1.2.3 A)
- Audio-only: provide text transcript (1.2.1 A)
- Live video: provide live captions (1.2.4 AA)

### Semantic Structure (1.3.1 A)
- Use semantic HTML: `<nav>`, `<main>`, `<aside>`, `<header>`, `<footer>`, `<section>`
- Heading hierarchy: one `<h1>`, don't skip levels (h1 -> h3)
- Lists: `<ul>/<ol>/<dl>`, not `<div>` with bullets
- Tables: `<th scope="col/row">`, `<caption>`, never for layout
- Forms: `<label for="id">`, `<fieldset>/<legend>` for groups

```html
<form>
  <fieldset>
    <legend>Shipping Address</legend>
    <label for="street">Street</label>
    <input id="street" type="text" autocomplete="street-address">
  </fieldset>
</form>
```

### Reading Order (1.3.2 A)
- DOM order must match visual order
- Don't use CSS (`order`, `flex-direction: row-reverse`) to reorder visually if it breaks reading sequence
- Test: disable CSS and check if content still makes sense

### Sensory Characteristics (1.3.3 A)
- Never rely solely on color, shape, size, or position to convey meaning
- "Click the red button" -> "Click the Delete button (red)"
- "See the chart on the right" -> "See the Sales Chart (Figure 3)"

### Orientation (1.3.4 AA)
- Don't lock content to portrait or landscape
- `@media (orientation: portrait)` is fine for styling, but don't hide content

### Input Purpose (1.3.5 AA)
- Use `autocomplete` attributes on form fields that collect personal data

```html
<input type="text" autocomplete="given-name">
<input type="email" autocomplete="email">
<input type="tel" autocomplete="tel">
<input type="text" autocomplete="street-address">
<input type="text" autocomplete="postal-code">
<input type="text" autocomplete="cc-number">
```

### Color Alone (1.4.1 A)
- Never use color as the only way to convey information
- Error states: red border + icon + text message
- Links in paragraphs: underline or 3:1 contrast to surrounding text + underline on hover/focus
- Charts: use patterns/shapes in addition to colors
- Status indicators: color + icon + text label

```css
/* Bad: only color */
.error { color: red; }

/* Good: color + icon + text */
.error {
  color: #CF1124;
  border-left: 0.25rem solid #CF1124;
}
.error::before { content: "⚠ "; }
```

### Contrast (1.4.3 AA, 1.4.11 AA)
- **Text**: 4.5:1 minimum (3:1 for large text >=1.125rem or >=0.875rem bold)
- **UI components**: 3:1 for borders, icons, focus indicators, form controls against adjacent colors
- **Disabled elements**: exempt from contrast requirements
- **Placeholder text**: must meet 4.5:1 if it conveys information

```css
/* Meets 4.5:1 on white */
color: #595959; /* 7:1 — safe */
color: #767676; /* 4.54:1 — minimum for normal text */

/* Meets 3:1 on white for UI components */
border-color: #949494; /* 3.03:1 */
```

### Resize (1.4.4 AA)
- Text must be resizable to 200% without loss of content
- Use `rem`/`em` for font sizes, not `px`. ALL sizing globally must use `rem` instead of `px`.
- Don't use `max-height` with `overflow: hidden` on text containers
- Test: browser zoom to 200%

### Reflow (1.4.10 AA)
- No horizontal scrolling at 20rem viewport width (vertical content)
- No vertical scrolling at 16rem viewport height (horizontal content)
- Exceptions: data tables, maps, diagrams, toolbars
- Test: set viewport to 80rem and zoom to 400%

```css
/* Good: responsive container */
.container { max-width: 100%; overflow-wrap: break-word; }

/* Bad: fixed width forcing scroll */
.container { width: 75rem; }
```

### Text Spacing (1.4.12 AA)
- No content loss when users override:
  - Line height: 1.5x font size
  - Paragraph spacing: 2x font size
  - Letter spacing: 0.12x font size
  - Word spacing: 0.16x font size
- Don't set fixed heights on containers with text
- Test with browser extension or custom CSS:

```css
* {
  line-height: 1.5em !important;
  letter-spacing: 0.12em !important;
  word-spacing: 0.16em !important;
}
p { margin-bottom: 2em !important; }
```

### Hover/Focus Content (1.4.13 AA)
- Tooltips, popovers triggered by hover/focus must be:
  1. **Dismissible**: Esc key closes without moving focus
  2. **Hoverable**: user can move pointer over the new content without it disappearing
  3. **Persistent**: stays visible until user dismisses, moves focus, or info becomes invalid

```css
/* Good: hoverable tooltip */
.tooltip-trigger:hover + .tooltip,
.tooltip-trigger:focus + .tooltip,
.tooltip:hover {
  display: block;
}
```

---

## 2. Operable

### Keyboard Access (2.1.1 A, 2.1.2 A)
- All interactive elements must be keyboard-operable
- Use native elements: `<button>`, `<a href>`, `<input>`, `<select>`
- Custom widgets: add `tabindex="0"` + keyboard event handlers
- No keyboard traps: user must always be able to Tab away
- `tabindex="-1"`: focusable via JS only (e.g., modal containers)
- `tabindex="0"`: in natural tab order
- Never use `tabindex` > 0

```html
<!-- Bad: div with click handler only -->
<div onclick="doThing()">Click me</div>

<!-- Good: button -->
<button onclick="doThing()">Click me</button>

<!-- Good: custom widget with keyboard support -->
<div role="button" tabindex="0"
     onclick="doThing()"
     onkeydown="if(event.key==='Enter'||event.key===' ')doThing()">
  Click me
</div>
```

### Character Key Shortcuts (2.1.4 A)
- If using single-character shortcuts (e.g., "s" to search): allow users to remap or disable them
- Better: require modifier key (Ctrl+S, not just S)

### Timing (2.2.1 A, 2.2.2 A)
- Session timeouts: warn 20+ seconds before, allow 10+ extensions
- Auto-moving content (carousels, tickers): provide pause/stop button
- Auto-refreshing: allow users to control update frequency

### Flashing Content (2.3.1 A)
- Nothing flashes more than 3 times per second
- Avoid flashing entirely when possible

### Skip Navigation (2.4.1 A)
- Provide "Skip to main content" link as first focusable element

```html
<body>
  <a href="#main" class="skip-link">Skip to main content</a>
  <nav>...</nav>
  <main id="main">...</main>
</body>
```

```css
.skip-link {
  position: absolute;
  top: -2.5rem;
  left: 0;
  padding: 0.5rem 1rem;
  z-index: 100;
}
.skip-link:focus {
  top: 0;
}
```

### Page Titles (2.4.2 A)
- Every page needs a unique, descriptive `<title>`
- Pattern: "Page Name — Site Name" or "Page Name | Site Name"

### Focus Order (2.4.3 A)
- Tab order must follow logical reading order
- Modals: trap focus inside until dismissed
- Dynamic content: manage focus when content appears/disappears

### Link Purpose (2.4.4 A)
- Link text must make sense in context
- Avoid "click here", "read more", "learn more" without context
- Use `aria-label` or `aria-describedby` when visual context is needed

```html
<!-- Bad -->
<a href="/plans">Read more</a>

<!-- Good -->
<a href="/plans">View pricing plans</a>

<!-- Good: when visual design needs "Read more" -->
<a href="/plans" aria-label="Read more about pricing plans">Read more</a>
```

### Headings and Labels (2.4.6 AA)
- Headings must describe the section content
- Form labels must describe what's expected
- Don't use placeholder as sole label

### Focus Visible (2.4.7 AA)
- Keyboard focus must always be visible
- Never: `outline: none` without a replacement
- Custom focus styles must be clearly visible

```css
/* Good: custom focus style */
:focus-visible {
  outline: 0.125rem solid #0967D2;
  outline-offset: 0.125rem;
}

/* Remove default only when providing custom */
:focus:not(:focus-visible) {
  outline: none;
}
```

### Focus Not Obscured (2.4.11 AA) — NEW in 2.2
- Focused element must not be entirely hidden by sticky headers, footers, cookie banners, etc.
- Use `scroll-padding` to account for fixed elements

```css
html {
  scroll-padding-top: 5rem;  /* height of sticky header */
  scroll-padding-bottom: 3.75rem; /* height of sticky footer */
}
```

### Focus Appearance (2.4.13 AAA) — NEW in 2.2
- Focus indicator: minimum 0.125rem thick outline or equivalent area
- 3:1 contrast ratio between focused and unfocused state
- Must not be obscured by other content

### Pointer Gestures (2.5.1 AA)
- Multi-point gestures (pinch, multi-finger swipe) need single-pointer alternative
- Path-based gestures (drag-to-draw) need alternative unless essential

### Pointer Cancellation (2.5.2 AA)
- Don't trigger actions on mouse-down — use click (up-event)
- Allow aborting by moving pointer away before releasing

### Label in Name (2.5.3 AA)
- The accessible name must contain the visible label text
- If a button says "Search", the `aria-label` can be "Search products" but not "Find items"

### Dragging Movements (2.5.7 AA) — NEW in 2.2
- Any drag-and-drop interaction must have a non-dragging alternative
- Example: drag to reorder -> also provide up/down buttons

```html
<!-- Drag-to-reorder with button alternatives -->
<li draggable="true">
  <span>Item 1</span>
  <button aria-label="Move Item 1 up">↑</button>
  <button aria-label="Move Item 1 down">↓</button>
</li>
```

### Target Size Minimum (2.5.8 AA) — NEW in 2.2
- Interactive targets: minimum **1.5x1.5 rem**
- Or: sufficient spacing so the 1.5rem circle around center doesn't overlap other targets
- Exceptions: inline links in text, browser-default controls, essential size

```css
/* Meets 2.5.8 */
button, a, input, select, [role="button"] {
  min-width: 1.5rem;
  min-height: 1.5rem;
}

/* Better: aim for 2.75x2.75 rem (2.5.5 AAA) */
.touch-target {
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0.75rem;
}
```

---

## 3. Understandable

### Language (3.1.1 A, 3.1.2 AA)
- Set `lang` attribute on `<html>`: `<html lang="en">`
- Mark language changes inline: `<span lang="de">Danke</span>`

### Predictable Behavior (3.2.1 A, 3.2.2 A)
- Focus alone must not trigger unexpected actions (no auto-submit on focus)
- Input changes should not trigger unexpected navigation
- If they do: warn user beforehand

### Consistent Navigation (3.2.3 AA, 3.2.4 AA)
- Navigation order and labeling must be consistent across pages
- Same function = same name everywhere (don't call it "Search" on one page and "Find" on another)

### Consistent Help (3.2.6 A) — NEW in 2.2
- Help mechanisms (contact info, chat, FAQ links) must appear in the same relative position across pages
- If footer has "Contact Us" link, it should be in the footer on every page

### Error Identification (3.3.1 A)
- Automatically detected errors: identify the field and describe the error in text
- Don't rely on color alone for error indication

```html
<label for="email">Email</label>
<input id="email" type="email" aria-describedby="email-error" aria-invalid="true">
<p id="email-error" role="alert" class="error">
  Please enter a valid email address (e.g., name@example.com)
</p>
```

### Labels and Instructions (3.3.2 A)
- Visible label for every form field
- Required fields: indicate in label, not just with `*`
- Complex formats: provide instruction text

```html
<label for="phone">
  Phone number <span class="required">(required)</span>
</label>
<input id="phone" type="tel" aria-describedby="phone-hint" required>
<p id="phone-hint" class="hint">Format: +1 (555) 123-4567</p>
```

### Error Suggestions (3.3.3 AA)
- When an error is detected and suggestions are known: provide them
- "Invalid date" -> "Please enter date as DD/MM/YYYY"

### Error Prevention (3.3.4 AA)
- Legal, financial, or data-altering submissions must be:
  - **Reversible**: allow undo, OR
  - **Checked**: validate before final submit, OR
  - **Confirmed**: review + confirm step

### Redundant Entry (3.3.7 A) — NEW in 2.2
- Don't make users re-enter data already submitted in the same session
- Auto-populate or allow selection from previously entered values
- Exception: re-entering password for security

### Accessible Authentication (3.3.8 AA) — NEW in 2.2
- Don't require cognitive function tests (puzzles, memorization) as sole auth method
- Allow: password managers, passkeys, biometrics, email/SMS codes
- CAPTCHAs: provide alternative method (audio, email verification)
- Copy-paste must not be blocked in password fields

---

## 4. Robust

### Name, Role, Value (4.1.2 A)
- Custom components must expose correct ARIA role, name, state
- Use native elements when possible — they provide this for free

```html
<!-- Custom toggle: needs role + state -->
<button role="switch" aria-checked="false" onclick="toggle(this)">
  Dark mode
</button>

<!-- Custom tab panel -->
<div role="tablist">
  <button role="tab" aria-selected="true" aria-controls="panel-1">Tab 1</button>
  <button role="tab" aria-selected="false" aria-controls="panel-2">Tab 2</button>
</div>
<div role="tabpanel" id="panel-1">Content 1</div>
<div role="tabpanel" id="panel-2" hidden>Content 2</div>
```

### Status Messages (4.1.3 AA)
- Status messages (success, error, progress) must be announced by screen readers without receiving focus
- Use `role="status"` (polite) or `role="alert"` (assertive)
- Use `aria-live="polite"` for non-urgent updates

```html
<!-- Toast notification -->
<div role="status" aria-live="polite">
  Your changes have been saved.
</div>

<!-- Error alert -->
<div role="alert">
  Payment failed. Please check your card details.
</div>

<!-- Live region for dynamic content -->
<div aria-live="polite" aria-atomic="true">
  Showing 1-10 of 42 results
</div>
```

---

## ARIA Cheat Sheet

### Landmarks
```html
<header role="banner">         <!-- site header, once per page -->
<nav role="navigation">         <!-- navigation, label with aria-label if multiple -->
<main role="main">              <!-- main content, once per page -->
<aside role="complementary">    <!-- sidebar, related content -->
<footer role="contentinfo">     <!-- site footer, once per page -->
<form role="search">            <!-- search form -->
```

### Common Patterns
```html
<!-- Modal dialog -->
<div role="dialog" aria-modal="true" aria-labelledby="dialog-title">
  <h2 id="dialog-title">Confirm deletion</h2>
  <p>Are you sure?</p>
  <button>Cancel</button>
  <button>Delete</button>
</div>

<!-- Accordion -->
<h3>
  <button aria-expanded="false" aria-controls="section-1">Section Title</button>
</h3>
<div id="section-1" role="region" hidden>Content</div>

<!-- Loading state -->
<div aria-busy="true" aria-live="polite">Loading...</div>

<!-- Progress -->
<div role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
  75%
</div>
```

### States to manage
| State | Use for |
|-------|---------|
| `aria-expanded` | Accordions, dropdowns, menus |
| `aria-selected` | Tabs, listbox options |
| `aria-checked` | Checkboxes, switches, toggles |
| `aria-pressed` | Toggle buttons |
| `aria-current="page"` | Active nav item |
| `aria-invalid="true"` | Form fields with errors |
| `aria-disabled="true"` | Non-interactive disabled state |
| `aria-hidden="true"` | Decorative elements, hidden from AT |
| `aria-busy="true"` | Region currently updating |

---

## Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

## Color Scheme Preference

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #1F2933;
    --text: #F5F7FA;
  }
}
```

---

## Testing Checklist

### Keyboard
- [ ] Tab through entire page — logical order, no traps
- [ ] All interactive elements reachable and operable
- [ ] Focus indicator always visible
- [ ] Esc closes modals/popovers
- [ ] Enter/Space activates buttons and links

### Screen Reader
- [ ] All images have appropriate alt text
- [ ] Headings form logical outline (h1 > h2 > h3)
- [ ] Form fields have associated labels
- [ ] Error messages announced (`role="alert"`)
- [ ] Dynamic content changes announced (`aria-live`)
- [ ] Page title is descriptive

### Visual
- [ ] Text contrast >=4.5:1 (3:1 for large text >=1.125rem)
- [ ] UI component contrast >=3:1
- [ ] Content readable at 200% zoom
- [ ] No horizontal scroll at 20rem width
- [ ] Information not conveyed by color alone
- [ ] Touch targets >=1.5x1.5rem (AA) or >=2.75x2.75rem (AAA)

### Motion
- [ ] No content flashes >3 times/second
- [ ] Animations respect `prefers-reduced-motion`
- [ ] Auto-playing content has pause/stop controls

### Forms
- [ ] Every field has visible label
- [ ] Required fields clearly marked
- [ ] Error messages describe issue and suggest fix
- [ ] Autocomplete attributes on personal data fields
- [ ] No re-entry of previously submitted data (2.2 NEW)
- [ ] Authentication doesn't require cognitive tests (2.2 NEW)
