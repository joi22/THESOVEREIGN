# 🚀 IMMEDIATE NEXT STEPS FOR sovray.com MIGRATION

## ✅ Code Updates: COMPLETE

I've successfully updated **9 out of 10** files with the new domain `sovray.com`:

1. ✅ `/components/auth/LegalDocuments.tsx` (4 changes)
2. ✅ `/DEPLOYMENT_GUIDE.md` (18 changes)
3. ✅ `/README_EXPORT.md` (4 changes)
4. ✅ `/QUICK_START.md` (8 changes)
5. ✅ `/START_HERE.md` (12 changes)
6. ✅ `/EXPORT_PACKAGE_INDEX.md` (6 changes)
7. ✅ `/COMPLETE_DEPLOYMENT_FLOW.md` (6 changes)
8. ✅ `/GITHUB_SETUP.html` (3 changes - also updated to reference VM deployment)
9. ✅ `/VM_DEPLOYMENT_GUIDE.md` (NEW - comprehensive VM deployment guide)

### Remaining File (Your Decision Needed)

10. ❓ `/components/Hero.tsx` - Line 148:
    - Contains YouTube URL: `youtube.com/@TheSovereignStandard`
    - **DECISION:** Keep as-is OR update YouTube channel handle to match new branding
    - This is your YouTube channel - if you update it here but don't change your actual YouTube handle, the link will break

---

## 🎯 YOUR ACTION ITEMS (In Order)

### STEP 1: Update Hostinger DNS Records (15 minutes)

**Login:** https://hpanel.hostinger.com

**Navigate to:** Domains → sovray.com → DNS / Name Servers

**Get your VM IP first:**
```bash
ssh your-username@your-vm-ip
curl ifconfig.me
# Write down the IP address you see
```

**Delete old A/CNAME records** (if any exist for old domains)

**Add these 2 records:**

**Record 1:**
```
Type: A
Name: @
Points to: [YOUR_VM_IP]
TTL: 3600
```

**Record 2:**
```
Type: A
Name: www
Points to: [YOUR_VM_IP]
TTL: 3600
```

**Click Save**

---

### STEP 2: Update Nginx on Your VM (10 minutes)

**SSH into your VM:**
```bash
ssh your-username@your-vm-ip
cd ~/thesovereignstandard
```

**Edit Nginx config:**
```bash
sudo nano /etc/nginx/sites-available/default
```

**Find the `server_name` line and change it to:**
```nginx
server_name sovray.com www.sovray.com;
```

**Test and reload:**
```bash
sudo nginx -t
sudo systemctl reload nginx
```

---

### STEP 3: Update SSL Certificates (5 minutes)

**Remove old certificates:**
```bash
sudo certbot delete --cert-name thesovereignstandard.com
sudo certbot delete --cert-name thesovreignstandard.com
```

**Generate new certificate:**
```bash
sudo certbot --nginx -d sovray.com -d www.sovray.com
```

**Answer prompts:**
- Email: your-email@example.com
- Agree to Terms: Yes
- Share email: No
- Redirect HTTP to HTTPS: Yes (option 2)

⚠️ **CRITICAL:** This will FAIL if DNS hasn't propagated yet. If it fails, wait 1-4 hours and try again.

---

### STEP 4: Wait for DNS Propagation (1-48 hours)

**Check status:** https://dnschecker.org/#A/sovray.com

You should see your VM IP appearing in most locations.

**Timeline:**
- 1-10 minutes: Local DNS cache clears
- 10-60 minutes: Most ISPs see new records
- 1-4 hours: ~90% of global DNS updated
- 24-48 hours: 100% propagation

---

### STEP 5: Update Supabase (5 minutes)

**URL:** https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh

**Go to:** Authentication → URL Configuration

**Site URL:**
```
https://sovray.com
```

**Redirect URLs (add these):**
```
https://sovray.com
https://sovray.com/**
https://www.sovray.com
https://www.sovray.com/**
http://localhost:5173/**
```

**Delete these old URLs:**
```
https://thesovereignstandard.com
https://thesovereignstandard.com/**
https://www.thesovereignstandard.com
https://www.thesovereignstandard.com/**
https://thesovreignstandard.com
https://thesovreignstandard.com/**
```

**Click Save**

---

### STEP 6: Update Google OAuth (5 minutes)

**URL:** https://console.cloud.google.com/apis/credentials

**Find your OAuth 2.0 Client ID** → Click Edit

**Authorized JavaScript origins - ADD:**
```
https://sovray.com
https://www.sovray.com
```

**Authorized JavaScript origins - REMOVE:**
```
https://thesovereignstandard.com
https://www.thesovereignstandard.com
https://thesovreignstandard.com
```

**Keep:**
```
https://scmkektkoqjaumjrcghh.supabase.co
http://localhost:5173
```

**Authorized redirect URIs - ADD:**
```
https://sovray.com/auth/callback
https://www.sovray.com/auth/callback
```

**Authorized redirect URIs - REMOVE:**
```
https://thesovereignstandard.com/auth/callback
https://www.thesovereignstandard.com/auth/callback
https://thesovreignstandard.com/auth/callback
```

**Keep:**
```
https://scmkektkoqjaumjrcghh.supabase.co/auth/v1/callback
http://localhost:5173/auth/callback
```

**Click Save**

---

### STEP 7: Rebuild Your App (2 minutes)

**On your VM:**
```bash
cd ~/thesovereignstandard

# Pull latest code changes (the domain updates I just made)
# You'll need to get these files onto your VM

# Then rebuild
npm run build

# Reload Nginx
sudo systemctl reload nginx
```

---

### STEP 8: Test Everything

After DNS propagates and all steps are complete:

**Domain & SSL:**
- [ ] https://sovray.com loads
- [ ] https://www.sovray.com redirects to main domain
- [ ] Green padlock appears
- [ ] No certificate warnings

**Authentication:**
- [ ] Email/password registration works
- [ ] Email/password login works
- [ ] Google OAuth works (no 403 errors)
- [ ] Password reset works
- [ ] Terms checkbox blocks signup when unchecked

**Features:**
- [ ] Admin login works (harriscj@everdiligentconsulting.com)
- [ ] Admin dashboard loads
- [ ] Intel Feed displays
- [ ] Manifesto displays
- [ ] War Chest/Tribute loads
- [ ] All navigation works

---

## 📊 SUMMARY OF CHANGES

| Item | Status | Action Required |
|------|--------|----------------|
| **Code files** | ✅ Updated | Deploy to VM |
| **Hostinger DNS** | ❌ Not done | Update A records |
| **Nginx config** | ❌ Not done | Update server_name |
| **SSL certificates** | ❌ Not done | Run certbot |
| **Supabase settings** | ❌ Not done | Update URLs |
| **Google OAuth** | ❌ Not done | Update domains |
| **DNS propagation** | ⏳ Pending | Wait 1-48 hours |

---

## ⚠️ CRITICAL WARNINGS

1. **DNS Propagation:** Don't run Certbot until DNS has propagated! It will fail.
2. **OAuth Changes:** Google OAuth will fail until BOTH Supabase AND Google Console are updated.
3. **Downtime:** There will be downtime during DNS switchover period.
4. **Test Order:** You MUST test on the VM IP first before DNS changes.
5. **Backup:** Make sure your code is backed up (GitHub) before making changes.

---

## 🔧 HOW TO GET UPDATED CODE TO YOUR VM

You have 3 options:

### Option A: Manual File Transfer (Simplest)

1. Download the updated files from Figma Make
2. Use SFTP/SCP to upload to your VM:
```bash
scp -r /local/path/to/files your-username@your-vm-ip:~/thesovereignstandard/
```

### Option B: Git Pull (If Using GitHub)

1. Commit and push changes from Figma Make to GitHub
2. On your VM:
```bash
cd ~/thesovereignstandard
git pull origin main
npm run build
sudo systemctl reload nginx
```

### Option C: Direct Edit on VM

1. SSH into VM
2. Edit files directly:
```bash
cd ~/thesovereignstandard
nano components/auth/LegalDocuments.tsx
# Make changes manually
```

**I recommend Option B (Git) for clean version control.**

---

## 📁 FILES THAT WERE UPDATED

If you choose Option A or C, these are the exact files that need updating on your VM:

1. `/components/auth/LegalDocuments.tsx` - Lines 7, 10, 15, 35
2. `/DEPLOYMENT_GUIDE.md` - Multiple references (if you keep this file)
3. `/README_EXPORT.md` - Multiple references (if you keep this file)
4. `/QUICK_START.md` - Multiple references (if you keep this file)
5. `/START_HERE.md` - Multiple references (if you keep this file)
6. `/EXPORT_PACKAGE_INDEX.md` - Multiple references (if you keep this file)
7. `/COMPLETE_DEPLOYMENT_FLOW.md` - Multiple references (if you keep this file)
8. `/GITHUB_SETUP.html` - Multiple references (if you keep this file)

**Critical file for production:** Only #1 (`LegalDocuments.tsx`) affects your live app. The others are documentation.

---

## 🆘 TROUBLESHOOTING

### DNS not propagating?

- **Wait longer** - Can take up to 48 hours
- **Clear local DNS cache:**
  - Mac: `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder`
  - Windows: `ipconfig /flushdns`
  - Linux: `sudo systemd-resolve --flush-caches`
- **Check https://dnschecker.org/#A/sovray.com**
- **Try from mobile phone** (with WiFi off - uses cellular DNS)

### Certbot fails?

- **Cause:** DNS hasn't propagated yet
- **Solution:** Wait until dnschecker.org shows your VM IP globally, then retry

### Google OAuth 403 error?

- **Cause:** OAuth settings not updated or not saved
- **Solution:** 
  1. Verify Google Console settings are EXACTLY correct
  2. Click Save
  3. Wait 5 minutes
  4. Clear browser cache
  5. Try in incognito mode

### Site loads but blank page?

- **Cause:** React build error
- **Solution:**
```bash
cd ~/thesovereignstandard
rm -rf dist node_modules
npm install
npm run build
sudo systemctl reload nginx
```

---

## ✅ RECOMMENDED EXECUTION ORDER

**Day 1 - Preparation (30 minutes):**
1. ✅ Get VM IP address
2. ✅ Update Hostinger DNS
3. ✅ Update Nginx config
4. ✅ Try Certbot (might fail if DNS not ready)
5. ⏳ Wait for DNS to propagate

**Day 2 - After DNS Propagates (15 minutes):**
1. ✅ Run Certbot (should succeed now)
2. ✅ Update Supabase settings
3. ✅ Update Google OAuth settings
4. ✅ Rebuild app with updated code
5. ✅ Test everything

---

## 📞 NEED HELP?

**Detailed VM deployment guide:** See `/VM_DEPLOYMENT_GUIDE.md`

**DNS issues:** https://dnschecker.org  
**SSL issues:** https://www.ssllabs.com/ssltest/  
**Nginx docs:** https://nginx.org/en/docs/  
**Certbot docs:** https://certbot.eff.org/  

---

## 🎯 YOUR GOAL

**Get https://sovray.com working with:**
- ✅ SSL certificate (green padlock)
- ✅ All authentication working
- ✅ All features operational
- ✅ No 403 errors
- ✅ Professional, clean domain

**Total time investment:** ~1 hour of active work + 1-48 hours DNS wait

---

**🦅 Let's make sovray.com sovereign! 🦅**
