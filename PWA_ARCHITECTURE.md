# 🏗️ PWA & Push Notifications Architecture

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                        CabAtDoor PWA System                          │
└─────────────────────────────────────────────────────────────────────┘

┌──────────────────┐         ┌──────────────────┐         ┌──────────────────┐
│   User Device    │         │   Next.js App    │         │    Backend       │
│                  │         │                  │         │                  │
│  ┌────────────┐  │         │  ┌────────────┐  │         │  ┌────────────┐  │
│  │  Browser   │  │◄────────┤  │   Pages    │  │◄────────┤  │  MongoDB   │  │
│  │            │  │         │  │            │  │         │  │            │  │
│  │  - PWA     │  │         │  │  /test     │  │         │  │  - Users   │  │
│  │  - SW      │  │         │  │  /offline  │  │         │  │  - Tokens  │  │
│  └────────────┘  │         │  │  /profile  │  │         │  │  - Bookings│  │
│                  │         │  └────────────┘  │         │  └────────────┘  │
│  ┌────────────┐  │         │                  │         │                  │
│  │ Installed  │  │         │  ┌────────────┐  │         │  ┌────────────┐  │
│  │    App     │  │◄────────┤  │    API     │  │◄────────┤  │  NextAuth  │  │
│  │            │  │         │  │            │  │         │  │            │  │
│  │  - Icon    │  │         │  │ /api/auth  │  │         │  │  - Google  │  │
│  │  - Offline │  │         │  │ /api/      │  │         │  │  - Session │  │
│  └────────────┘  │         │  │ notifications│         │  └────────────┘  │
│                  │         │  └────────────┘  │         │                  │
└──────────────────┘         └──────────────────┘         └──────────────────┘
         │                            │                            │
         │                            │                            │
         └────────────────────────────┼────────────────────────────┘
                                      │
                         ┌────────────▼────────────┐
                         │   Firebase Cloud        │
                         │   Messaging (FCM)       │
                         │                         │
                         │  - Token Management     │
                         │  - Push Notifications   │
                         │  - Background Messages  │
                         └─────────────────────────┘
```

## Component Flow

### 1. Authentication Flow
```
User → Google OAuth → NextAuth → MongoDB
                                    ↓
                              User Created
                                    ↓
                              FCM Token Requested
                                    ↓
                              Token Saved to User
```

### 2. PWA Installation Flow
```
User Visits Site → Service Worker Registers → Manifest Loaded
                                                     ↓
                                            Install Prompt Shows
                                                     ↓
                                            User Clicks Install
                                                     ↓
                                            App Added to Home Screen
```

### 3. Notification Flow
```
Booking Created → Backend API → /api/notifications/send
                                        ↓
                                  Get User FCM Token
                                        ↓
                                Firebase Cloud Messaging
                                        ↓
                        ┌───────────────┴───────────────┐
                        ↓                               ↓
                Foreground Notification         Background Notification
                (App is open)                   (App is closed)
                        ↓                               ↓
                Toast + Browser                 Service Worker
                Notification                    Shows Notification
```

### 4. Service Worker Caching
```
User Requests Page → Check Service Worker Cache
                            ↓
                    ┌───────┴───────┐
                    ↓               ↓
              Found in Cache    Not in Cache
                    ↓               ↓
              Return Cached    Fetch from Network
              Content                ↓
                              Cache Response
                                    ↓
                              Return to User
```

## File Relationships

```
app/layout.tsx
├── Imports ServiceWorkerRegistration
├── Imports PWAInstallPrompt
├── Links to manifest.json
└── Wraps app with FirebaseProvider

provider/providers.tsx
└── Includes FirebaseProvider
    └── Uses useFirebaseMessaging hook
        ├── Calls lib/firebase.ts
        └── Registers token via /api/notifications/register-token

public/
├── manifest.json (PWA config)
├── sw.js (Main service worker)
├── firebase-messaging-sw.js (FCM service worker)
└── icon-*.png (PWA icons)

app/test/page.tsx
├── Uses useSession (NextAuth)
├── Uses NotificationTester component
└── Shows PWA install prompt
```

## Data Flow

### User Profile with Notifications
```javascript
User Document in MongoDB:
{
  _id: "...",
  email: "user@gmail.com",
  name: "John Doe",
  phone: "+91...",
  role: "user",
  fcmToken: "firebase-cloud-messaging-token", // ← Notification token
  isActive: true,
  createdAt: "...",
  updatedAt: "..."
}
```

### Notification Payload
```javascript
{
  token: "user-fcm-token",
  notification: {
    title: "Booking Confirmed",
    body: "Your cab will arrive in 10 minutes"
  },
  data: {
    bookingId: "123",
    url: "/profile"
  },
  webpush: {
    fcmOptions: {
      link: "/profile"
    },
    notification: {
      icon: "/icon-192x192.png",
      badge: "/icon-72x72.png",
      vibrate: [200, 100, 200]
    }
  }
}
```

## Technology Stack

```
Frontend:
├── Next.js 16 (React 19)
├── TypeScript
├── Tailwind CSS
└── Radix UI Components

Authentication:
├── NextAuth.js
├── Google OAuth Provider
└── JWT Sessions

Database:
└── MongoDB (Mongoose)

Push Notifications:
├── Firebase Cloud Messaging
├── Service Workers
└── Web Push API

PWA:
├── Web App Manifest
├── Service Workers
├── Cache API
└── Background Sync
```

## Security Considerations

```
1. Authentication
   ✓ NextAuth with secure JWT
   ✓ Google OAuth 2.0
   ✓ Session management

2. Notifications
   ✓ FCM tokens stored securely
   ✓ Only authenticated users
   ✓ Token validation

3. Service Workers
   ✓ Same-origin policy
   ✓ HTTPS required (production)
   ✓ Secure caching strategy

4. API Endpoints
   ✓ Session validation
   ✓ User authorization
   ✓ Input validation
```

## Performance Optimizations

```
1. Service Worker Caching
   - Precache critical assets
   - Runtime caching for API responses
   - Stale-while-revalidate strategy

2. Code Splitting
   - Next.js automatic code splitting
   - Dynamic imports for heavy components
   - Route-based splitting

3. Asset Optimization
   - WebP images
   - Icon sprite sheets
   - Minified service workers

4. Network Optimization
   - HTTP/2 push
   - Resource hints (preload, prefetch)
   - CDN for static assets
```

## Browser Support

```
✓ Chrome/Edge (Desktop & Mobile)
✓ Firefox (Desktop & Mobile)
✓ Safari (iOS 11.3+)
✓ Samsung Internet
✓ Opera

PWA Features:
✓ Service Workers: All modern browsers
✓ Push Notifications: Chrome, Firefox, Edge, Safari 16+
✓ Add to Home Screen: All modern mobile browsers
✓ Offline Support: All browsers with SW support
```

## Monitoring & Analytics

```
Recommended Tracking:
├── PWA Install Rate
├── Notification Permission Rate
├── Notification Click Rate
├── Offline Usage
├── Service Worker Errors
└── Cache Hit Rate

Tools:
├── Google Analytics (PWA events)
├── Firebase Analytics
├── Sentry (Error tracking)
└── Lighthouse (Performance)
```

## Deployment Checklist

```
Pre-deployment:
☐ Update Firebase config in service worker
☐ Generate all PWA icons
☐ Test on HTTPS staging
☐ Verify manifest.json
☐ Test notifications on all browsers
☐ Test offline functionality
☐ Verify service worker registration
☐ Check cache strategies

Production:
☐ Enable HTTPS
☐ Configure Firebase Admin SDK
☐ Set up notification sending in booking flow
☐ Monitor service worker errors
☐ Track PWA metrics
☐ Set up push notification campaigns
```

This architecture provides a robust, scalable foundation for your cab booking PWA! 🚀
