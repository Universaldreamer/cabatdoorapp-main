# 🔧 Notification System - Quick Fix Guide

## ✅ **What I Just Fixed**

I've updated the notification system to properly handle user sessions. Here's what changed:

---

## 🔧 **Changes Made**

### **1. Updated `lib/auth.ts`**
Added user ID to JWT token:
```typescript
async jwt({ token, user }) {
  if (user) {
    token.id = user.id;  // ← ADDED THIS
    token.role = user.role;
    token.phone = user.phone;
  }
  return token;
},
async session({ session, token }) {
  if (token) {
    session.user.id = token.id || token.sub!;  // ← UPDATED THIS
    session.user.role = token.role as string;
    session.user.phone = token.phone as string;
  }
  return session;
},
```

### **2. Updated Notification API Routes**
Added better error handling and logging:
- `app/api/notifications/list/route.ts`
- `app/api/notifications/unread-count/route.ts`

Now they properly extract user ID from session and log debug info.

---

## 🧪 **How to Test**

### **Step 1: Clear Your Session**
```bash
# In browser console (F12)
localStorage.clear();
sessionStorage.clear();
# Then refresh page
```

### **Step 2: Sign Out and Sign In Again**
1. Click "Sign Out" button
2. Go to `/auth`
3. Sign in with Google or email/password
4. This creates a fresh session with the new user ID

### **Step 3: Check Console Logs**
When you visit a page with the notification bell, you should see:
```
📋 Notification List API - Session: {
  hasSession: true,
  hasUser: true,
  userId: "67707f9a1234567890abcdef",  ← Should have a value!
  userEmail: "user@example.com"
}
🔍 Fetching notifications with query: { userId: "67707f9a..." }
✅ Found 2 notifications for user 67707f9a...
```

### **Step 4: Test Notification Bell**
1. Look at top-right corner
2. Bell icon should be visible
3. If there are notifications, badge shows count
4. Click bell → Dropdown opens
5. Notifications display

---

## 🐛 **If Still Not Working**

### **Issue: Bell icon not showing**
**Check:**
- Are you logged in?
- Is the session valid?
- Check browser console for errors

**Fix:**
```bash
# Sign out and sign in again
# This refreshes the session
```

### **Issue: 401 Unauthorized errors**
**Check console for:**
```
❌ No session or user found
# OR
❌ No user ID in session
```

**Fix:**
1. Sign out completely
2. Clear browser cache/cookies
3. Sign in again
4. Session should now have user ID

### **Issue: No notifications showing**
**Check:**
1. Are notifications in database?
```javascript
// In MongoDB
db.notifications.find().sort({ createdAt: -1 })
```

2. Check console logs:
```
✅ Found 0 notifications for user...  ← If 0, no notifications exist
```

**Fix:**
- Create a test booking
- Check if notification is created in database
- Check console for "✅ Notification saved for admin"

---

## 📊 **Expected Console Output**

### **When Page Loads:**
```
📋 Notification List API - Session: { hasSession: true, hasUser: true, userId: "..." }
🔍 Fetching notifications with query: { userId: "..." }
✅ Found 2 notifications for user ...
```

### **When Bell Icon Loads:**
```
🔢 Unread Count API - Session: { hasSession: true, hasUser: true, userId: "..." }
✅ Unread count for user ...: 2
```

### **When User Books Cab:**
```
📱 Sending notification to 2 admin(s): { title: '🚗 New Booking Request', ... }
  ✅ Notification saved for admin: Admin Name (admin@example.com)
  ⚠️ Admin Admin Name has no FCM token (notification saved to DB only)
✅ Successfully sent 2 notifications to admins
✅ Notification saved to database (for user)
```

---

## ✅ **Checklist**

- [ ] Signed out and signed in again
- [ ] Cleared browser cache/cookies
- [ ] Session has user ID (check console)
- [ ] Notification API returns 200 (not 401)
- [ ] Console shows "✅ Found X notifications"
- [ ] Bell icon is visible
- [ ] Badge shows correct count
- [ ] Dropdown opens when clicked
- [ ] Notifications display in list

---

## 🎯 **Quick Test Script**

Run this in browser console to check session:
```javascript
// Check if session has user ID
fetch('/api/auth/session')
  .then(r => r.json())
  .then(session => {
    console.log('Session:', session);
    console.log('Has user ID?', !!session?.user?.id);
    console.log('User ID:', session?.user?.id);
  });

// Check notifications
fetch('/api/notifications/list')
  .then(r => r.json())
  .then(data => {
    console.log('Notifications:', data);
    console.log('Count:', data.notifications?.length);
  });

// Check unread count
fetch('/api/notifications/unread-count')
  .then(r => r.json())
  .then(data => {
    console.log('Unread count:', data.count);
  });
```

---

## 🚀 **Summary**

### **What Should Work Now:**
✅ User ID properly stored in session
✅ Notification APIs can access user ID
✅ Bell icon shows for logged-in users
✅ Notifications fetch correctly
✅ Unread count displays
✅ Dropdown shows notification list

### **If It Doesn't Work:**
1. **Sign out completely**
2. **Clear browser data**
3. **Sign in again**
4. **Check console logs**
5. **Run test script above**

**The notification system should now work!** 🎉

---

## 📞 **Still Having Issues?**

Share the console output from:
1. Page load
2. Clicking bell icon
3. The test script above

This will help identify the exact issue!
