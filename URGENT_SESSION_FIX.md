# 🚨 URGENT FIX - Session Not Working

## ⚠️ **The Problem**

Your session doesn't have the user ID because:
1. The dev server is using OLD code
2. Your browser has OLD session cookies

---

## ✅ **COMPLETE FIX - Do This NOW**

### **Step 1: Stop Dev Server**
```bash
# In terminal where dev server is running
# Press: Ctrl+C (Windows) or Cmd+C (Mac)
```

### **Step 2: Clear Browser COMPLETELY**
Open browser console (F12) and paste this:
```javascript
// Clear EVERYTHING
localStorage.clear();
sessionStorage.clear();

// Clear ALL cookies
document.cookie.split(";").forEach(function(c) { 
  document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"); 
});

console.log('✅ Cleared everything!');
alert('Cleared! Now close this tab and restart dev server.');
```

### **Step 3: Restart Dev Server**
```bash
# In terminal
pnpm dev
```

### **Step 4: Open Fresh Browser Tab**
```
1. Open NEW tab (or close and reopen browser)
2. Go to: http://localhost:3000/auth
3. Click "Continue with Google"
4. Sign in
5. Should redirect to /dashboard
```

---

## 🧪 **Verify It's Working**

After signing in, open console (F12) and run:
```javascript
fetch('/api/auth/session')
  .then(r => r.json())
  .then(s => {
    console.log('=== SESSION CHECK ===');
    console.log('User ID:', s?.user?.id);
    console.log('Has ID?', !!s?.user?.id);
    if (s?.user?.id) {
      console.log('✅ SESSION HAS USER ID - WORKING!');
    } else {
      console.log('❌ SESSION MISSING USER ID - NOT WORKING!');
    }
  });
```

**Expected output:**
```
=== SESSION CHECK ===
User ID: 67707f9a1234567890abcdef
Has ID? true
✅ SESSION HAS USER ID - WORKING!
```

---

## 🔍 **If Still Not Working**

### **Check 1: Did you restart dev server?**
```bash
# Make sure you stopped and restarted
# Not just saved files
```

### **Check 2: Did you clear cookies?**
```javascript
// Run in console:
console.log('Cookies:', document.cookie);
// Should NOT show old next-auth cookies
```

### **Check 3: Is it a fresh sign-in?**
```
- Did you sign OUT first?
- Did you clear cookies?
- Did you sign IN again?
```

---

## 📊 **Debug Output**

Run this AFTER signing in:
```javascript
console.log('=== COMPLETE DEBUG ===');

// 1. Session
fetch('/api/auth/session')
  .then(r => r.json())
  .then(s => {
    console.log('1. Session:', s);
    console.log('   User ID:', s?.user?.id);
  });

// 2. Bookings
fetch('/api/bookings/user', { credentials: 'include' })
  .then(r => r.json())
  .then(d => {
    console.log('2. Bookings:', d);
  });

// 3. Notifications
fetch('/api/notifications/unread-count', { credentials: 'include' })
  .then(r => r.json())
  .then(d => {
    console.log('3. Notifications:', d);
  });
```

---

## ⚡ **Quick Checklist**

- [ ] Stopped dev server (Ctrl+C)
- [ ] Cleared browser (ran clear script)
- [ ] Restarted dev server (pnpm dev)
- [ ] Opened fresh tab
- [ ] Went to /auth
- [ ] Signed in with Google
- [ ] Redirected to /dashboard
- [ ] Ran session check script
- [ ] Session has user ID

---

## 🎯 **Why This is Necessary**

### **The Issue:**
1. I updated `lib/auth.ts` to add user ID to session
2. But dev server was already running with OLD code
3. Your browser had OLD session cookies without user ID
4. Need to restart server (NEW code) + clear cookies (NEW session)

### **The Fix:**
1. Restart server → Loads NEW code
2. Clear cookies → Removes OLD session
3. Sign in again → Creates NEW session with user ID
4. Everything works!

---

## 🚀 **DO THIS NOW**

```
1. Stop dev server (Ctrl+C)
2. Clear browser (run clear script)
3. Restart dev server (pnpm dev)
4. Sign in fresh
5. Check session has user ID
```

**This WILL fix it!** 🎉
