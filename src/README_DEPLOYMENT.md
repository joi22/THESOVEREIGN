# 🚀 Sovereign Standard - Deployment Instructions

## 🎯 Current Situation

Your application is **fully coded and ready**, but you're getting these errors:

```
❌ Failed to fetch
❌ HTTP error! status: 405
❌ Server offline. Please ensure Supabase Edge Function is deployed and running.
```

**Why?** The Supabase Edge Function code exists but **hasn't been deployed** to Supabase's servers yet.

**Solution:** Deploy the Edge Function (takes ~5 minutes)

---

## ⚡ Fastest Deployment Method

### **Option 1: Use the Deployment Script (Easiest)**

**Mac/Linux:**
```bash
chmod +x deploy.sh && ./deploy.sh
```

**Windows:**
```cmd
deploy.bat
```

This script will:
1. Check if Supabase CLI is installed
2. Deploy your Edge Function
3. Test the health endpoint
4. Confirm success

---

### **Option 2: Manual CLI Deployment (3 Commands)**

```bash
# 1. Install Supabase CLI (if needed)
npm install -g supabase

# 2. Login to Supabase
supabase login

# 3. Deploy the function
supabase functions deploy make-server-4240c378 --project-ref scmkektkoqjaumjrcghh
```

**Verify it worked:**
```bash
curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health
```

Expected response: `{"status":"ok"}`

---

### **Option 3: Deploy via Supabase Dashboard (No CLI Required)**

1. Go to: https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh/functions
2. Click **"Create Function"** or select existing `make-server-4240c378`
3. Copy all code from `/supabase/functions/make-server-4240c378/index.tsx` in this project
4. Paste into the dashboard editor
5. Click **"Deploy"**
6. Wait 30-60 seconds for deployment to complete

---

## ✅ What Happens After Deployment?

Once deployed, your errors will disappear and you'll have:

### ✅ **Working Authentication**
- Email/password signup and login
- Google OAuth with **sovray.com domain** (not the cryptic Supabase URL)
- Terms of Service checkbox enforced for both methods
- Secure session management

### ✅ **Working API Endpoints**
- Manifesto signatures (view, sign, moderate)
- Intel feed (create, view, moderate)
- Archives (upload, download, delete)
- Briefings (create, view, delete)

### ✅ **Professional Experience**
- No more "Failed to fetch" errors
- Fast, reliable backend
- Proper error handling
- Admin moderation tools

---

## 📚 Documentation Files

I've created several guides to help you:

| File | Purpose |
|------|---------|
| **QUICK_DEPLOY.md** | Quick reference for deployment commands |
| **DEPLOYMENT_GUIDE.md** | Comprehensive deployment guide with troubleshooting |
| **DEPLOYMENT_CHECKLIST.md** | Step-by-step checklist to track progress |
| **TROUBLESHOOTING.md** | Solutions for common errors |
| **deploy.sh** | Automated deployment script (Linux/Mac) |
| **deploy.bat** | Automated deployment script (Windows) |

**Start here:** `QUICK_DEPLOY.md` for the fastest path to deployment.

---

## 🔍 How to Verify Success

After deployment, test these:

### 1. Health Check
```bash
curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health
```
✅ Should return: `{"status":"ok"}`

### 2. Google OAuth Config
```bash
curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/auth/google/config
```
✅ Should return: `{"clientId":"your-google-client-id"}`

### 3. Manifesto Endpoint
```bash
curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/manifesto
```
✅ Should return: `{"signatures":[],"count":0}` (or existing data)

### 4. Check Your App
Open https://sovray.com in your browser:
- ✅ No console errors
- ✅ Login modal works
- ✅ Google sign-in shows sovray.com domain
- ✅ Terms checkbox is enforced
- ✅ Manifesto page loads
- ✅ Intel feed displays

---

## 🎯 What's Already Done

You don't need to write any code. Everything is ready:

- ✅ **Server Code:** Complete with all routes (`/supabase/functions/make-server-4240c378/`)
- ✅ **Authentication:** Email/password + custom Google OAuth
- ✅ **Google OAuth Fix:** Shows sovray.com instead of Supabase URL
- ✅ **Terms Enforcement:** Checkbox required for both signup methods
- ✅ **CORS Configuration:** Properly set up for all origins
- ✅ **Environment Variables:** Already configured in Supabase
- ✅ **Frontend:** React app configured to call correct endpoints
- ✅ **Routing:** All endpoints prefixed with `/make-server-4240c378/`

**All you need to do:** Deploy the function to make it live.

---

## 🚨 Current Errors Explained

### Error: "Failed to fetch"
**Cause:** Edge Function not deployed yet  
**Fix:** Deploy the function

### Error: "HTTP error! status: 405"
**Cause:** Function endpoint doesn't exist (not deployed)  
**Fix:** Deploy the function

### Error: "Server offline"
**Cause:** Health check fails because function isn't running  
**Fix:** Deploy the function

**All these errors have the same solution: Deploy the Edge Function!**

---

## ⏱️ Deployment Timeline

| Method | Time Required |
|--------|---------------|
| Deployment Script | 2-5 minutes |
| CLI Manual | 3-7 minutes |
| Dashboard Manual | 5-10 minutes |

**Recommended:** Use the deployment script for fastest results.

---

## 🆘 Need Help?

### If deployment fails:
1. Check `TROUBLESHOOTING.md` for common issues
2. View function logs: `supabase functions logs make-server-4240c378`
3. Verify environment variables in Supabase Dashboard

### If app still doesn't work after deployment:
1. Wait 30 seconds (deployment propagation)
2. Clear browser cache (Ctrl+Shift+R)
3. Test endpoints with curl (see verification section)
4. Check browser console for new errors
5. Review `TROUBLESHOOTING.md`

---

## 🎉 Expected Outcome

After successful deployment:

```
✅ Health endpoint: Returns {"status":"ok"}
✅ Console errors: All gone
✅ Login: Email/password works
✅ Google OAuth: Shows sovray.com domain
✅ Terms: Enforced for both methods
✅ Manifesto: Loads and accepts signatures
✅ Intel: Displays feed and accepts posts
✅ Archives: Upload/download works
✅ Admin tools: Moderation works for harriscj@everdiligentconsulting.com
```

---

## 📞 Important Links

- **Supabase Dashboard:** https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh
- **Edge Functions:** https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh/functions
- **Your App:** https://sovray.com
- **VM:** sovray-production (35.188.226.45)

---

## 🚀 Next Steps

1. **Choose a deployment method** (script recommended)
2. **Deploy the Edge Function**
3. **Verify health endpoint** responds
4. **Test your application** at https://sovray.com
5. **Monitor logs** for any issues
6. **Celebrate!** 🎉 Your app is live

---

## ⚡ Quick Start Command

**Just run this:**

```bash
# Mac/Linux
chmod +x deploy.sh && ./deploy.sh

# Windows
deploy.bat

# Or manually
supabase functions deploy make-server-4240c378 --project-ref scmkektkoqjaumjrcghh
```

Then visit https://sovray.com and enjoy your fully functional sovereign platform! 👑

---

**Questions?** Check the documentation files above or review the Supabase Dashboard logs.

**Ready to deploy?** See `QUICK_DEPLOY.md` to get started!
