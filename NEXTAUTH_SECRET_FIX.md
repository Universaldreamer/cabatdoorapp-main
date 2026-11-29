# 🚨 CRITICAL FIX - Missing NEXTAUTH_SECRET

## ❌ **The Problem**

Your server logs show:
```
[next-auth][warn][NO_SECRET]
[next-auth][error][JWT_SESSION_ERROR] decryption operation failed
```

**The `NEXTAUTH_SECRET` is missing from your `.env` file!**

---

## ✅ **THE FIX**

### **Step 1: Generate a Secret**

Run this in PowerShell:
```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

This will output something like:
```
Xj8K9mP2nQ5vR7tY1wZ3aB4cD6eF8gH0iJ2kL4mN6oP8qR0sT2uV4wX6yZ8aB0c=
```

### **Step 2: Add to .env File**

Open `c:\Data\cabdoor\.env` and add:
```
NEXTAUTH_SECRET=Xj8K9mP2nQ5vR7tY1wZ3aB4cD6eF8gH0iJ2kL4mN6oP8qR0sT2uV4wX6yZ8aB0c=
```

**Replace the value with YOUR generated secret!**

### **Step 3: Restart Dev Server**

```bash
# Stop server (Ctrl+C)
# Start again:
pnpm dev
```

### **Step 4: Clear Browser & Sign In**

```javascript
// In browser console (F12):
localStorage.clear();
sessionStorage.clear();
document.cookie.split(";").forEach(c => {
  document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
});
location.reload();
```

Then sign in again!

---

## 📝 **Your .env File Should Have:**

```env
# MongoDB
MONGODB_URI=your_mongodb_uri

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=Xj8K9mP2nQ5vR7tY1wZ3aB4cD6eF8gH0iJ2kL4mN6oP8qR0sT2uV4wX6yZ8aB0c=

# Google OAuth (if using)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Firebase (if using)
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_key
# ... other Firebase config
```

---

## ⚠️ **Why This Happened**

NextAuth uses `NEXTAUTH_SECRET` to encrypt/decrypt JWT tokens. Without it:
- ❌ Can't create sessions
- ❌ Can't decrypt existing sessions
- ❌ Everything returns "Unauthorized"

---

## 🎯 **After Adding Secret**

You should see in server logs:
```
✅ User found: { id: '...', email: '...', role: 'user' }
✅ Password valid
✅ Returning user object: { id: '...', ... }
```

And NO MORE:
```
❌ [next-auth][warn][NO_SECRET]
❌ [next-auth][error][JWT_SESSION_ERROR] decryption operation failed
```

---

## 🚀 **Complete Steps**

1. Generate secret: `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`
2. Add to `.env`: `NEXTAUTH_SECRET=your_generated_secret`
3. Restart server: `pnpm dev`
4. Clear browser (run clear script)
5. Sign in again
6. ✅ Should work!

---

**This is THE issue! Add the secret and everything will work!** 🎉
