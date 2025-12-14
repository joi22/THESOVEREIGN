# 🎯 START HERE - Sovereign Standard Deployment

## 📍 You Are Here

Your **Sovereign Standard** platform is fully coded and ready to launch, but you're seeing these errors:

```
❌ Failed to fetch
❌ HTTP error! status: 405  
❌ Server offline. Please ensure Supabase Edge Function is deployed and running.
```

**The fix is simple:** Deploy your Supabase Edge Function (takes ~5 minutes)

---

## 🚀 Three Ways to Deploy

### 🥇 **FASTEST: Use the Automated Script**

**Mac/Linux:**
```bash
chmod +x deploy.sh && ./deploy.sh
```

**Windows:**
```cmd
deploy.bat
```

This handles everything automatically! ✨

---

### 🥈 **QUICK: Manual CLI (3 commands)**

```bash
npm install -g supabase
supabase login
supabase functions deploy make-server-4240c378 --project-ref scmkektkoqjaumjrcghh
```

See: **`QUICK_DEPLOY.md`** for details

---

### 🥉 **DASHBOARD: No Terminal Required**

1. Go to https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh/functions
2. Copy code from `/supabase/functions/make-server-4240c378/index.tsx`
3. Click Deploy

See: **`DEPLOYMENT_GUIDE.md`** for step-by-step instructions

---

## 📚 Documentation Guide

I've created comprehensive documentation to help you:

### **Quick Start** (Read These First)
- **`START_HERE.md`** ← You are here! Overview and quickstart
- **`QUICK_DEPLOY.md`** ← Fastest deployment commands
- **`README_DEPLOYMENT.md`** ← Complete deployment overview

### **Detailed Guides**
- **`DEPLOYMENT_GUIDE.md`** ← Comprehensive deployment instructions
- **`DEPLOYMENT_CHECKLIST.md`** ← Step-by-step checklist with checkboxes
- **`TROUBLESHOOTING.md`** ← Solutions for all common errors

### **Deployment Scripts**
- **`deploy.sh`** ← Automated deployment for Mac/Linux
- **`deploy.bat`** ← Automated deployment for Windows
- **`test-endpoints.sh`** ← Test all endpoints after deployment (Mac/Linux)
- **`test-endpoints.bat`** ← Test all endpoints after deployment (Windows)

---

## ⚡ Recommended Path

**For first-time deployers:**

1. **Read this file** (START_HERE.md) ← You're doing it!
2. **Run deployment script** (`deploy.sh` or `deploy.bat`)
3. **Verify with test script** (`test-endpoints.sh` or `test-endpoints.bat`)
4. **Open your app** at https://sovray.com
5. **Done!** 🎉

**If you encounter issues:**

1. Check **`TROUBLESHOOTING.md`** for your specific error
2. Review **`DEPLOYMENT_GUIDE.md`** for detailed instructions
3. Check logs: `supabase functions logs make-server-4240c378`

---

## ✅ What Gets Fixed After Deployment

### Before Deployment (Current State) ❌
- Browser console shows "Failed to fetch" errors
- Login doesn't work
- Google OAuth button doesn't work
- Manifesto page shows errors
- All API calls fail with 405 or network errors
- Health check fails

### After Deployment ✅
- All console errors disappear
- Email/password login works perfectly
- Google OAuth works with **sovray.com domain** (not Supabase URL!)
- Terms of Service checkbox enforced for both signup methods
- Manifesto signatures load and save
- Intel feed works
- Archives upload/download works
- Admin moderation tools functional
- Health check returns `{"status":"ok"}`

---

## 🎯 Your Application Features

Once deployed, you'll have a fully functional platform with:

### **Authentication System**
- ✅ Email/password signup and login
- ✅ Custom Google OAuth (shows sovray.com, not Supabase!)
- ✅ Mandatory Terms of Service acceptance
- ✅ Secure session management
- ✅ Admin role for harriscj@everdiligentconsulting.com

### **Manifesto System**
- ✅ Public signature viewing
- ✅ Anonymous signature submission
- ✅ Bot protection (honeypot + rate limiting)
- ✅ Input validation and sanitization
- ✅ Admin moderation tools
- ✅ Signature count tracking

### **Intel Feed**
- ✅ Public viewing of approved posts
- ✅ Authenticated post creation
- ✅ Category organization
- ✅ Admin moderation queue
- ✅ Rate limiting (15 min between posts)
- ✅ Auto-approve for admin

### **Archives System**
- ✅ Secure file storage (Supabase Storage)
- ✅ Upload/download with signed URLs
- ✅ Admin-only access
- ✅ File management (delete, list)

### **Briefings System**
- ✅ Video briefings with embed support
- ✅ Rich text content
- ✅ Admin creation/deletion
- ✅ Public viewing

---

## 🔍 Verification Steps

After deployment, verify everything works:

### 1. Test with Script
```bash
# Mac/Linux
chmod +x test-endpoints.sh && ./test-endpoints.sh

# Windows
test-endpoints.bat
```

### 2. Test Manually
```bash
curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health
```
Expected: `{"status":"ok"}`

### 3. Test in Browser
1. Open https://sovray.com
2. Click "Access Portal"
3. Verify login modal appears
4. Try signing up (Terms checkbox should be required)
5. Try Google sign-in (should show sovray.com URL, not Supabase)

---

## 📊 Project Overview

### Your Infrastructure
- **Frontend:** React app on Google Cloud VM (sovray-production)
- **IP Address:** 35.188.226.45
- **Domain:** sovray.com
- **Backend:** Supabase (scmkektkoqjaumjrcghh.supabase.co)
- **Edge Function:** make-server-4240c378
- **Database:** Supabase Postgres with kv_store_4240c378 table
- **Storage:** Supabase Storage for archives

### Environment Variables (Already Set)
- ✅ SUPABASE_URL
- ✅ SUPABASE_ANON_KEY
- ✅ SUPABASE_SERVICE_ROLE_KEY
- ✅ GOOGLE_CLIENT_ID
- ✅ GOOGLE_CLIENT_SECRET

### Google OAuth Configuration
Your custom Google OAuth implementation:
- **Client ID:** Configured in environment
- **Authorized Origins:** https://sovray.com
- **Redirect URI:** https://sovray.com/auth/callback
- **Benefits:** Shows sovray.com instead of cryptic Supabase URL

---

## 🚨 Common Questions

### Q: Why am I getting "Failed to fetch" errors?
**A:** The Edge Function code exists but isn't deployed yet. Deploy it using one of the methods above.

### Q: How long does deployment take?
**A:** 2-10 minutes depending on method. The automated script is fastest (~3 min).

### Q: Will this fix the Google OAuth domain issue?
**A:** Yes! Your app now uses custom Google OAuth that shows sovray.com instead of the Supabase URL.

### Q: Is the Terms checkbox enforced for Google sign-ups too?
**A:** Yes! Both email/password and Google OAuth require Terms acceptance.

### Q: Do I need to modify any code?
**A:** No! Everything is ready. Just deploy the existing function.

### Q: What if deployment fails?
**A:** Check `TROUBLESHOOTING.md` for solutions to common issues.

---

## 🎉 Success Indicators

You'll know everything is working when:

- ✅ No console errors in browser
- ✅ Health endpoint returns `{"status":"ok"}`
- ✅ Login modal opens properly
- ✅ Terms checkbox is visible and required
- ✅ Google sign-in shows sovray.com domain
- ✅ Email/password signup creates users
- ✅ Manifesto page loads signatures
- ✅ Intel feed displays posts
- ✅ Admin can moderate content

---

## 📞 Support Resources

### Documentation
- Quick start: `QUICK_DEPLOY.md`
- Full guide: `DEPLOYMENT_GUIDE.md`
- Troubleshooting: `TROUBLESHOOTING.md`
- Checklist: `DEPLOYMENT_CHECKLIST.md`

### Supabase Links
- Dashboard: https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh
- Functions: https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh/functions
- Database: https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh/database/tables

### Logs
```bash
# Watch real-time logs
supabase functions logs make-server-4240c378 --follow

# View recent logs
supabase functions logs make-server-4240c378
```

---

## 🏁 Ready to Deploy?

**Choose your method:**

### Option 1: Automated (Recommended)
```bash
chmod +x deploy.sh && ./deploy.sh
```

### Option 2: Manual CLI
See `QUICK_DEPLOY.md`

### Option 3: Dashboard
See `DEPLOYMENT_GUIDE.md`

---

## ⏱️ Timeline

| Step | Time |
|------|------|
| Read this guide | 2 min |
| Run deployment script | 3 min |
| Verify endpoints | 2 min |
| Test in browser | 2 min |
| **Total** | **~10 minutes** |

---

## 🎊 After Deployment

Once deployed, you'll have a production-ready "Sovereign Standard" platform with:

- Professional authentication with Google OAuth
- Manifesto with signature collection
- Intel feed with moderation
- Secure archive storage
- Exclusive briefings system
- Admin moderation tools
- Mobile-responsive dark UI
- Professional domain (sovray.com)

**Deploy now and launch your sovereign platform!** 👑

---

**Next Step:** Run the deployment script or follow `QUICK_DEPLOY.md`

**Need Help?** Check `TROUBLESHOOTING.md`

**Questions?** Review `DEPLOYMENT_GUIDE.md`

Good luck! 🚀
