# 🔍 Admin Redirect Issue - Debug Guide

## 📊 **What I See**

From your logs:
```
✅ NextAuth sign in successful
Session after sign in: {user: {…}, expires: '2026-01-27T18:01:19.436Z'}
Redirecting admin to /admin
```

Sign-in is working, but admin page isn't loading.

---

## 🧪 **Debug Steps**

### **Step 1: Try to Access Admin Page**

1. After signing in as admin, manually go to: `http://localhost:3000/admin`
2. Open browser console (F12)
3. Look for these logs:

```
🔐 Admin Page - Auth Status: authenticated
🔐 Admin Page - Session: { user: {...}, expires: '...' }
🔐 Admin Page - User Role: admin
✅ Authenticated, checking role: admin
✅ Admin access granted
```

---

## 🐛 **Possible Issues**

### **Issue 1: Session Doesn't Have Role**

If you see:
```
🔐 Admin Page - User Role: undefined
❌ Not admin, redirecting to /
```

**Solution:** The session doesn't have the role. You need to sign out and sign in again with the new `NEXTAUTH_SECRET`.

### **Issue 2: Still Loading**

If you see:
```
🔐 Admin Page - Auth Status: loading
```

**Solution:** Session is still loading. Wait a moment and refresh.

### **Issue 3: Not Authenticated**

If you see:
```
🔐 Admin Page - Auth Status: unauthenticated
❌ Not authenticated, redirecting to /auth
```

**Solution:** Session expired or not created. Sign in again.

---

## ✅ **Complete Fix**

### **Step 1: Clear Everything**

```javascript
// In browser console (F12):
localStorage.clear();
sessionStorage.clear();
document.cookie.split(";").forEach(c => {
  document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
});
location.reload();
```

### **Step 2: Sign In as Admin**

1. Go to `/auth`
2. Sign in with admin credentials
3. Watch browser console for redirect logs

### **Step 3: Check Admin Page**

1. Should auto-redirect to `/admin`
2. If not, manually go to `/admin`
3. Check console logs

---

## 📊 **Expected Flow**

### **Sign In:**
```
🔐 Attempting sign in with identifier: admin@cabbook.com
✅ NextAuth sign in successful
Session after sign in: { user: { role: 'admin', ... } }
Redirecting admin to /admin
```

### **Admin Page:**
```
🔐 Admin Page - Auth Status: authenticated
🔐 Admin Page - Session: { user: { role: 'admin', ... } }
🔐 Admin Page - User Role: admin
✅ Authenticated, checking role: admin
✅ Admin access granted
```

---

## 🎯 **What to Share**

After trying to access `/admin`, share:

1. **Browser console logs** - What appears when you go to `/admin`?
2. **Does it redirect?** - Where does it redirect to?
3. **Any alerts?** - Do you see "Access denied" alert?

---

## 💡 **Quick Test**

Run this in browser console after signing in:
```javascript
// Check session
fetch('/api/auth/session')
  .then(r => r.json())
  .then(s => {
    console.log('=== SESSION CHECK ===');
    console.log('User:', s?.user);
    console.log('Role:', s?.user?.role);
    console.log('Is Admin?', s?.user?.role === 'admin');
  });
```

**Expected:**
```
User: { id: '...', email: 'admin@cabbook.com', role: 'admin', ... }
Role: admin
Is Admin? true
```

---

## 🚀 **Summary**

I've added debug logging to the admin page. Now:
1. Try to access `/admin` after signing in
2. Check browser console
3. Share what logs appear

This will show exactly why the redirect isn't working!
