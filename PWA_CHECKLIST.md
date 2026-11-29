# ✅ PWA & Push Notifications - Setup Checklist

## 📋 Pre-Testing Setup

### Step 1: Firebase Configuration
- [ ] Open `public/firebase-messaging-sw.js`
- [ ] Replace `FIREBASE_API_KEY_PLACEHOLDER` with your Firebase API key
- [ ] Replace `FIREBASE_AUTH_DOMAIN_PLACEHOLDER` with your auth domain
- [ ] Replace `FIREBASE_PROJECT_ID_PLACEHOLDER` with your project ID
- [ ] Replace `FIREBASE_STORAGE_BUCKET_PLACEHOLDER` with your storage bucket
- [ ] Replace `FIREBASE_MESSAGING_SENDER_ID_PLACEHOLDER` with your sender ID
- [ ] Replace `FIREBASE_APP_ID_PLACEHOLDER` with your app ID

**Quick Method:**
```bash
node scripts/setup-firebase-sw.js
```

### Step 2: Environment Variables
- [ ] Verify `.env` file exists
- [ ] Check `GOOGLE_CLIENT_ID` is set
- [ ] Check `GOOGLE_CLIENT_SECRET` is set
- [ ] Check `NEXT_PUBLIC_FIREBASE_API_KEY` is set
- [ ] Check `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` is set
- [ ] Check `NEXT_PUBLIC_FIREBASE_PROJECT_ID` is set
- [ ] Check `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` is set
- [ ] Check `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` is set
- [ ] Check `NEXT_PUBLIC_FIREBASE_APP_ID` is set
- [ ] Check `NEXT_PUBLIC_FIREBASE_VAPID_KEY` is set
- [ ] Check `MONGODB_URI` is set
- [ ] Check `NEXTAUTH_SECRET` is set

### Step 3: Generate PWA Icons
- [ ] Visit https://www.pwabuilder.com/imageGenerator
- [ ] Upload `public/logo.png`
- [ ] Download generated icons
- [ ] Place icons in `public/` folder:
  - [ ] icon-72x72.png
  - [ ] icon-96x96.png
  - [ ] icon-128x128.png
  - [ ] icon-144x144.png
  - [ ] icon-152x152.png
  - [ ] icon-192x192.png
  - [ ] icon-384x384.png
  - [ ] icon-512x512.png

**Alternative:**
```bash
pnpm add -D sharp
node --loader ts-node/esm scripts/generate-pwa-icons.ts
```

### Step 4: Start Development Server
- [ ] Run `pnpm dev`
- [ ] Note the port (usually 3000 or 3001)
- [ ] Open browser to `http://localhost:PORT`

## 🧪 Testing Checklist

### Google Authentication
- [ ] Navigate to `/test` page
- [ ] Click "Continue with Google"
- [ ] Sign in with Google account
- [ ] Verify redirect back to app
- [ ] Check user name and email displayed
- [ ] Verify user created in MongoDB
- [ ] Test sign out
- [ ] Test sign in again

### Push Notifications - Permission
- [ ] After login, notification permission should be requested
- [ ] Click "Allow" when prompted
- [ ] Check browser console for FCM token
- [ ] Verify token appears in test page
- [ ] Check MongoDB - user should have `fcmToken` field

### Push Notifications - Testing
- [ ] On test page, click "Send Test Notification"
- [ ] Verify notification appears
- [ ] Click notification to test action
- [ ] Minimize browser tab
- [ ] Send another test notification
- [ ] Verify background notification works
- [ ] Test notification on mobile device

### PWA Installation - Desktop
- [ ] Look for install icon in Chrome address bar
- [ ] Click install icon
- [ ] Confirm installation
- [ ] Verify app opens in standalone window
- [ ] Check app appears in Start Menu/Applications
- [ ] Right-click app icon to see shortcuts
- [ ] Test "Book a Cab" shortcut
- [ ] Test "My Bookings" shortcut

### PWA Installation - Mobile
- [ ] Open site on mobile browser
- [ ] Look for "Add to Home Screen" prompt
- [ ] Add app to home screen
- [ ] Find app icon on home screen
- [ ] Launch app from home screen
- [ ] Verify no browser UI visible
- [ ] Test app shortcuts (long-press icon)

### Service Worker
- [ ] Open DevTools → Application → Service Workers
- [ ] Verify `/sw.js` is registered and activated
- [ ] Verify `/firebase-messaging-sw.js` is registered
- [ ] Click "Update" to refresh service worker
- [ ] Check for any errors in console

### Caching
- [ ] Open DevTools → Application → Cache Storage
- [ ] Verify `cabatdoor-v1` cache exists
- [ ] Verify `cabatdoor-runtime-v1` cache exists
- [ ] Browse several pages
- [ ] Check cache contents populate
- [ ] Verify images and assets cached

### Offline Mode
- [ ] Browse app while online
- [ ] Open DevTools → Application → Service Workers
- [ ] Check "Offline" checkbox
- [ ] Navigate to previously visited pages
- [ ] Verify pages load from cache
- [ ] Try navigating to new page
- [ ] Verify offline page appears
- [ ] Uncheck "Offline"
- [ ] Verify app works again

### Manifest
- [ ] Open DevTools → Application → Manifest
- [ ] Verify manifest loads without errors
- [ ] Check app name: "CabAtDoor - Book Outstation Cabs"
- [ ] Check theme color: #f59e0b
- [ ] Verify all icons listed
- [ ] Check shortcuts appear

## 🔍 Verification Checklist

### Browser Console
- [ ] No JavaScript errors
- [ ] Service workers registered successfully
- [ ] Firebase initialized correctly
- [ ] FCM token generated
- [ ] No 404 errors for icons

### Network Tab
- [ ] Manifest.json loads (200 status)
- [ ] Service workers load (200 status)
- [ ] Icons load (200 status)
- [ ] API calls succeed
- [ ] No CORS errors

### Application Tab
- [ ] Service Workers: 2 registered
- [ ] Manifest: Valid and loaded
- [ ] Cache Storage: 2 caches
- [ ] Local Storage: Session data
- [ ] IndexedDB: (if used)

### MongoDB Database
- [ ] Users collection exists
- [ ] User document has:
  - [ ] email
  - [ ] name
  - [ ] role
  - [ ] fcmToken (after notification permission)
  - [ ] isActive: true

## 🚀 Production Deployment Checklist

### Pre-Deployment
- [ ] All tests passing
- [ ] Firebase config updated for production
- [ ] All icons generated
- [ ] Environment variables set for production
- [ ] HTTPS enabled
- [ ] Domain configured

### Firebase Setup
- [ ] Firebase project created
- [ ] Cloud Messaging enabled
- [ ] VAPID key generated
- [ ] Firebase Admin SDK configured
- [ ] Service account key downloaded

### Security
- [ ] NEXTAUTH_SECRET is strong and unique
- [ ] Google OAuth credentials for production domain
- [ ] Firebase security rules configured
- [ ] MongoDB connection secured
- [ ] API endpoints protected

### Performance
- [ ] Lighthouse score > 90
- [ ] Service worker caching optimized
- [ ] Images optimized
- [ ] Code minified
- [ ] Gzip/Brotli compression enabled

### Monitoring
- [ ] Error tracking setup (Sentry)
- [ ] Analytics configured (Google Analytics)
- [ ] Firebase Analytics enabled
- [ ] Performance monitoring active
- [ ] Uptime monitoring configured

### Testing on Production
- [ ] Test on real mobile devices
- [ ] Test on different browsers
- [ ] Test PWA installation
- [ ] Test push notifications
- [ ] Test offline functionality
- [ ] Test on slow network (3G)

## 📱 Device Testing Matrix

### Desktop Browsers
- [ ] Chrome (Windows)
- [ ] Chrome (macOS)
- [ ] Edge (Windows)
- [ ] Firefox (Windows/macOS)
- [ ] Safari (macOS)

### Mobile Browsers
- [ ] Chrome (Android)
- [ ] Firefox (Android)
- [ ] Samsung Internet (Android)
- [ ] Safari (iOS)
- [ ] Chrome (iOS)

### PWA Installation
- [ ] Windows (Chrome/Edge)
- [ ] macOS (Chrome/Safari)
- [ ] Android (Chrome)
- [ ] iOS (Safari)

### Notifications
- [ ] Android (Chrome) - Foreground
- [ ] Android (Chrome) - Background
- [ ] iOS (Safari 16+) - Foreground
- [ ] iOS (Safari 16+) - Background
- [ ] Desktop (Chrome) - Foreground
- [ ] Desktop (Chrome) - Background

## 🐛 Troubleshooting Checklist

### Service Worker Issues
- [ ] Clear browser cache
- [ ] Unregister old service workers
- [ ] Check for syntax errors
- [ ] Verify file paths
- [ ] Check HTTPS/localhost

### Notification Issues
- [ ] Check browser notification permission
- [ ] Verify Firebase config
- [ ] Check FCM token in database
- [ ] Test with Firebase Console
- [ ] Check service worker console

### PWA Installation Issues
- [ ] Verify manifest.json accessible
- [ ] Check all icons exist
- [ ] Verify HTTPS (production)
- [ ] Check manifest validation
- [ ] Clear browser data

### Icon Issues
- [ ] Verify icon files exist
- [ ] Check file names match manifest
- [ ] Verify correct sizes
- [ ] Check file format (PNG)
- [ ] Clear cache and reload

## 📊 Success Metrics

### Installation
- [ ] PWA install rate > 20%
- [ ] Install prompt shown to users
- [ ] Successful installations tracked

### Notifications
- [ ] Permission grant rate > 40%
- [ ] Notification delivery rate > 95%
- [ ] Notification click rate > 10%

### Engagement
- [ ] Offline usage tracked
- [ ] Return visit rate increased
- [ ] Session duration increased
- [ ] Booking completion rate improved

### Performance
- [ ] Page load time < 2s
- [ ] Time to interactive < 3s
- [ ] First contentful paint < 1s
- [ ] Cache hit rate > 80%

## ✅ Final Verification

Before considering setup complete:
- [ ] All environment variables configured
- [ ] Firebase service worker updated
- [ ] PWA icons generated
- [ ] Google login working
- [ ] Notifications working
- [ ] PWA installable
- [ ] Offline mode working
- [ ] Service workers registered
- [ ] No console errors
- [ ] Tested on multiple devices
- [ ] Documentation reviewed
- [ ] Team trained on features

## 🎉 Ready to Launch!

Once all items are checked:
- [ ] Create production build: `pnpm build`
- [ ] Test production build locally: `pnpm start`
- [ ] Deploy to hosting platform
- [ ] Verify on production domain
- [ ] Monitor for errors
- [ ] Celebrate! 🎊

---

**Need Help?**
- See `PWA_TESTING_GUIDE.md` for detailed instructions
- See `PWA_QUICK_START.md` for quick setup
- See `PWA_ARCHITECTURE.md` for system overview
- Visit `/test` page for interactive testing
