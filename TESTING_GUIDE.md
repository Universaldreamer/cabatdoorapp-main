# Authentication Testing Guide

## Overview
This guide helps you test the authentication fix to verify that normal users can successfully log in and access both the booking page and dashboard (user page).

## Prerequisites
- Development server running on `http://localhost:3000` (or 3001)
- A test user account created (or create one during testing)
- MongoDB database connected

## Test Scenarios

### Scenario 1: New User Sign-Up and Login
**Steps:**
1. Navigate to `http://localhost:3000/auth`
2. Click on the "Sign Up" tab
3. Fill in the registration form:
   - Full Name: Test User
   - Email: testuser@example.com
   - Phone: +1234567890
   - Password: test123
4. Click "Sign Up"
5. **Expected:** Success toast message, form resets, switches to "Sign In" tab
6. Enter the same credentials in the "Sign In" tab
7. Click "Sign In"
8. **Expected:** 
   - Success toast "Signed in successfully!"
   - Redirect to `/dashboard`
   - Dashboard loads with user name "Test User"
   - Stats cards show 0 bookings

**Status:** ✅ PASS / ❌ FAIL

---

### Scenario 2: Existing User Login to Dashboard
**Steps:**
1. Navigate to `http://localhost:3000/auth`
2. Enter existing user credentials
3. Click "Sign In"
4. **Expected:**
   - Success toast
   - Redirect to `/dashboard`
   - User data visible (name, bookings, etc.)

**Status:** ✅ PASS / ❌ FAIL

---

### Scenario 3: Protected Route - Booking Page Redirect
**Steps:**
1. **Logout first** (if logged in)
2. Navigate directly to a booking URL with parameters (simulate coming from search results):
   ```
   http://localhost:3000/booking?pickup=Patna&destination=Delhi&carName=Sedan&price=5000&distance=100
   ```
3. **Expected:**
   - Redirect to `/auth` page
   - URL stored in sessionStorage as 'redirectAfterLogin'
4. Log in with valid credentials
5. **Expected:**
   - After successful login, automatically redirect back to the booking URL with all parameters
   - Booking form pre-filled with trip details
   - User details (name, email, phone) auto-populated

**Status:** ✅ PASS / ❌ FAIL

---

### Scenario 4: Google Sign-In
**Steps:**
1. Navigate to `http://localhost:3000/auth`
2. Click "Continue with Google"
3. Complete Google authentication
4. **Expected:**
   - Redirect to `/dashboard`
   - User created/logged in successfully
   - Dashboard shows Google account name

**Status:** ✅ PASS / ❌ FAIL

---

### Scenario 5: Booking Page Access When Logged In
**Steps:**
1. Log in with any method (credentials or Google)
2. From homepage, search for a cab and select a vehicle
3. Click "Book Now" to go to booking page
4. **Expected:**
   - Booking page loads without redirect
   - User details pre-filled
   - All form fields accessible

**Status:** ✅ PASS / ❌ FAIL

---

### Scenario 6: Dashboard Access When Logged In
**Steps:**
1. Log in with credentials
2. Navigate to `http://localhost:3000/dashboard`
3. **Expected:**
   - Dashboard loads immediately
   - No redirect to auth page
   - User bookings displayed (if any)

**Status:** ✅ PASS / ❌ FAIL

---

### Scenario 7: Session Persistence
**Steps:**
1. Log in with credentials
2. Close the browser tab
3. Open a new tab and navigate to `http://localhost:3000/dashboard`
4. **Expected:**
   - User still logged in (session persisted)
   - Dashboard accessible without re-login

**Status:** ✅ PASS / ❌ FAIL

---

### Scenario 8: Mixed Auth Methods (Edge Case)
**Steps:**
1. Clear browser storage (localStorage, sessionStorage, cookies)
2. Log in with credentials
3. Check both:
   - NextAuth session exists (check in React DevTools or Network tab)
   - Token exists in localStorage (check browser DevTools > Application > Local Storage)
4. **Expected:**
   - Both authentication methods are active
   - Can access both dashboard (uses NextAuth) and booking (uses token auth)

**Status:** ✅ PASS / ❌ FAIL

---

## Debugging Tips

### If Login Fails:
1. **Check browser console** for errors
2. **Check Network tab** - look for:
   - POST to `/api/auth/callback/credentials` (NextAuth)
   - POST to `/api/auth/login` (custom API)
3. **Check Application tab** - verify:
   - LocalStorage has 'token' and 'user' keys
   - Cookies include 'next-auth.session-token' or 'token'

### If Redirect Doesn't Work:
1. **Check sessionStorage** for 'redirectAfterLogin' key
2. **Check browser console** for navigation errors
3. **Verify the router.push()** calls in `/app/auth/page.tsx`

### If Dashboard Shows "Loading..." Forever:
1. **Check NextAuth session status** - open React DevTools
2. **Verify database connection** - check server logs
3. **Check environment variables** - ensure NEXTAUTH_URL and secrets are set

### If Booking Page Redirects When Logged In:
1. **Check both auth methods** - both token and session
2. **Verify the useEffect** dependencies in `/app/booking/page.tsx`
3. **Check if token is being set** properly in localStorage

## Test Results Summary

| Scenario | Status | Notes |
|----------|--------|-------|
| 1. New User Sign-Up | ⬜ | |
| 2. Existing User Login | ⬜ | |
| 3. Protected Route Redirect | ⬜ | |
| 4. Google Sign-In | ⬜ | |
| 5. Booking Page Access | ⬜ | |
| 6. Dashboard Access | ⬜ | |
| 7. Session Persistence | ⬜ | |
| 8. Mixed Auth Methods | ⬜ | |

**Overall Status:** ⬜ NOT TESTED / ✅ ALL PASS / ⚠️ PARTIAL / ❌ FAILED

---

## Quick Verification Commands

### Check if user exists in database:
```bash
# In MongoDB shell or Compass
db.users.findOne({ email: "testuser@example.com" })
```

### Check server logs:
Look for these log messages after login:
- "Auth error:" (if authentication fails)
- "Google sign-in error:" (if Google auth fails)
- "Login successful" (from /api/auth/login)

### Browser DevTools Checks:
```javascript
// In browser console after login:

// Check localStorage
console.log('Token:', localStorage.getItem('token'));
console.log('User:', JSON.parse(localStorage.getItem('user')));

// Check sessionStorage
console.log('Redirect URL:', sessionStorage.getItem('redirectAfterLogin'));
```

## Success Criteria
✅ All 8 test scenarios pass
✅ No console errors during login flow
✅ Both dashboard and booking pages accessible after login
✅ Redirect URLs work correctly
✅ Session persists across browser tabs

---

**Last Updated:** 2025-12-27
**Tested By:** _____________
**Date:** _____________
