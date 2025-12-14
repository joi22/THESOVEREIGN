# 🎯 Deployment Checklist

## Current Status: ⚠️ Server Not Deployed

Your code is ready, but the Supabase Edge Function needs to be deployed to actually run.

---

## ✅ Pre-Deployment (Already Complete)

- [x] Server code written (`/supabase/functions/make-server-4240c378/index.tsx`)
- [x] KV store configured (`/supabase/functions/make-server-4240c378/kv_store.tsx`)
- [x] All routes implemented (auth, manifesto, intel, archives, briefings)
- [x] CORS configured correctly
- [x] Environment variables confirmed (GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, etc.)
- [x] Frontend configured to call correct endpoint
- [x] Custom Google OAuth flow implemented

---

## 🚀 Deployment Steps (What You Need to Do Now)

### Option A: CLI Deployment (Recommended) ⚡

1. **Install Supabase CLI** (if not already installed)
   ```bash
   npm install -g supabase
   ```
   - [ ] Installed

2. **Login to Supabase**
   ```bash
   supabase login
   ```
   - [ ] Logged in

3. **Deploy the Function**
   ```bash
   supabase functions deploy make-server-4240c378 --project-ref scmkektkoqjaumjrcghh
   ```
   - [ ] Deployed successfully
   - [ ] See deployment confirmation message

4. **Verify Deployment**
   ```bash
   curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health
   ```
   - [ ] Returns `{"status":"ok"}`

**OR use the deployment script:**
```bash
chmod +x deploy.sh && ./deploy.sh
```

---

### Option B: Dashboard Deployment (Manual) 🖱️

1. **Go to Supabase Dashboard**
   - [ ] Navigate to: https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh/functions

2. **Create/Select Function**
   - [ ] Click "Create Function" or select existing `make-server-4240c378`

3. **Upload Code**
   - [ ] Copy all code from `/supabase/functions/make-server-4240c378/index.tsx`
   - [ ] Paste into dashboard editor
   - [ ] Ensure `kv_store.tsx` is also present in the function

4. **Deploy**
   - [ ] Click "Deploy" button
   - [ ] Wait for deployment to complete (30-60 seconds)

5. **Verify**
   - [ ] Test health endpoint in browser or with curl
   - [ ] Check logs for any errors

---

## 🔍 Post-Deployment Verification

After deploying, verify these endpoints work:

1. **Health Check**
   ```bash
   curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health
   ```
   - [ ] Returns `{"status":"ok"}`

2. **Google OAuth Config**
   ```bash
   curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/auth/google/config
   ```
   - [ ] Returns `{"clientId":"..."}`

3. **Manifesto Endpoint**
   ```bash
   curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/manifesto
   ```
   - [ ] Returns `{"signatures":[],"count":0}` or existing data

4. **Check Logs**
   ```bash
   supabase functions logs make-server-4240c378
   ```
   - [ ] No errors shown
   - [ ] Requests are being logged

---

## 🎉 Success Indicators

Once deployed, you should see:

### In Browser Console:
- [ ] No more "Failed to fetch" errors
- [ ] No more "HTTP error! status: 405" errors
- [ ] No more "Server offline" messages
- [ ] Successful API calls to all endpoints

### In Application:
- [ ] Login modal appears and functions
- [ ] Email/password signup works
- [ ] Google OAuth button works (shows sovray.com URL)
- [ ] Terms of Service checkbox enforced
- [ ] Manifesto page loads signatures
- [ ] Intel feed displays posts
- [ ] Archives page loads files
- [ ] Briefings page displays content

### In Supabase Dashboard:
- [ ] Edge Function shows as "Active"
- [ ] Invocations count increases when you use the app
- [ ] No error logs appearing
- [ ] Function metrics show successful responses

---

## 🚨 If Something Goes Wrong

### Still getting 404 errors?
- Wait 30 seconds after deployment
- Verify function name is exactly `make-server-4240c378`
- Check deployment logs

### Still getting 405 errors?
- Function deployed with old code
- Re-deploy the function
- Clear browser cache

### Still getting "Failed to fetch"?
- Edge Function is not running
- Check function status in dashboard
- Review logs for startup errors
- Verify CORS configuration

### Function logs show errors?
- Check environment variables are set
- Ensure `kv_store_4240c378` table exists in database
- Review specific error message

---

## 📞 Support Resources

- **Supabase Dashboard:** https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh
- **Edge Functions Docs:** https://supabase.com/docs/guides/functions
- **CLI Reference:** https://supabase.com/docs/reference/cli/introduction
- **Full Guide:** See `DEPLOYMENT_GUIDE.md`
- **Quick Reference:** See `QUICK_DEPLOY.md`

---

## 🎯 Expected Timeline

- **CLI Deployment:** 2-5 minutes (including installation)
- **Dashboard Deployment:** 3-7 minutes (manual copying)
- **Verification:** 1-2 minutes
- **Total:** ~10 minutes maximum

---

## ⚡ Quick Start Command

**One command to deploy everything:**

```bash
# For Mac/Linux
chmod +x deploy.sh && ./deploy.sh

# For Windows
deploy.bat
```

---

**Current State:** Code is ready ✅ | Server is offline ⚠️ | Deployment needed 🚀

**Next Action:** Choose deployment method above and execute!
