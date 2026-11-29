# Modern Dashboard Design Rules & Implementation Guide

## Quick Reference for Developers

This document provides implementation guidelines for building and maintaining the user dashboard with modern design patterns and WCAG 2.2 accessibility compliance.

---

## Part 1: Design System Implementation

### Color Palette

#### Primary Colors (Use for CTA, highlighting)
- **Primary Blue**: `#0967D2` — Main action button, links, focus indicators
- **Secondary Indigo**: `#6366F1` — Secondary accent, gradients, decoration
- **Success Green**: `#10B981` — Completed states, positive actions
- **Warning Amber**: `#F59E0B` — Caution, pending states
- **Danger Red**: `#EF4444` — Destructive actions, errors
- **Info Blue**: `#3B82F6` — Information, neutral actions

#### Neutral Colors (For text, backgrounds)
```
Light Mode:
- Text: #1F2937 (Dark Gray) — 9:1 contrast on white
- Muted: #6B7280 (Medium Gray) — 5.74:1 contrast on white  
- Border: #E5E7EB (Light Gray) — UI components only
- Background: #FFFFFF (White) — Main background
- Card: #FFFFFF — Card backgrounds with shadow

Dark Mode:
- Text: #F1F5F9 (Off-white) — 9:1 contrast on dark
- Muted: #94A3B8 (Light Gray) — 5.1:1 contrast on dark
- Border: #334155 (Dark Gray) — UI components only
- Background: #0F172A (Dark Navy) — Main background
- Card: #1E293B (Slate) — Card backgrounds
```

### Typography Scale (All in rem units)

```
Headings:
- h1: 2.5rem (40px) — font-black, brand/page title
- h2: 2rem (32px) — font-black, major sections
- h3: 1.5rem (24px) — font-bold, subsections
- h4: 1.25rem (20px) — font-bold, small headings
- h5: 1.125rem (18px) — font-semibold
- h6: 1rem (16px) — font-semibold

Body:
- Large: 1.125rem (18px) — font-medium, prominent text
- Base: 1rem (16px) — font-medium, default body text
- Small: 0.875rem (14px) — font-medium, labels, metadata
- Tiny: 0.75rem (12px) — font-bold, badges, UI labels
- Micro: 0.625rem (10px) — font-bold, very small UI

Line Height: Minimum 1.5 (WCAG 1.4.12 Text Spacing)
```

### Spacing System

```
Base unit: 0.25rem (4px)

Increments:
- xs: 0.5rem (8px)
- sm: 1rem (16px)
- md: 1.5rem (24px)
- lg: 2rem (32px)
- xl: 3rem (48px)
- 2xl: 4rem (64px)
- 3xl: 6rem (96px)

Grid & Sections:
- Gap between columns: 1.5rem (24px)
- Gap between sections: 3rem (48px)
- Section padding: 2rem (32px) horizontal/vertical
- Card padding: 1.5rem (24px) standard, 2rem (32px) large
```

### Border Radius

```
- xs: 0.375rem (6px) — small inputs, buttons
- sm: 0.75rem (12px) — form elements, small cards
- md: 1.25rem (20px) — normal cards, modals
- lg: 2rem (32px) — featured cards, components
- xl: 3rem (48rem) — hero sections
- full: 9999px — pills, full-circle avatars
```

---

## Part 2: Component Specifications

### Hero/Welcome Section

**Purpose**: Welcome user with personalized greeting and primary CTA

**Structure**:
```
Hero (Gradient background, white text)
├── Badge (Premium Status)
├── Heading (Welcome, [User Name]!)
├── Description (Call to action copy)
├── CTA Button (Book Your Ride)
└── Decorative icon/element
```

**Styling**:
- Background: Gradient `from-indigo-600 via-blue-600 to-blue-500`
- Text: White, high contrast (>7:1)
- Button: White background, indigo text, hover effect
- Spacing: `p-6 md:p-10 lg:p-12`
- Border radius: `rounded-3xl`
- Shadow: `shadow-2xl`

**Accessibility**:
- Decorative elements: `aria-hidden="true"`
- Button: `aria-label="Book a new ride"`
- Good focus visibility on button
- Responsive text sizing

### Stats Overview Cards

**Purpose**: Display key metrics in an easily scannable grid

**Structure** (4-column grid):
```
Stats Grid (grid-cols-1 sm:grid-cols-2 lg:grid-cols-4)
├── Stat Card
│   ├── Icon + Background
│   ├── Metric Title (small text)
│   ├── Large Value
│   └── Description
├── [Repeat]
└── Rating Card (optional, if completed rides > 0)
```

**Styling**:
- Card: Background with border, hover shadow effect
- Gap: 1.5rem (gap-5)
- Icon container: Colored background, 3.5rem (14px) icon size
- Values: 3xl font-black for large numbers
- Hover: Slight shadow increase, subtle scale on icon
- Border: Colored to match status

**Accessibility**:
- Card is not interactive but descriptive
- Icons: `aria-hidden="true"` (text is sufficient)
- Clear label hierarchy (title → value → description)

### Booking Cards

**Purpose**: Show individual booking details in compact format

**Structure**:
```
Booking Card
├── Status indicator bar (top, colored)
├── Status badge + Booking ID
├── Quick info grid (Car type, Date, Price)
├── Route section (Pickup → Destination)
├── [Optional] Driver info
└── Action buttons (Details, Receipt)
```

**Styling**:
- Border radius: `rounded-2xl`
- Padding: `p-5 sm:p-6`
- Gap between elements: 1.25rem (gap-5)
- Status bar: 4px height at top
- Route indicator: Visual line with colored dots
- Button group: Flex with equal widths
- Min touch target: 1.5rem (36px) buttons

**Accessibility**:
- Article semantics: `<article>`
- Screen reader labels: Status + ID + route details
- Buttons: Clear aria-labels
- Focus indicators: 2px outline with offset
- Status conveyed by: color + icon + text (not color alone)

### New Booking Section

**Purpose**: Quick access to booking interface

**Structure**:
```
Section
├── Heading (Need a Ride?)
├── Description
└── LandingSearch component
```

**Styling**:
- Section ID: `id="booking-section"` (for scroll targeting)
- Margin: `space-y-5`
- Max width: `max-w-4xl`
- Responsive: Full width on mobile, centered on desktop

**Accessibility**:
- Section: `aria-labelledby="booking-section-title"`
- Heading: `id="booking-section-title"`
- Clear, descriptive heading text

---

## Part 3: Accessibility Rules (WCAG 2.2 AA)

### Contrast Requirements

**Text**:
- Normal text: 4.5:1 minimum
- Large text (≥1.125rem bold): 3:1 minimum
- Disabled state: No requirement

**Interactive Elements**:
- UI components & borders: 3:1 minimum
- Focus indicators: 3:1 vs adjacent color
- Hover states: Sufficient contrast

**Examples**:
```
✓ Good: #1F2937 on #FFFFFF (9:1)
✓ Good: #767676 on #FFFFFF (4.5:1)
✗ Bad: #B8B8B8 on #FFFFFF (2.8:1 — too low for normal text)

✓ Button border: #949494 on white (3:1)
✓ Hover state: Different enough to see difference
```

### Focus Management

**Rules**:
- Every interactive element must have visible keyboard focus
- Focus indicators: `outline: 2px solid {color}` with `outline-offset: 2px`
- Tab order follows logical reading order
- No keyboard traps
- Modals trap focus inside

**Implementation**:
```html
<button class="focus-visible:outline-2 outline-offset-2 outline-primary">
  Click me
</button>
```

**Keyboard Navigation**:
- Tab: Move to next element
- Shift+Tab: Move to previous element
- Enter/Space: Activate button
- Arrow keys: Navigate within components (tabs, select, etc.)
- Escape: Close modals, popovers

### Semantic HTML

**Rules**:
- Use semantic elements: `<button>`, `<a>`, `<nav>`, `<main>`, `<section>`, `<article>`
- One `<h1>` per page, no skipped heading levels
- Form fields: `<label for="id">` + `<input id="id">`
- Lists: `<ul>/<ol>`, not divs with bullets
- Tables: `<caption>`, `<thead>`, `<th scope="col/row">`

**Examples**:
```html
<!-- ✓ Good -->
<main>
  <nav aria-label="Main navigation">...</nav>
  <section aria-labelledby="title-id">
    <h2 id="title-id">Section Title</h2>
    ...
  </section>
</main>

<!-- ✗ Bad -->
<div id="main">
  <div id="nav">...</div>
  <div id="section">
    <div id="title">Section Title</div>
  </div>
</div>
```

### Form Design

**Rules**:
- Every input has a label: `<label for="id">`
- Required fields marked clearly: `<span>(required)</span>` (not just *)
- Error messages: `role="alert"` + `aria-invalid="true"`
- Instructions: Use `aria-describedby`
- Autocomplete attributes: Use for personal data fields

**Example**:
```html
<label for="email">
  Email <span class="text-danger">(required)</span>
</label>
<input 
  id="email" 
  type="email" 
  autocomplete="email"
  aria-invalid="false"
  aria-describedby="email-hint"
/>
<p id="email-hint" class="text-xs text-muted-foreground">
  Format: name@example.com
</p>
```

### Error Handling

**Never use color alone**:
- ✓ Good: Icon + color + text message
- ✗ Bad: Red border with no text

**Implementation**:
```html
<div class="space-y-2">
  <input 
    aria-invalid="true" 
    aria-describedby="error-msg"
    class="border-2 border-danger rounded-lg"
  />
  <p id="error-msg" role="alert" class="text-danger font-bold">
    ⚠ Invalid email format
  </p>
</div>
```

### Status Indicators & Badges

**Rule**: Conveyed by color + icon + text, never color alone

**Structure**:
```html
<span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md 
            bg-{status-color}/10 border border-{status-color}/30">
  <IconComponent class="w-4 h-4" />
  <span class="font-bold text-xs uppercase">Status Label</span>
</span>
```

**Status Variants**:
- Pending: Amber + Clock icon + "Pending" text
- Confirmed: Blue + CheckCircle icon + "Confirmed" text
- Completed: Green + CheckCircle2 icon + "Completed" text
- Cancelled: Red + AlertCircle icon + "Cancelled" text

### Touch Target Sizes (WCAG 2.5.8 AA)

**Minimum**: 1.5rem × 1.5rem (24px × 24px)  
**Recommended**: 2.75rem × 2.75rem (44px × 44px)

**Implementation**:
```html
<button class="px-6 py-3">          <!-- 48px × 48px, good -->
  Minimum padding
</button>

<button class="p-2.5">               <!-- 40px × 40px, good -->
  Icon button
</button>

<a href="#">Inline link</a>          <!-- Exception: allowed smaller -->
```

---

## Part 4: Motion & Animation

### Framer Motion Usage

**Page Enter Animation**:
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4 }}
>
  Content
</motion.div>
```

**Staggered List Items**:
```tsx
{items.map((item, index) => (
  <motion.div
    key={item.id}
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: Math.min(index * 0.08, 0.3) }}
  >
    {item.content}
  </motion.div>
))}
```

### Hover Effects

**Smooth Transitions**:
```css
.card {
  transition: all 300ms ease-in-out;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
}

.card:active {
  transform: scale(0.98);
}
```

### Respect User Preferences

**Always include**:
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Part 5: Responsive Design

### Breakpoints

```
Mobile: 320px - 640px       (single column, stacked layout)
Tablet: 641px - 1024px      (2 columns, optimized)
Desktop: 1025px+            (full grid, sidebar layout)

Test viewports:
- 320px (mobile)
- 768px (tablet)
- 1280px (desktop)
```

### Mobile-First Classes

```html
<!-- Grid: 1 col mobile, 2 col tablet, 4 col desktop -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
  ...
</div>

<!-- Text sizing -->
<h1 class="text-2xl sm:text-3xl lg:text-4xl">
  Responsive heading
</h1>

<!-- Visibility -->
<aside class="hidden md:block">
  Sidebar (hidden on mobile)
</aside>

<!-- Full width mobile, centered desktop -->
<div class="w-full max-w-7xl mx-auto px-4">
  Content
</div>
```

### Common Responsive Patterns

**Button Group**:
```html
<div class="flex gap-3 flex-col sm:flex-row">
  <button class="flex-1">Button 1</button>
  <button class="flex-1">Button 2</button>
</div>
```

**Card Grid**:
```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
  {items.map(item => <Card key={item.id} {...item} />)}
</div>
```

---

## Part 6: Dark Mode Support

### Tailwind Dark Mode Classes

```html
<!-- Text color -->
<p class="text-slate-900 dark:text-white">
  Text that adapts to dark mode
</p>

<!-- Background -->
<div class="bg-white dark:bg-slate-950">
  Content
</div>

<!-- Border -->
<div class="border border-slate-200 dark:border-slate-700">
  Content
</div>
```

### Colors for Dark Mode

```
Dark Background: #0F172A
Card: #1E293B (Slate)
Text: #F1F5F9 (Off-white)
Muted: #94A3B8 (Light Gray)
Border: #334155 (Dark Gray)

Accent colors stay same (primary blue, success green, etc.)
but may need hover state adjustments
```

---

## Part 7: Common Patterns & Code Examples

### Modals/Dialogs

```tsx
<motion.div
  role="dialog"
  aria-modal="true"
  aria-labelledby="dialog-title"
  initial={{ opacity: 0, scale: 0.95 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.2 }}
  className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
>
  <div className="bg-card rounded-2xl max-w-md w-full shadow-2xl">
    <div className="p-6 border-b border-border">
      <h2 id="dialog-title" className="text-xl font-bold">
        Confirm Action
      </h2>
    </div>
    <div className="p-6">
      <p className="text-muted-foreground">Are you sure?</p>
    </div>
    <div className="p-6 border-t border-border flex gap-3 justify-end">
      <button className="px-4 py-2 border rounded-lg">Cancel</button>
      <button className="px-4 py-2 bg-primary text-white rounded-lg">Confirm</button>
    </div>
  </div>
</motion.div>
```

### Loading States

```tsx
{loading ? (
  <div className="flex items-center justify-center p-12">
    <Loader2 className="h-8 w-8 animate-spin text-primary" />
  </div>
) : (
  <div>Content</div>
)}
```

### Empty States

```tsx
{items.length === 0 ? (
  <Card className="rounded-2xl border border-dashed p-12 text-center bg-muted/20">
    <div className="space-y-4">
      <div className="flex justify-center">
        <div className="p-4 rounded-full bg-primary/10">
          <Icon className="w-6 h-6 text-primary" />
        </div>
      </div>
      <div>
        <h3 className="text-lg font-bold">No items found</h3>
        <p className="text-sm text-muted-foreground">
          Get started by creating your first item.
        </p>
      </div>
      <Button>Create Item</Button>
    </div>
  </Card>
) : (
  // Content
)}
```

---

## Part 8: Accessibility Checklist

Before shipping any dashboard feature, verify:

- [ ] **Contrast**: Text 4.5:1, UI components 3:1
- [ ] **Focus**: All interactive elements have visible focus
- [ ] **Keyboard**: All features work with keyboard only
- [ ] **Labels**: Form fields have `<label>` elements
- [ ] **Errors**: Error messages use role="alert" + aria-invalid
- [ ] **Images**: All images have alt text or aria-label
- [ ] **Headings**: Logical hierarchy, no skipped levels
- [ ] **Landmarks**: Semantic HTML (main, nav, aside, etc.)
- [ ] **Color**: Not the only way to convey meaning
- [ ] **Motion**: Respects prefers-reduced-motion
- [ ] **Touch targets**: Minimum 1.5rem × 1.5rem
- [ ] **Responsive**: Works at 320px and 1920px viewports
- [ ] **Dark mode**: All colors readable in both modes
- [ ] **Screen readers**: Content makes sense when read aloud
- [ ] **Form validation**: Clear, helpful error messages
- [ ] **Status messages**: Announced without requiring focus

---

## Resources

- [WCAG 2.2 Standard](https://www.w3.org/WAI/WCAG22/quickref/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Shadcn/ui Components](https://ui.shadcn.com/)

