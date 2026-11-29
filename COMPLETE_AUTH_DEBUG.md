# 🔧 Complete Sign Out & Sign In Test

## ✅ **What I Just Fixed**

1. **Sign out now clears EVERYTHING:**
   - ✅ localStorage
   - ✅ sessionStorage  
   - ✅ NextAuth cookies

2. **Dashboard fetch includes credentials:**
   - ✅ `credentials: 'include'` for cookies
   - ✅ Better error logging

---

## 🧪 **Complete Test Procedure**

### **Step 1: Clear Everything Manually**
```javascript
// Open browser console (F12) and run:
localStorage.clear();
sessionStorage.clear();
document.cookie.split(";").forEach(c => {
  document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
});
console.log('✅ Cleared everything');
location.reload();
```

### **Step 2: Sign In Fresh**
```
1. Go to /auth
2. Click "Continue with Google"
3. Sign in with your account
4. Should redirect to /dashboard
```

### **Step 3: Check Console Logs**
You should see this sequence:
```
📋 Dashboard: Fetching bookings...
📋 User Bookings API - Session: {
  hasSession: true,
  hasUser: true,
  userId: "67707f9a1234567890abcdef",  ← Must have value!
  userEmail: "user@example.com"
}
✅ Got user ID from session: 67707f9a1234567890abcdef
✅ Found 3 bookings for user 67707f9a1234567890abcdef
📋 Dashboard: Response status: 200
📋 Dashboard: Success! Got bookings: { success: true, data: [...] }
✅ Loaded 3 bookings
```

---

## 🐛 **If Still Getting Error**

### **Check 1: Session Has User ID?**
Look for this in console:
```
📋 User Bookings API - Session: {
  userId: "..."  ← Does this have a value?
}
```

If `userId` is `undefined`:
```
❌ Session doesn't have user ID
→ Need to check auth.ts session callback
```

### **Check 2: Session Exists?**
```javascript
// Run in console:
fetch('/api/auth/session')
  .then(r => r.json())
  .then(s => console.log('Session:', s));
```

Should show:
```javascript
{
  user: {
    id: "67707f9a...",  ← Must have this!
    email: "...",
    name: "...",
    role: "user"
  }
}
```

### **Check 3: Cookies Present?**
```javascript
// Run in console:
console.log('Cookies:', document.cookie);
```

Should show NextAuth cookies like:
```
next-auth.session-token=...
next-auth.csrf-token=...
```

---

## 📊 **Debugging Checklist**

Run these in console (F12) to diagnose:

```javascript
// 1. Check session
fetch('/api/auth/session')
  .then(r => r.json())
  .then(s => {
    console.log('=== SESSION CHECK ===');
    console.log('Has session?', !!s);
    console.log('Has user?', !!s?.user);
    console.log('User ID:', s?.user?.id);
    console.log('User email:', s?.user?.email);
    console.log('Full session:', s);
  });

// 2. Check bookings API
fetch('/api/bookings/user', { credentials: 'include' })
  .then(r => r.json())
  .then(d => {
    console.log('=== BOOKINGS API CHECK ===');
    console.log('Success?', d.success);
    console.log('Error?', d.error);
    console.log('Data:', d);
  });

// 3. Check cookies
console.log('=== COOKIES CHECK ===');
console.log('Cookies:', document.cookie);

// 4. Check storage
console.log('=== STORAGE CHECK ===');
console.log('localStorage:', localStorage);
console.log('sessionStorage:', sessionStorage);
```

---

## ✅ **Expected Results**

### **Session Check:**
```javascript
{
  user: {
    id: "67707f9a1234567890abcdef",  ✅
    email: "user@example.com",  ✅
    name: "User Name",  ✅
    role: "user"  ✅
  }
}
```

### **Bookings API Check:**
```javascript
{
  success: true,  ✅
  data: [...]  ✅
}
```

### **Cookies Check:**
```
next-auth.session-token=...  ✅
next-auth.csrf-token=...  ✅
```

---

## 🔧 **If Session Has No User ID**

This means the JWT token doesn't have the ID. Check `lib/auth.ts`:

```typescript
// JWT callback should have:
async jwt({ token, user }) {
  if (user) {
    token.id = user.id;  // ← Must be here!
    token.role = user.role;
    token.phone = user.phone;
  }
  return token;
}

// Session callback should have:
async session({ session, token }) {
  if (token) {
    session.user.id = token.id || token.sub!;  // ← Must be here!
    session.user.role = token.role as string;
    session.user.phone = token.phone as string;
  }
  return session;
}
```

---

## 🚀 **Complete Reset Procedure**

If nothing works, do a complete reset:

```bash
# 1. Stop dev server (Ctrl+C)

# 2. Clear Next.js cache
rm -rf .next

# 3. Clear browser completely:
# - Open browser console (F12)
# - Run the clear script from Step 1 above

# 4. Restart dev server
pnpm dev

# 5. Go to /auth and sign in fresh
```

---

## 📞 **Share These Results**

After running the debug scripts, share:

1. **Session check output** - Does it have `id`?
2. **Bookings API output** - Success or error?
3. **Cookies** - Are NextAuth cookies present?
4. **Console logs** - What appears when loading dashboard?

This will help identify the exact issue!

---

## 🎯 **Summary**

✅ **Sign out clears everything** (localStorage, sessionStorage, cookies)
✅ **Dashboard includes credentials** in fetch
✅ **Better error logging** to see what's happening

**Run the debug scripts and share the output!** 🔍
