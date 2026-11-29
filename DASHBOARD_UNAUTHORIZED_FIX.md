# 🔧 Dashboard "Unauthorized" Error - Quick Fix

## 🐛 **The Problem**

You're logged in and on the dashboard, but getting:
```json
{
  "success": false,
  "error": "Unauthorized - Please log in"
}
```

From: `http://localhost:3000/api/bookings/user`

---

## 🔍 **What's Happening**

The dashboard is trying to fetch your bookings, but the API can't find your user ID in the session.

This happens because:
1. You signed in BEFORE I fixed the session to include user ID
2. Your old session doesn't have the `id` property
3. API can't find user ID → Returns "Unauthorized"

---

## ✅ **The Fix**

### **Solution: Sign Out and Sign In Again**

You need to create a **fresh session** with the user ID:

1. **Click "Sign Out"** button
2. **Click "Sign In"** button  
3. **Sign in again** (Google or email/password)
4. **Go to dashboard**
5. ✅ **Should work now!**

---

## 🧪 **How to Test**

### **Step 1: Check Console**
1. Open browser console (F12)
2. Look for this log:
```
📋 User Bookings API - Session: {
  hasSession: true,
  hasUser: true,
  userId: undefined,  ← This is the problem!
  userEmail: "user@example.com"
}
❌ No user ID found - unauthorized
```

### **Step 2: Sign Out**
```
1. Click "Sign Out"
2. Console shows: 🚪 Signing out...
3. Redirects to homepage
```

### **Step 3: Sign In Again**
```
1. Click "Sign In"
2. Go to /auth
3. Sign in with Google or credentials
4. Redirects to /dashboard
```

### **Step 4: Check Console Again**
```
📋 User Bookings API - Session: {
  hasSession: true,
  hasUser: true,
  userId: "67707f9a1234567890abcdef",  ← Now has value!
  userEmail: "user@example.com"
}
✅ Got user ID from session: 67707f9a...
```

---

## 📊 **Expected Behavior**

### **After Fresh Sign-In:**
- ✅ Dashboard loads
- ✅ Bookings display
- ✅ No "Unauthorized" error
- ✅ Console shows user ID

### **Console Logs:**
```
📋 User Bookings API - Session: {
  hasSession: true,
  hasUser: true,
  userId: "67707f9a1234567890abcdef",
  userEmail: "user@example.com"
}
✅ Got user ID from session: 67707f9a1234567890abcdef
```

---

## ⚠️ **Why This Happened**

### **Timeline:**
1. **Earlier:** You signed in → Session created WITHOUT user ID
2. **I fixed:** Session callback to include user ID
3. **Now:** Your OLD session still doesn't have user ID
4. **Solution:** Create NEW session by signing in again

### **The Fix in Code:**
```typescript
// lib/auth.ts - Session callback
async session({ session, token }) {
  if (token) {
    session.user.id = token.id || token.sub!;  // ← This was added
    session.user.role = token.role as string;
    session.user.phone = token.phone as string;
  }
  return session;
}
```

Old sessions don't have this → Need to sign in again!

---

## 🎯 **Quick Checklist**

- [ ] Signed out completely
- [ ] Signed in again (fresh session)
- [ ] Went to dashboard
- [ ] Console shows user ID
- [ ] Bookings load successfully
- [ ] No "Unauthorized" error

---

## 💡 **Pro Tip**

**Always sign out and sign in again after auth system changes!**

This ensures you have a fresh session with all the latest properties.

---

## 🚀 **Summary**

**Problem:** Old session doesn't have user ID
**Solution:** Sign out and sign in again
**Result:** Fresh session with user ID → Dashboard works!

**Just sign out and sign in again, and everything will work!** 🎉

---

## 📞 **If Still Not Working**

After signing out and signing in again, check console for:

```
📋 User Bookings API - Session: { ... }
```

Share what you see:
- Does it have `userId`?
- Is `userId` undefined or has a value?
- Any errors?

This will help identify the issue!
