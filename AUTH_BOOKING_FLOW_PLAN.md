# Authentication-Based Navigation & Booking Flow - Implementation Plan

## Overview
This document outlines the implementation of an authentication-aware UI and booking flow.

## Requirements Summary

### 1. Header & Navigation
- **Logged Out**: Hide Dashboard and user-specific menu items
- **Logged In**: Show Dashboard menu and user-related options

**Status**: ✅ Already implemented in Navigation.tsx
- Lines 110-120: Dashboard link shown only when `isAuthenticated`
- Lines 136-144: Conditional Sign In/Sign Out buttons
- Mobile menu has same logic (lines 188-245)

### 2. Booking Flow

#### Current Flow:
1. Landing Page → User searches
2. Search Results → User selects vehicle, clicks "Book Now"
3. **Current**: Directly goes to booking form (checks auth there)

#### Required Flow:
1. Landing Page → User searches
2. Search Results → User selects vehicle, clicks "Book Now"
3. **Authentication Check**:
   - If logged in → booking form
   - If not logged in → AuthModal dialog
4. After auth → redirect to booking form
5. After booking → show booking status/timeline
6. Dashboard → display booking data

## Implementation Steps

### Step 1: Update Results Page (Car Selection)
**File**: `app/results/page.tsx`

**Changes**:
- Add authentication state check
- Update `handleBookNow` to check if user is logged in
- If not logged in, show AuthModal
- If logged in, proceed to booking form
- Store booking params before showing auth modal
- After successful auth, navigate to booking form with params

### Step 2: Update Booking Page
**File**: `app/booking/page.tsx`

**Current State**: Already has auth guards ✅
**Additional Enhancement**:
- Add better loading/auth check UX
- Ensure smooth transition from results page

### Step 3: Create Booking Status/Timeline Component
**New File**: `components/BookingTimeline.tsx`

**Features**:
- Show booking status (Pending → Confirmed → Assigned → Completed)
- Visual timeline/progress indicator
- Real-time-like updates

### Step 4: Update Booking Success Page
**File**: `app/booking-success/[bookingId]/page.tsx`

**Enhancement**:
- Integrate BookingTimeline component
- Show current booking status
- Add navigation to dashboard

### Step 5: Verification & Testing
- Test entire flow: Search → Select → Auth → Book → Status → Dashboard
- Test both logged in and logged out states
- Verify no data loss during auth redirects
- Test with both credentials and Google auth

## Technical Details

### Data Preservation During Auth
Use session storage to preserve:
- Pickup location (address + coordinates)
- Destination location (address + coordinates)
- Mobile number
- Trip type
- Selected car details (ID, name, price, etc.)

### Storage Key
```typescript
'pendingBookingData': {
  pickup, pickupLat, pickupLng,
  destination, destLat, destLng,
  mobile, tripType,
  carId, carName, price, pricePerKm,
  distance, distanceText, durationText, capacity
}
```

### Auth Flow Integration
1. User clicks "Book Now" on CarCard
2. Check `authToken.isAuthenticated()` or `session`
3. If not authenticated:
   - Store booking data in sessionStorage
   - Show AuthModal
   - On successful auth, retrieve data and navigate
4. If authenticated:
   - Navigate directly to booking form

## Files to Modify

1. ✅ `components/Navigation.tsx` - Already auth-aware
2. 🔄 `app/results/page.tsx` - Add auth check before booking
3. ✅ `app/booking/page.tsx` - Already has auth guards
4. 🆕 `components/BookingTimeline.tsx` - New component
5. 🔄 `app/booking-success/[bookingId]/page.tsx` - Add timeline
6. ✅ `components/AuthModal.tsx` - Already exists and works

## Success Criteria

✅ Dashboard link hidden when logged out
✅ Dashboard link visible when logged in
⬜ Auth check happens before navigating to booking form
⬜ AuthModal appears when unauthenticated user clicks "Book Now"
⬜ After auth, user redirected to booking form with all data intact
⬜ After booking submission, status/timeline page shown
⬜ Dashboard shows user's bookings
⬜ No data loss during any step

---

**Implementation Priority:**
1. HIGH: Update Results page with auth check
2. MEDIUM: Create BookingTimeline component
3.MEDIUM: Update booking success page
4. LOW: Additional UX enhancements
