# 🤖 Antigravity Rules — CabDoor Project

> These rules define how Antigravity must behave when working on the **CabDoor** codebase.
> Read and follow these **before making any edit** in this project.

---

## 📁 Project Overview

| Property       | Value                                      |
|----------------|--------------------------------------------|
| Framework      | Next.js 16+ (App Router)                   |
| Language       | TypeScript + TSX                           |
| Styling        | Tailwind CSS + Shadcn UI (`new-york` style)|
| Auth           | NextAuth.js (`next-auth`)                  |
| Database       | MongoDB (via Mongoose models in `/models`) |
| Notifications  | Sonner (`toast`)                           |
| Icons          | Lucide React                               |
| Package Manager| pnpm                                       |

---

## ⚙️ Stack & Import Rules

### ✅ Always use these imports

```ts
// UI Components — always from Shadcn
import { Button }   from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge }    from "@/components/ui/badge";
import { Input }    from "@/components/ui/input";
import { Label }    from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Notifications — always Sonner
import { toast } from "sonner";

// Icons — always Lucide
import { LogOut, Car, Menu, ChevronRight } from "lucide-react";

// Auth
import { useSession, signOut } from "next-auth/react";

// Routing
import { useRouter, usePathname } from "next/navigation";
```

### ❌ Never use

- `alert()` → Replace with `toast.error()` / `toast.success()`
- `confirm()` → Replace with `AlertDialog` from Shadcn
- Plain `<a>` tags → Use `<Link>` from `next/link`
- Inline styles (`style={{}}`) → Use Tailwind classes
- TailwindCSS class `gap-8` between sidebar and main → Use `flex` with sidebar as `w-60` only

---

## 🎨 UI/UX Design Rules

### Layout Structure (Dashboard Pages)

```
min-h-screen bg-background
  ├── <header>  sticky top-0 z-30 h-16 bg-card/80 backdrop-blur-xl border-b shadow-sm
  │     ├── Left: [MobileTrigger] [Logo] [Divider] [Page Title]
  │     └── Right: [NotificationBell] [SignOut Button] — wrapped in rounded-full border bg-muted/50
  └── <div className="max-w-[wXXX] mx-auto flex">
        ├── <Sidebar />  — desktop only (hidden lg:flex), w-60, sticky top-16
        └── <main>  flex-1 px-4 sm:px-6 lg:px-8 py-8 space-y-8
```

### Sidebar Pattern (Always use this split-export pattern)

```tsx
// Desktop sidebar — hidden on mobile
export function AdminSidebar(props) { ... }

// Mobile hamburger + Sheet drawer — render in header
export function AdminMobileTrigger(props) { ... }
```

- Desktop aside: `hidden lg:flex flex-col w-60 flex-shrink-0 h-[calc(100vh-64px)] sticky top-16 border-r border-border/60 bg-card/90 backdrop-blur-xl`
- Mobile Sheet: `w-[272px]`, `side="left"`, `p-0`

### Active Nav Item Style

```tsx
// Admin pages — primary color
"bg-primary text-primary-foreground shadow-md shadow-primary/20"

// User pages — violet/indigo gradient
"bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/25"

// Inactive — always
"text-muted-foreground hover:bg-accent hover:text-accent-foreground"
```

### Cards

```tsx
<Card className="border-none shadow-sm hover:shadow-md transition-all duration-300">
  <CardContent className="p-6">...</CardContent>
</Card>
```

### Stat Cards (KPI grid)

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  <Card className="border-none shadow-sm hover:shadow-md transition-all duration-300">
    <CardContent className="p-6 flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-foreground">{value}</h3>
      </div>
      <div className={`p-3 rounded-2xl ${bg}`}>
        <Icon className={`w-6 h-6 ${color}`} />
      </div>
    </CardContent>
  </Card>
</div>
```

### Buttons

```tsx
// Primary action
<Button className="rounded-full shadow-lg shadow-primary/20">Action</Button>

// Destructive (sign out)
<Button variant="ghost" className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full px-4">
  <LogOut className="w-4 h-4 mr-2" /> Sign Out
</Button>
```

### Badges — Status Colors

```tsx
pending:   "bg-yellow-500"
confirmed: "bg-blue-500"
completed: "bg-green-500"
cancelled: "bg-red-500"
```

---

## 🔐 Auth Rules

### Role check pattern (admin pages)

```tsx
useEffect(() => {
  if (status === 'unauthenticated') { router.push('/auth'); return; }
  if (status === 'authenticated') {
    const role = (session?.user as any)?.role;
    if (role !== 'admin') { router.push('/'); return; }
    setLoading(false);
  }
}, [status, session, router]);
```

### Sign out — ALWAYS clear storage first

```tsx
const handleSignOut = async () => {
  localStorage.clear();
  sessionStorage.clear();
  await signOut({ callbackUrl: '/' });
};
```

### API fetch — always include credentials

```ts
fetch('/api/...', {
  headers: { 'Content-Type': 'application/json' },
  credentials: 'include',  // ← required for NextAuth cookies
})
```

---

## 📁 File & Folder Structure

```
app/
  admin/page.tsx          ← Admin dashboard (imports AdminSidebar, AdminMobileTrigger)
  dashboard/page.tsx      ← User dashboard  (imports UserSidebar, UserMobileTrigger)
  api/                    ← Route handlers
    admin/users/[id]/route.ts
    bookings/[id]/route.ts
    ...

components/
  AdminSidebar.tsx        ← exports: AdminSidebar, AdminMobileTrigger
  UserSidebar.tsx         ← exports: UserSidebar, UserMobileTrigger
  ui/                     ← Shadcn auto-generated components (never edit directly)
  admin/                  ← Admin-specific components
  user/                   ← User-specific components
  logo/logo.tsx           ← Always use <Logo /> for branding

lib/
  api.ts                  ← Central API client
  booking-date.ts         ← formatBookingDate, formatBookingTime, formatBookingDateTimeLocalInput
  utils.ts                ← cn() utility

models/                   ← Mongoose schemas
```

---

## 🧩 Component Rules

### Never break existing function signatures

When editing a component, preserve:
- All existing `props` interfaces
- All `useState` / `useEffect` hooks
- All `async` handler functions (fetch calls)
- All API endpoints being called

### Dialogs — always use Shadcn Dialog

```tsx
<Dialog open={open} onOpenChange={setOpen}>
  <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-[600px]">
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
    </DialogHeader>
    {/* content */}
    <DialogFooter>
      <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
      <Button onClick={handleSave}>Save</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### Loading spinner

```tsx
import { Loader2 } from "lucide-react";
<Loader2 className="h-10 w-10 animate-spin text-primary" />
```

---

## 🗓️ Date Formatting

> **Never** use `new Date().toLocaleDateString()` directly. Always use project helpers:

```tsx
import { formatBookingDate, formatBookingTime, formatBookingDateTimeLocalInput } from "@/lib/booking-date";

formatBookingDate(booking.pickupDateTime)         // → "19 Apr 2026"
formatBookingTime(booking.pickupDateTime)         // → "10:30 AM"
formatBookingDateTimeLocalInput(booking.pickupDateTime) // → for <input type="datetime-local">
```

---

## 🛑 Common Mistakes to Avoid

| ❌ Wrong | ✅ Correct |
|----------|-----------|
| `alert("Error")` | `toast.error("Error")` |
| `confirm("Delete?")` | `<AlertDialog>` component |
| Two `<Logo />` in header | One `<Logo />` only |
| `gap-8` between sidebar and main | Sidebar is `w-60`, main is `flex-1` — no gap needed |
| `<aside hidden lg:flex>` with extra outer div | Let the aside component itself handle `hidden lg:flex` |
| Render `AdminSidebar` twice | Desktop sidebar in layout, `AdminMobileTrigger` in header |
| Missing `</div>` for flex wrapper | Always close `<div className="...flex">` wrapping sidebar+main |
| Editing files in `components/ui/` | Those are Shadcn generated — never edit directly |

---

## 🎯 Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| Components | PascalCase | `AdminSidebar`, `BookingCard` |
| Hooks | camelCase with `use` prefix | `useBookings`, `useSession` |
| API routes | kebab-case in folder | `/api/admin/users/[id]/route.ts` |
| State variables | camelCase | `isLoading`, `activeTab`, `selectedBooking` |
| CSS classes | Tailwind only | `"flex items-center gap-3 rounded-xl"` |

---

## 🚀 Running the Project

```bash
# Development
pnpm dev

# Type check only
npx tsc --noEmit

# Build
pnpm build
```

---

## 📝 Shadcn Components Available

Already installed in `/components/ui/`:

`alert-dialog` · `badge` · `button` · `card` · `checkbox` · `dialog` · `dropdown-menu` · `input` · `label` · `popover` · `scroll-area` · `select` · `separator` · `sheet` · `skeleton` · `sonner` · `switch` · `table` · `tabs` · `textarea` · `tooltip`

To add new components: `npx shadcn@latest add [component-name]`

---

## 🏗️ State Management (Zustand)

> **Never** use complex local `useState` for booking parameters. Use the global persistent store:

```tsx
import { useBookingStore } from "@/lib/store/useBookingStore";

const { pickup, destination, setPickup, setDestination } = useBookingStore();
```

- LocalStorage: Automatically handled by Zustand's `persist` middleware.
- Hydration: Always check `isRehydrated` or use `useEffect` to avoid SSR mismatches.

---

## 🗓️ Date & Time Standards

- **Format**: Always use 24-hour format with dayjs or the project helper.
- **Helper**: `formatBookingDateTime(date)` → `"12 Apr 2026, 14:35"`
- **Strict Rule**: No AM/PM in dashboard or receipt views.

---

## 🔍 SEO & Schema (GEO/AEO)

- **GEO Schema**: Every city/route page must include `GeoCoordinates`.
- **AEO**: Implement `FAQPage` schema on all landing pages to target Answer Engines.
- **Organization**: Centralized `Organization` schema must include address and social links.

---

## 🔄 Frontend to API Flow (Architecture Rules)

### Database Connection
- Always call `await dbConnect();` at the very beginning of the API route handler, inside the `try` block.

### API Route Structure
- Follow Next.js App Router conventions: export async functions `GET`, `POST`, etc.
- Type requests as `NextRequest` and responses as `NextResponse`.

### Uniform Response Format
- **Success:** `{ success: true, data: <payload> }`
- **Error:** `{ success: false, error: "Error description" }`
- Wrap all route logic in a `try...catch` block. Log errors to `console.error` and return status 500 on catch.

### Data Fetching
- **Client Components:** Use standard React fetching patterns (e.g., `fetch` API). Handle loading and error states explicitly.
- **Server Components:** Fetch data directly by interacting with Mongoose models; do not call your own API routes.

---

*Last updated: 2026-05-01 · Project: CabDoor (Modernization Phase)*
