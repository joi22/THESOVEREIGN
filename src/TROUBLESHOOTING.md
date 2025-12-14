# 🔧 Troubleshooting Guide

## Your Current Errors

You're experiencing these errors because **the Supabase Edge Function hasn't been deployed yet**:

- ❌ `Failed to fetch`
- ❌ `HTTP error! status: 405`
- ❌ `Server offline. Please ensure Supabase Edge Function is deployed and running.`

**Solution:** Deploy the Edge Function following the instructions in `QUICK_DEPLOY.md`

---

## Common Deployment Issues

### 1. "Supabase CLI not found"

**Error:**
```
supabase: command not found
```

**Solution:**
```bash
npm install -g supabase
```

**Verify:**
```bash
supabase --version
```

---

### 2. "Not authenticated"

**Error:**
```
Error: Not logged in. Please run `supabase login` first.
```

**Solution:**
```bash
supabase login
```

This will open a browser window. Follow the prompts to authenticate.

---

### 3. "Project not linked"

**Error:**
```
Error: Cannot find project ref. Have you run `supabase link`?
```

**Solution:**
```bash
supabase link --project-ref scmkektkoqjaumjrcghh
```

You'll be asked for your Supabase access token. Get it from:
https://supabase.com/dashboard/account/tokens

---

### 4. "Function already exists"

**Error:**
```
Error: Function make-server-4240c378 already exists
```

**This is actually good!** It means the function is already created. Just deploy:
```bash
supabase functions deploy make-server-4240c378 --project-ref scmkektkoqjaumjrcghh
```

---

### 5. "404 Not Found" after deployment

**Error in browser console:**
```
GET https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health 404
```

**Possible Causes:**
1. Function hasn't finished deploying (wait 30 seconds)
2. Function name mismatch
3. Function didn't deploy successfully

**Solution:**
```bash
# Check function status
supabase functions list

# Check if it's deployed
curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health

# If still failing, redeploy
supabase functions deploy make-server-4240c378 --project-ref scmkektkoqjaumjrcghh
```

---

### 6. "405 Method Not Allowed"

**Error:**
```
HTTP error! status: 405
```

**Cause:** CORS or routing issue in deployed function

**Solution:**
1. Verify the current deployed code has CORS configured
2. Redeploy the function to ensure latest code is live:
   ```bash
   supabase functions deploy make-server-4240c378 --project-ref scmkektkoqjaumjrcghh
   ```

---

### 7. "Failed to fetch" in browser

**Error:**
```
TypeError: Failed to fetch
```

**Possible Causes:**
1. Edge Function is not deployed
2. Network/CORS issue
3. Function crashed on startup

**Solution:**
```bash
# Check if function is accessible
curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health

# Check logs for errors
supabase functions logs make-server-4240c378

# Redeploy if needed
supabase functions deploy make-server-4240c378 --project-ref scmkektkoqjaumjrcghh
```

---

### 8. "Server offline" message in app

**Error in UI:**
```
Server offline. Please ensure Supabase Edge Function is deployed and running.
```

**Cause:** Function not deployed or not responding

**Solution:**
1. Deploy the function (see `QUICK_DEPLOY.md`)
2. Verify health endpoint:
   ```bash
   curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health
   ```
3. Check logs:
   ```bash
   supabase functions logs make-server-4240c378
   ```

---

### 9. Environment variables not set

**Error in logs:**
```
Error: Google OAuth not configured
```

**Solution:**

Go to Supabase Dashboard:
https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh/settings/functions

Verify these secrets exist:
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

They should already be set based on your background, but verify just in case.

---

### 10. KV table doesn't exist

**Error in logs:**
```
relation "kv_store_4240c378" does not exist
```

**Solution:**

The table should already exist. Verify at:
https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh/database/tables

If missing, create it:
```sql
CREATE TABLE kv_store_4240c378 (
  key TEXT NOT NULL PRIMARY KEY,
  value JSONB NOT NULL
);
```

---

### 11. Google OAuth shows wrong domain

**Issue:** OAuth consent screen shows `scmkektkoqjaumjrcghh.supabase.co` instead of `sovray.com`

**This should be fixed!** Your app now uses custom Google OAuth that bypasses Supabase's built-in OAuth.

**Verify:**
1. Check `AuthModal.tsx` has the custom Google sign-in implementation
2. Check `GoogleCallback.tsx` component exists
3. Server has `/auth/google` endpoint

**If still seeing Supabase domain:**
- Clear browser cache and cookies
- Check that you're using the updated `AuthModal.tsx`
- Verify redirect URI in Google Cloud Console is set to `https://sovray.com/auth/callback`

---

### 12. Terms of Service not enforced

**Issue:** Users can sign up without accepting Terms

**Solution:**
This should already be fixed in your `AuthModal.tsx`. Verify:
- Checkbox is visible
- Sign-up buttons are disabled when unchecked
- Works for both email/password and Google sign-ups

---

### 13. Deployment succeeds but app still doesn't work

**Checklist:**

1. **Verify function is running:**
   ```bash
   curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health
   ```
   Expected: `{"status":"ok"}`

2. **Check browser console** for specific errors

3. **Clear browser cache** and hard reload (Ctrl+Shift+R)

4. **Check logs** for runtime errors:
   ```bash
   supabase functions logs make-server-4240c378 --follow
   ```

5. **Test specific endpoint:**
   ```bash
   curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/manifesto
   ```

6. **Verify frontend is calling correct URL:**
   Should be: `https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378`

---

## Debug Commands

### Check function status
```bash
supabase functions list
```

### Watch real-time logs
```bash
supabase functions logs make-server-4240c378 --follow
```

### Test health endpoint
```bash
curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health
```

### Test with verbose output
```bash
curl -v https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health
```

### Test CORS
```bash
curl -X OPTIONS \
  -H "Origin: https://sovray.com" \
  -H "Access-Control-Request-Method: POST" \
  https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health
```

---

## Verification Checklist

After deployment, verify:

- [ ] Health endpoint returns `{"status":"ok"}`
- [ ] Google config endpoint returns client ID
- [ ] Manifesto endpoint returns data (empty array is OK)
- [ ] No errors in Supabase function logs
- [ ] No CORS errors in browser console
- [ ] Login modal opens and displays
- [ ] Terms checkbox is present and enforced
- [ ] Google sign-in shows sovray.com (not Supabase domain)

---

## Getting Help

### Check Logs
The logs will show you exactly what's wrong:
```bash
supabase functions logs make-server-4240c378
```

### Test Endpoints Manually
Use curl or browser to test endpoints directly:
```bash
# Health
curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health

# Manifesto
curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/manifesto

# Google Config
curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/auth/google/config
```

### Check Function in Dashboard
https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh/functions

You should see:
- Function name: `make-server-4240c378`
- Status: Active/Deployed
- Recent invocations
- No critical errors in logs

---

## Quick Recovery

If everything is broken:

```bash
# 1. Redeploy fresh
supabase functions deploy make-server-4240c378 --project-ref scmkektkoqjaumjrcghh

# 2. Wait 30 seconds

# 3. Test health
curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health

# 4. Check logs
supabase functions logs make-server-4240c378

# 5. Clear browser cache and reload
# (Ctrl+Shift+R in most browsers)
```

---

**Most Important:** The current errors you're seeing are because the function isn't deployed. Once you deploy it, these errors will disappear!

**Deploy now:** See `QUICK_DEPLOY.md` for fastest method.
