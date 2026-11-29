# 🔔 Booking Notifications System

## Overview

The booking notification system automatically sends push notifications to users and admins for all booking-related events. This ensures real-time communication and keeps everyone informed about booking status changes.

## Notification Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    Booking Event Occurs                          │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│              Notification Service Triggered                      │
│                                                                  │
│  • Fetches user/admin FCM tokens from database                  │
│  • Prepares notification payload                                │
│  • Sends via Firebase Cloud Messaging                           │
└────────────────────────────┬────────────────────────────────────┘
                             │
                ┌────────────┴────────────┐
                ▼                         ▼
    ┌───────────────────┐     ┌───────────────────┐
    │  User Device      │     │  Admin Device(s)  │
    │                   │     │                   │
    │  • Notification   │     │  • Notification   │
    │    appears        │     │    appears        │
    │  • Click to view  │     │  • Click to view  │
    └───────────────────┘     └───────────────────┘
```

## Notification Events

### 1. **New Booking Created** (User books a cab)

**Triggered:** When user creates a new booking via `/api/bookings` (POST)

**Notifications Sent:**
- ✅ **To Admins**: "🚗 New Booking Request - [User Name] booked a [Car Type] for ₹[Price]"
- ✅ **To User**: "✅ Booking Confirmed - Your [Car Type] booking from [Pickup] is confirmed!"

**Code Location:** `app/api/bookings/route.ts`

```typescript
await notifyNewBooking({
  bookingId: booking._id.toString(),
  userId,
  userName,
  pickupAddress: pickupLocation.address,
  destinationAddress: destinationLocation.address,
  carType,
  totalPrice,
});
```

---

### 2. **Booking Status Changed**

**Triggered:** When admin updates booking status via `/api/bookings/[id]` (PUT)

**Notifications Sent:**

#### **Status: Confirmed**
- ✅ **To User**: "🎉 Booking Confirmed by Admin - Your [Car Type] booking has been confirmed. We'll contact you soon!"

#### **Status: Cancelled**
- ✅ **To User**: "❌ Booking Cancelled - Booking cancelled by admin"
- ✅ **To Admins**: "[User Name] cancelled booking [ID]" (if cancelled by user)

#### **Status: Other**
- ✅ **To User**: "Booking Status Updated - Status changed to [New Status]"

**Code Location:** `app/api/bookings/[id]/route.ts`

```typescript
if (status === 'confirmed') {
  await notifyBookingConfirmed({...});
} else if (status === 'cancelled') {
  await notifyBookingCancelled({...});
} else {
  await notifyBookingStatusChange({...});
}
```

---

### 3. **Driver Assigned**

**Triggered:** When admin assigns driver via `/api/bookings/[id]/assign-driver` (POST)

**Notifications Sent:**
- ✅ **To User**: "🚕 Driver Assigned - [Driver Name] will be your driver. Vehicle: [Model] ([Number])"

**Code Location:** `app/api/bookings/[id]/assign-driver/route.ts`

```typescript
await notifyDriverAssigned({
  bookingId: updatedBooking._id.toString(),
  userId: updatedBooking.userId,
  driverName: driver.name,
  driverPhone: driver.phone,
  vehicleNumber: driver.vehicleNumber,
  vehicleModel: driver.vehicleModel,
});
```

---

### 4. **Booking Completed**

**Triggered:** When admin marks booking as complete via `/api/bookings/[id]/complete` (PUT)

**Notifications Sent:**
- ✅ **To User**: "✅ Trip Completed - Thank you for riding with us! Total fare: ₹[Amount]"
- ✅ **To Admins**: "✅ Booking Completed - Booking [ID] completed. Fare: ₹[Amount]"

**Code Location:** `app/api/bookings/[id]/complete/route.ts`

```typescript
await notifyBookingCompleted({
  bookingId: booking._id.toString(),
  userId: booking.userId,
  totalPrice: finalAmount || booking.totalPrice,
});
```

---

### 5. **Booking Deleted**

**Triggered:** When admin deletes booking via `/api/bookings/[id]` (DELETE)

**Notifications Sent:**
- ✅ **To User**: "❌ Booking Cancelled - Booking has been cancelled and removed"

**Code Location:** `app/api/bookings/[id]/route.ts`

```typescript
await notifyBookingCancelled({
  bookingId: id,
  userId: booking.userId,
  userName: booking.userName,
  cancelledBy: 'admin',
  reason: 'Booking has been cancelled and removed',
});
```

---

## Notification Service API

### Location
`lib/notification-service.ts`

### Core Functions

#### 1. `sendNotificationToUser(userId, notification)`
Sends notification to a specific user by their userId.

```typescript
await sendNotificationToUser(userId, {
  title: 'Notification Title',
  body: 'Notification message',
  data: { key: 'value' },
  url: '/profile',
});
```

#### 2. `sendNotificationToAdmins(notification)`
Sends notification to all admin users with FCM tokens.

```typescript
await sendNotificationToAdmins({
  title: 'Admin Notification',
  body: 'Message for admins',
  data: { bookingId: '123' },
  url: '/admin/bookings/123',
});
```

#### 3. Booking Event Functions

- `notifyNewBooking(bookingData)` - New booking created
- `notifyBookingConfirmed(bookingData)` - Booking confirmed
- `notifyDriverAssigned(bookingData)` - Driver assigned
- `notifyBookingCompleted(bookingData)` - Trip completed
- `notifyBookingCancelled(bookingData)` - Booking cancelled
- `notifyBookingStatusChange(bookingData)` - Status changed
- `notifyPickupReminder(bookingData)` - Pickup reminder (future use)

---

## Notification Payload Structure

```typescript
{
  title: string,              // Notification title
  body: string,               // Notification message
  data?: {                    // Custom data
    type: string,             // Event type
    bookingId: string,        // Booking ID
    ...                       // Other relevant data
  },
  url?: string,               // Deep link URL
  icon?: string,              // Notification icon
  badge?: string,             // Badge icon
}
```

---

## User Experience

### For Customers:

1. **Books a Cab**
   - Immediately receives confirmation notification
   - Can click to view booking details

2. **Admin Confirms**
   - Receives confirmation notification
   - Knows booking is being processed

3. **Driver Assigned**
   - Receives driver details
   - Can contact driver directly

4. **Trip Completed**
   - Receives completion notification
   - Can review trip details

### For Admins:

1. **New Booking**
   - Instant notification when user books
   - Can click to view and process booking

2. **Booking Completed**
   - Notified when trip is completed
   - Can track revenue and statistics

3. **User Cancellations**
   - Notified when user cancels
   - Can follow up if needed

---

## Implementation Details

### Prerequisites

1. **User FCM Token**
   - User must be logged in
   - Must have granted notification permission
   - FCM token saved in user profile

2. **Admin Users**
   - Users with `role: 'admin'`
   - Must have FCM tokens registered

### Database Schema

**User Model** (`models/User.ts`):
```typescript
{
  _id: ObjectId,
  email: string,
  name: string,
  role: 'user' | 'admin',
  fcmToken: string,  // ← Firebase Cloud Messaging token
  ...
}
```

### Notification Data

Each notification includes:
- **Type**: Event type (new_booking, driver_assigned, etc.)
- **Booking ID**: Reference to the booking
- **Deep Link**: URL to open in app
- **Custom Data**: Event-specific information

---

## Testing Notifications

### 1. Test User Notifications

```bash
# Create a booking (as user)
POST /api/bookings
{
  "userId": "user_id",
  "userName": "John Doe",
  "pickupLocation": {...},
  "destinationLocation": {...},
  "carType": "Swift Dzire",
  "totalPrice": 500,
  ...
}

# Expected: User receives confirmation
# Expected: Admins receive new booking alert
```

### 2. Test Status Change

```bash
# Update booking status (as admin)
PUT /api/bookings/[bookingId]
{
  "status": "confirmed"
}

# Expected: User receives confirmation notification
```

### 3. Test Driver Assignment

```bash
# Assign driver (as admin)
POST /api/bookings/[bookingId]/assign-driver
{
  "driverId": "driver_id"
}

# Expected: User receives driver details notification
```

### 4. Test Completion

```bash
# Complete booking (as admin)
PUT /api/bookings/[bookingId]/complete
{
  "actualDistance": 45,
  "finalAmount": 550
}

# Expected: User receives completion notification
# Expected: Admins receive completion notification
```

---

## Monitoring & Logs

### Console Logs

All notification attempts are logged:

```
📱 Sending push notifications...
  → Notification to user: user_id
  → Notification to 2 admin(s)
✅ Push notifications sent successfully
```

Or if failed:
```
❌ Push notification failed: [error message]
```

### Check Logs

```bash
# View server logs
pnpm dev

# Look for notification-related logs:
# - "📱 Sending..."
# - "✅ ... sent successfully"
# - "❌ ... failed"
```

---

## Production Setup

### Firebase Admin SDK

For production, you need to implement Firebase Admin SDK:

1. **Install Firebase Admin**
   ```bash
   pnpm add firebase-admin
   ```

2. **Initialize Admin SDK**
   ```typescript
   // lib/firebase-admin.ts
   import admin from 'firebase-admin';
   
   if (!admin.apps.length) {
     admin.initializeApp({
       credential: admin.credential.cert({
         projectId: process.env.FIREBASE_PROJECT_ID,
         clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
         privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
       }),
     });
   }
   
   export const messaging = admin.messaging();
   ```

3. **Update Notification Service**
   ```typescript
   // In lib/notification-service.ts
   import { messaging } from './firebase-admin';
   
   await messaging.send({
     token: user.fcmToken,
     notification: {
       title: notification.title,
       body: notification.body,
     },
     data: notification.data || {},
     webpush: {
       fcmOptions: {
         link: notification.url || '/',
       },
     },
   });
   ```

4. **Environment Variables**
   ```env
   FIREBASE_PROJECT_ID=your-project-id
   FIREBASE_CLIENT_EMAIL=your-client-email
   FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n..."
   ```

---

## Troubleshooting

### Notifications Not Received

1. **Check User FCM Token**
   ```typescript
   // In MongoDB
   db.users.findOne({ _id: userId }, { fcmToken: 1 })
   ```

2. **Check Console Logs**
   - Look for "📱 Sending..." messages
   - Check for error messages

3. **Verify Notification Permission**
   - User must have granted permission
   - Check browser settings

4. **Test with Firebase Console**
   - Use Firebase Console to send test notification
   - Verify token is valid

### Admin Notifications Not Working

1. **Check Admin Users**
   ```typescript
   db.users.find({ role: 'admin', fcmToken: { $exists: true } })
   ```

2. **Verify Admin Has FCM Token**
   - Admin must be logged in
   - Must have enabled notifications

---

## Future Enhancements

### Planned Features:

1. **Pickup Reminders**
   - Notify user 30 minutes before pickup
   - Notify user when driver is nearby

2. **Notification Preferences**
   - Let users choose which notifications to receive
   - Email vs Push notification preferences

3. **Rich Notifications**
   - Include booking map
   - Add action buttons (Call Driver, Cancel, etc.)

4. **Notification History**
   - Store notification history in database
   - Let users view past notifications

5. **SMS Fallback**
   - Send SMS if push notification fails
   - Important notifications via SMS

---

## Summary

The notification system provides:
- ✅ Real-time updates for users and admins
- ✅ Automatic notifications for all booking events
- ✅ Deep linking to relevant pages
- ✅ Graceful error handling
- ✅ Console logging for debugging
- ✅ Ready for Firebase Admin SDK integration

All booking events trigger appropriate notifications, keeping everyone informed throughout the booking lifecycle! 🎉
