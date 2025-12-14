# 📸 Visual Step-by-Step Deployment Guide

## 🎯 Goal
Deploy your Edge Function to fix all "Failed to fetch" errors

---

## 📋 Dashboard Method (No CLI Required)

### Step 1: Open Supabase Dashboard

**What to do:**
- Click this link: https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh/functions
- You should see the Supabase dashboard

**What you'll see:**
- Left sidebar with "Edge Functions" highlighted
- Main area showing list of functions (might be empty or have `make-server-4240c378`)
- "Create a new function" button

---

### Step 2: Find or Create the Function

**If you see `make-server-4240c378` in the list:**
- Click on it to open the editor

**If you DON'T see it:**
- Click "Create a new function" button
- Enter name: `make-server-4240c378` (exact spelling!)
- Click "Create"

**What you'll see:**
- Code editor on the right side
- Function name at the top: `make-server-4240c378`
- Deploy button (usually top-right or bottom-right)

---

### Step 3: Copy Your Code

**What to do:**
1. In this project, open: `/supabase/functions/make-server-4240c378/index.ts`
2. Select ALL the code (Ctrl+A or Cmd+A)
3. Copy it (Ctrl+C or Cmd+C)

**Important:**
- Copy ALL 708 lines
- Don't modify anything
- Make sure you got everything from line 1 to line 708

---

### Step 4: Paste Into Dashboard

**What to do:**
1. Go back to the Supabase Dashboard tab
2. Click in the code editor
3. Select all existing code (Ctrl+A or Cmd+A)
4. Paste your copied code (Ctrl+V or Cmd+V)

**What you'll see:**
- Code editor now shows your full server code
- Starting with: `import { Hono } from "npm:hono@4";`
- Ending with: `Deno.serve(app.fetch);`

---

### Step 5: Deploy

**What to do:**
- Click the "Deploy" button
- Wait for the deployment to complete

**What you'll see:**
- Loading indicator or progress bar
- Success message after 30-60 seconds
- Function status changes to "Active" or "Deployed"

**If you see an error:**
- Read the error message
- Common issue: Missing environment variables (they should already be set)
- Check `TROUBLESHOOTING.md` for solutions

---

### Step 6: Verify Deployment

**What to do:**
Open a new terminal/command prompt and run:
```bash
curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health
```

**What you should see:**
```json
{"status":"ok"}
```

**If you see an error:**
- Wait 30 more seconds (deployment might still be propagating)
- Try again
- Check function logs in dashboard

---

### Step 7: Test Your Application

**What to do:**
1. Open https://sovray.com in your browser
2. Open browser console (F12)
3. Look for errors

**What you should see:**
- ✅ No "Failed to fetch" errors
- ✅ No "HTTP error! status: 405" errors
- ✅ Manifesto page loads
- ✅ Login modal works
- ✅ Everything functions normally

**If still seeing errors:**
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- Check `TROUBLESHOOTING.md`
- View function logs in Supabase Dashboard

---

## 💻 CLI Method (For Developers)

### Step 1: Install Supabase CLI

**What to do:**
```bash
npm install -g supabase
```

**Verify installation:**
```bash
supabase --version
```

**What you should see:**
- Version number (e.g., `1.x.x`)

**If you see an error:**
- Make sure Node.js is installed
- Try with `sudo` on Mac/Linux: `sudo npm install -g supabase`

---

### Step 2: Login to Supabase

**What to do:**
```bash
supabase login
```

**What you'll see:**
- Browser window opens
- Supabase login page
- Request for authorization

**What to do:**
- Log in with your Supabase account credentials
- Click "Authorize" or "Allow"
- Return to terminal

**What you should see in terminal:**
- "Successfully logged in"
- Or "Access token saved"

---

### Step 3: Deploy the Function

**What to do:**
```bash
supabase functions deploy make-server-4240c378 --project-ref scmkektkoqjaumjrcghh
```

**What you'll see:**
- Upload progress
- Deployment progress
- Success message

**Example output:**
```
Deploying function make-server-4240c378...
✓ Function deployed successfully
Function URL: https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378
```

**If you see an error:**
- "Not authenticated" → Run `supabase login` again
- "Project not found" → Check project ref is correct
- Other errors → See `TROUBLESHOOTING.md`

---

### Step 4: Verify Deployment

**What to do:**
```bash
curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health
```

**What you should see:**
```json
{"status":"ok"}
```

---

### Step 5: Test Your Application

**What to do:**
1. Open https://sovray.com
2. Try signing the manifesto
3. Try logging in
4. Check browser console (F12)

**What you should see:**
- ✅ Everything works
- ✅ No errors in console
- ✅ Manifesto signatures load
- ✅ Google OAuth works

---

## 🔧 Using the Automated Scripts

### Mac/Linux

**What to do:**
```bash
chmod +x deploy.sh
./deploy.sh
```

**What you'll see:**
```
==========================================
  Sovereign Standard Deployment Script
==========================================

✅ Supabase CLI found

🚀 Deploying Edge Function: make-server-4240c378

[Deployment progress...]

==========================================
✅ DEPLOYMENT SUCCESSFUL!
==========================================

Your Edge Function is now available at:
https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378

Testing health endpoint...
✅ Health check passed: {"status":"ok"}

Next steps:
1. Your React app should now connect automatically
2. Test Google OAuth at: https://sovray.com
3. Monitor logs with: supabase functions logs make-server-4240c378
```

---

### Windows

**What to do:**
```cmd
deploy.bat
```

**What you'll see:**
Similar output to Mac/Linux version above

---

## 📊 Deployment Checklist

Use this to track your progress:

**Before Deployment:**
- [ ] I can access Supabase Dashboard
- [ ] I have the project open in my editor
- [ ] I can see the file: `/supabase/functions/make-server-4240c378/index.ts`

**During Deployment (Dashboard Method):**
- [ ] Opened Supabase Functions page
- [ ] Found/created `make-server-4240c378` function
- [ ] Copied all code from `index.ts`
- [ ] Pasted into dashboard editor
- [ ] Clicked Deploy button
- [ ] Saw success message

**During Deployment (CLI Method):**
- [ ] Installed Supabase CLI
- [ ] Ran `supabase login`
- [ ] Ran deploy command
- [ ] Saw success message

**After Deployment:**
- [ ] Tested health endpoint (got `{"status":"ok"}`)
- [ ] Opened https://sovray.com
- [ ] No console errors
- [ ] Manifesto page works
- [ ] Login/signup works
- [ ] Google OAuth works

---

## 🎯 Success Indicators

### In Terminal/Command Prompt:
```bash
$ curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health
{"status":"ok"}
```

### In Browser Console (F12):
- ✅ No red errors
- ✅ Successful API calls
- ✅ Status 200 responses

### In Supabase Dashboard:
- Function shows as "Active" or "Deployed"
- Recent invocations show up
- Logs show successful requests

### In Your Application:
- Login modal opens
- Terms checkbox visible
- Google sign-in button works
- Manifesto signatures display
- Everything functions properly

---

## 🚨 Common Issues

### Issue: "Function not found" after deployment
**Solution:** Wait 30 seconds, then try again. Deployment needs time to propagate.

### Issue: Dashboard shows old code
**Solution:** Hard refresh the dashboard (Ctrl+Shift+R). Make sure you pasted all 708 lines.

### Issue: CLI says "not authenticated"
**Solution:** Run `supabase login` again. Follow the browser authorization flow.

### Issue: Still getting "Failed to fetch"
**Solutions:**
1. Clear browser cache (Ctrl+Shift+R)
2. Check health endpoint with curl
3. View function logs in dashboard
4. See `TROUBLESHOOTING.md`

---

## 📞 Need Help?

**Check These In Order:**
1. Function deployed? → Check Supabase Dashboard
2. Function active? → Check function status
3. Health endpoint works? → Test with curl
4. Browser errors? → Check console (F12)
5. Still broken? → Read `TROUBLESHOOTING.md`

---

## ⏰ Expected Timeline

| Method | Time Required |
|--------|---------------|
| Dashboard (copy-paste) | 5 minutes |
| CLI (already installed) | 3 minutes |
| CLI (need to install) | 7 minutes |
| Automated script | 3 minutes |

**Plus:** 1-2 minutes for verification = **Total: 5-10 minutes**

---

## 🎉 What Happens After Successful Deployment?

1. **Instantly:** Your Edge Function becomes available
2. **Within 30 seconds:** All endpoints respond correctly
3. **Immediately after refresh:** Your app works perfectly
4. **No more errors:** Console is clean
5. **Full functionality:** All features work

---

**Ready to deploy? Choose a method and follow the steps above!**

**Recommended:** Dashboard method if you're unsure about CLI

**Fastest:** CLI method if you already have it installed

**Most automated:** Use `deploy.sh` or `deploy.bat`

**All methods work - pick the one you're most comfortable with!** 🚀
