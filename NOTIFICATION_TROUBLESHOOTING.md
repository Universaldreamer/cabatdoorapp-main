# 🔔 Notification System - Troubleshooting Guide

## ✅ **FIXED: Admin Notifications Now Saving to Database**

The notification system has been updated to save notifications for admins even if they don't have FCM tokens.

---

## 🐛 **Current Issues & Solutions**

### **Issue 1: JWT Session Errors**
```
[next-auth][error][JWT_SESSION_ERROR] decryption operation failed
```

**Cause:** The `NEXTAUTH_SECRET` environment variable has changed or is missing.

**Solution:**
1. Check your `.env` file
2. Make sure `NEXTAUTH_SECRET` is set to a consistent value
3. If you changed it, clear your browser cookies or sign out and sign in again

**Quick Fix:**
```bash
# Generate a new secret
openssl rand -base64 32

# Add to .env
NEXTAUTH_SECRET=your-generated-secret-here
```

Then restart your dev server:
```bash
# Stop the server (Ctrl+C)
# Start again
pnpm dev
```

---

### **Issue 2: Admin Not Seeing Notifications in Bell Icon**

**Cause:** Admin panel uses token-based auth (localStorage), but notification bell requires NextAuth session.

**Current Behavior:**
- ✅ Notifications ARE being saved to database for admins
- ✅ You can see in console: "✅ Notification saved for admin: Admin Name"
- ❌ But bell icon shows 401 errors because admin isn't logged in via NextAuth

**Solutions:**

#### **Option A: Admin Login via Google (Recommended)**
1. Admin should log in using "Continue with Google" button
2. This creates a NextAuth session
3. Bell icon will work immediately
4. Notifications will appear

#### **Option B: Check Database Directly**
Notifications ARE being saved! Check MongoDB:
```javascript
// In MongoDB
db.notifications.find({ userId: "admin_user_id" }).sort({ createdAt: -1 })
```

You'll see all notifications saved there.

---

## 📊 **What's Working**

### **✅ Backend Notifications:**
- User books cab → Notification saved to DB for user ✅
- User books cab → Notification saved to DB for ALL admins ✅
- Admin confirms → Notification saved to DB for user ✅
- Driver assigned → Notification saved to DB for user ✅
- Booking completed → Notifications saved to DB for user & admins ✅

### **✅ Frontend (for NextAuth users):**
- Bell icon shows unread count ✅
- Click bell → Dropdown opens ✅
- Notifications list displays ✅
- Mark as read works ✅
- Delete notifications works ✅

### **❌ Frontend (for token-based auth):**
- Bell icon shows 401 errors ❌
- Cannot fetch notifications ❌
- Need to use NextAuth login ❌

---

## 🧪 **Testing the Fix**

### **Test 1: Check Console Logs**
When a user books a cab, you should see:
```
📱 Sending push notifications...
📱 Sending notification to 2 admin(s): { title: '🚗 New Booking Request', ... }
  ✅ Notification saved for admin: Admin Name (admin@example.com)
  ⚠️ Admin Admin Name has no FCM token (notification saved to DB only)
  ✅ Notification saved for admin: Another Admin (admin2@example.com)
  ⚠️ Admin Another Admin has no FCM token (notification saved to DB only)
✅ Successfully sent 2 notifications to admins
✅ Notification saved to database (for user)
✅ Push notifications sent successfully
```

### **Test 2: Check MongoDB**
```javascript
// Check notifications collection
db.notifications.find().sort({ createdAt: -1 }).limit(10)

// You should see notifications for both users and admins
```

### **Test 3: Admin Login via NextAuth**
1. Go to `/auth`
2. Click "Continue with Google"
3. Sign in with admin Google account
4. Go to `/admin`
5. Bell icon should now work!
6. Click bell → See all notifications

---

## 🔧 **Permanent Fix for Admin Panel**

To make the bell icon work with token-based auth, you would need to:

1. **Update notification API routes** to accept both NextAuth sessions AND token-based auth
2. **Modify NotificationBell component** to work with localStorage tokens

**Quick implementation:**

```typescript
// In app/api/notifications/list/route.ts
export async function GET(req: NextRequest) {
  try {
    // Try NextAuth session first
    const session = await getServerSession(authOptions);
    let userId = session?.user?.id;

    // If no session, try token-based auth
    if (!userId) {
      const token = req.headers.get('authorization')?.replace('Bearer ', '');
      if (token) {
        const decoded = jwt.verify(token, process.env.JWT_SECRET!);
        userId = decoded.userId;
      }
    }

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // ... rest of the code
  }
}
```

---

## 📝 **Summary**

### **What's Fixed:**
✅ Notifications now save to database for ALL admins
✅ Console logs show successful notification creation
✅ Both users and admins get notifications in DB

### **What Still Needs Work:**
⚠️ Admin bell icon requires NextAuth login
⚠️ JWT session errors need NEXTAUTH_SECRET fix

### **Immediate Action:**
1. **Fix NEXTAUTH_SECRET** in `.env`
2. **Restart dev server**
3. **Admin should login via Google** to see notifications in bell icon
4. **Check MongoDB** to verify notifications are being saved

---

## 🎯 **Verification Steps**

1. **User books a cab**
   - Check console for "✅ Notification saved for admin"
   - Check MongoDB for new notification documents
   - User should see notification in their bell icon

2. **Admin checks notifications**
   - If logged in via NextAuth: Bell icon works ✅
   - If logged in via token: Check MongoDB directly ✅
   - Notifications ARE there, just need proper auth to display

---

## 📞 **Quick Checklist**

- [ ] `.env` has `NEXTAUTH_SECRET` set
- [ ] Dev server restarted after `.env` changes
- [ ] User can book a cab successfully
- [ ] Console shows "✅ Notification saved for admin"
- [ ] MongoDB has notification documents
- [ ] Admin logged in via Google (for bell icon to work)
- [ ] Bell icon shows notifications

**The notification system is working! Admins just need to use NextAuth login to see the bell icon.** 🎉
