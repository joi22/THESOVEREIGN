# 🚀 START HERE: Domain Migration to sovray.com

## ✅ CODE UPDATES: **COMPLETE**

All domain references in your codebase have been updated from `thesovereignstandard.com` to `sovray.com`.

---

## 🎯 YOUR 7-STEP ACTION PLAN

### STEP 0: Deploy Code to VM (15 min) **⚠️ DO THIS FIRST**
**See:** `/DEPLOY_CODE_TO_VM.md` for complete instructions

**Quick version:**
```bash
# Local machine: Commit and push to GitHub
git add .
git commit -m "Update domain to sovray.com"
git push origin main

# VM: Pull and rebuild
ssh your-username@your-vm-ip
cd ~/thesovereignstandard
git pull origin main
npm run build
sudo systemctl reload nginx
```

---

### STEP 1: DNS (15 min)
```bash
# Get your VM IP
ssh your-username@your-vm-ip
curl ifconfig.me
```

**Go to:** https://hpanel.hostinger.com  
**Update:** Domains → sovray.com → DNS  
**Add A records:**
- @ → YOUR_VM_IP
- www → YOUR_VM_IP

---

### STEP 2: Nginx (5 min)
```bash
ssh your-username@your-vm-ip
sudo nano /etc/nginx/sites-available/default

# Change line:
server_name sovray.com www.sovray.com;

# Save and reload
sudo nginx -t
sudo systemctl reload nginx
```

---

### STEP 3: Wait for DNS (1-48 hours)
**Check:** https://dnschecker.org/#A/sovray.com

---

### STEP 4: SSL (5 min)
```bash
# After DNS propagates
sudo certbot delete --cert-name thesovereignstandard.com
sudo certbot --nginx -d sovray.com -d www.sovray.com
```

---

### STEP 5: Supabase (5 min)
**Go to:** https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh  
**Update:** Authentication → URL Configuration

**Site URL:** `https://sovray.com`

**Redirect URLs:**
```
https://sovray.com
https://sovray.com/**
https://www.sovray.com
https://www.sovray.com/**
http://localhost:5173/**
```

---

### STEP 6: Google OAuth (5 min)
**Go to:** https://console.cloud.google.com/apis/credentials  
**Edit OAuth Client**

**JavaScript origins:**
```
https://sovray.com
https://www.sovray.com
```

**Redirect URIs:**
```
https://sovray.com/auth/callback
https://www.sovray.com/auth/callback
```

---

## 🧪 TEST CHECKLIST

After completion:
- [ ] https://sovray.com loads (green padlock)
- [ ] Email/password auth works
- [ ] Google OAuth works (no 403)
- [ ] Admin dashboard accessible

---

## 📚 DETAILED GUIDES

- **Step-by-step:** `/VM_DEPLOYMENT_GUIDE.md`
- **Complete info:** `/MIGRATION_COMPLETE_SUMMARY.md`
- **Detailed actions:** `/NEXT_STEPS_sovray.com.md`

---

## ⚠️ CRITICAL NOTES

1. **Certbot will fail** until DNS propagates - this is normal, just wait
2. **Update Supabase AND Google OAuth** before testing - both required
3. **Deploy updated code to VM** - the code changes need to get to your server

---

**Total active time:** ~40 minutes  
**Total wait time:** 1-48 hours (DNS propagation)

---

**🦅 Go sovereign at sovray.com! 🦅**