# 🎯 COMPLETE MIGRATION WORKFLOW: sovray.com

## 📊 The Complete Journey

This is your **master guide** that ties everything together in the correct order.

---

## 🗺️ THE COMPLETE ROADMAP

```
Phase 0: Rename VM & Directory (Optional but Recommended)
    ↓
Phase 1: Deploy Updated Code to VM
    ↓
Phase 2: Update DNS Configuration
    ↓
Phase 3: Update Nginx Configuration
    ↓
Phase 4: Wait for DNS Propagation (1-48 hours)
    ↓
Phase 5: Generate SSL Certificates
    ↓
Phase 6: Update Supabase Settings
    ↓
Phase 7: Update Google OAuth Settings
    ↓
Phase 8: Final Testing & Verification
    ↓
🎉 COMPLETE! sovray.com is live!
```

---

## PHASE 0: Rename VM & Directory (Optional - 30 min)

**Why?** Complete consistency with your new sovray.com branding

**What changes:**
- VM instance name: `your-current-name` → `sovray-production`
- Project directory: `~/thesovereignstandard/` → `~/sovray/`
- Nginx config: Updated to point to new directory

**Read:** `/RENAME_VM_AND_DIRECTORY.md`

### Quick Steps:

**1. Backup existing directory:**
```bash
ssh your-username@your-vm-ip
cd ~
cp -r ~/thesovereignstandard ~/thesovereignstandard.backup
```

**2. Create new directory:**
```bash
mkdir ~/sovray
cd ~/sovray
```

**3. Clone your repo:**
```bash
# If you have GitHub set up:
git clone https://github.com/your-username/sovereign-standard.git .

# If not, you'll do this in Phase 1
```

**4. Build:**
```bash
npm install
npm run build
```

**5. Update Nginx:**
```bash
sudo nano /etc/nginx/sites-available/default

# Change line:
# root /home/YOUR_USERNAME/thesovereignstandard/dist;
# TO:
# root /home/YOUR_USERNAME/sovray/dist;

# Save, test, reload:
sudo nginx -t
sudo systemctl reload nginx
```

**6. Verify:**
```bash
curl -I http://localhost
# Should show: HTTP/1.1 200 OK
```

**7. (Optional) Rename VM instance:**
- Go to Google Cloud Console
- Stop VM
- Edit → Rename to `sovray-production`
- Start VM

**Skip if:** You want to keep the current directory name (but all commands will use `~/thesovereignstandard/` instead of `~/sovray/`)

---

## PHASE 1: Deploy Updated Code to VM (15 min)

**Why?** Get the updated domain references from Figma Make to your VM

**What changes:** Code files now reference `sovray.com` instead of `thesovereignstandard.com`

**Read:** `/DEPLOY_CODE_TO_VM.md`

### Quick Steps:

**1. On local machine - Get updated files from Figma Make:**
```bash
# Download/export all files from Figma Make
# Copy them to your local Git repository folder
cd /path/to/your/local/sovereign-standard
```

**2. Commit to Git:**
```bash
git add .
git commit -m "Update domain from thesovereignstandard.com to sovray.com"
```

**3. Push to GitHub:**
```bash
git push origin main
```

**4. On VM - Pull changes:**
```bash
ssh your-username@your-vm-ip

# Use new directory name if you renamed:
cd ~/sovray
# OR use old name if you skipped Phase 0:
cd ~/thesovereignstandard

git pull origin main
```

**5. Rebuild:**
```bash
npm run build
sudo systemctl reload nginx
```

**6. Verify:**
```bash
grep -n "sovray.com" components/auth/LegalDocuments.tsx
# Should show sovray.com in lines 7, 10, 15, 35
```

---

## PHASE 2: Update DNS Configuration (15 min)

**Why?** Point sovray.com to your VM's IP address

**What changes:** DNS records in Hostinger

**Read:** `/VM_DEPLOYMENT_GUIDE.md` (Step 2)

### Quick Steps:

**1. Get your VM IP:**
```bash
ssh your-username@your-vm-ip
curl ifconfig.me
# Write this down: e.g., 34.123.45.67
```

**2. Login to Hostinger:**
- Go to: https://hpanel.hostinger.com
- Navigate to: Domains → sovray.com → DNS

**3. Delete old records** (if any exist for old domains)

**4. Add new A records:**

**Record 1:**
```
Type: A
Name: @
Points to: YOUR_VM_IP
TTL: 3600
```

**Record 2:**
```
Type: A
Name: www
Points to: YOUR_VM_IP
TTL: 3600
```

**5. Save changes**

---

## PHASE 3: Update Nginx Configuration (5 min)

**Why?** Tell Nginx to serve sovray.com

**What changes:** `server_name` directive in Nginx config

**Read:** `/VM_DEPLOYMENT_GUIDE.md` (Step 3)

### Quick Steps:

**1. Edit Nginx config:**
```bash
ssh your-username@your-vm-ip
sudo nano /etc/nginx/sites-available/default
```

**2. Find the `server_name` line and update:**
```nginx
server_name sovray.com www.sovray.com;
```

**3. Save and reload:**
```bash
# Save: Ctrl+X, Y, Enter
sudo nginx -t
sudo systemctl reload nginx
```

---

## PHASE 4: Wait for DNS Propagation (1-48 hours)

**Why?** DNS changes take time to spread globally

**What happens:** Your domain gradually starts pointing to your new VM IP

**Read:** `/VM_DEPLOYMENT_GUIDE.md` (Step 8)

### What to do:

**1. Check propagation status:**
- Go to: https://dnschecker.org/#A/sovray.com
- Look for your VM IP appearing globally

**2. Timeline:**
- ⏱️ 1-10 minutes: Local DNS cache clears
- ⏱️ 10-60 minutes: Most ISPs see new records
- ⏱️ 1-4 hours: ~90% of global DNS updated
- ⏱️ 24-48 hours: 100% propagation

**3. Clear local DNS cache:**

**Mac:**
```bash
sudo dscacheutil -flushcache
sudo killall -HUP mDNSResponder
```

**Windows:**
```bash
ipconfig /flushdns
```

**Linux:**
```bash
sudo systemd-resolve --flush-caches
```

**4. Test:**
```bash
ping sovray.com
# Should show your VM IP
```

**⚠️ DO NOT PROCEED to Phase 5 until DNS shows your VM IP globally!**

---

## PHASE 5: Generate SSL Certificates (5 min)

**Why?** Enable HTTPS for secure connections

**What changes:** SSL certificates generated for sovray.com

**Read:** `/VM_DEPLOYMENT_GUIDE.md` (Step 4)

### Quick Steps:

**1. Delete old certificates:**
```bash
ssh your-username@your-vm-ip
sudo certbot delete --cert-name thesovereignstandard.com
sudo certbot delete --cert-name thesovreignstandard.com
```

**2. Generate new certificate:**
```bash
sudo certbot --nginx -d sovray.com -d www.sovray.com
```

**3. Answer prompts:**
- Email address: your-email@example.com
- Agree to Terms: Yes
- Share email: No (or Yes)
- Redirect HTTP to HTTPS: Yes (option 2)

**4. Verify:**
```bash
sudo certbot certificates
# Should show sovray.com certificate
```

**5. Test:**
```bash
curl -I https://sovray.com
# Should show: HTTP/2 200 or HTTP/1.1 200
```

**⚠️ If Certbot fails:** DNS hasn't propagated yet. Wait longer and retry.

---

## PHASE 6: Update Supabase Settings (5 min)

**Why?** Allow authentication callbacks to sovray.com

**What changes:** Site URL and redirect URLs in Supabase

**Read:** `/VM_DEPLOYMENT_GUIDE.md` (Step 6)

### Quick Steps:

**1. Open Supabase Dashboard:**
- Go to: https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh
- Navigate to: Authentication → URL Configuration

**2. Update Site URL:**
```
https://sovray.com
```

**3. Add Redirect URLs:**
```
https://sovray.com
https://sovray.com/**
https://www.sovray.com
https://www.sovray.com/**
http://localhost:5173/**
```

**4. Remove old URLs:**
```
https://thesovereignstandard.com
https://thesovereignstandard.com/**
https://www.thesovereignstandard.com
https://www.thesovereignstandard.com/**
https://thesovreignstandard.com
https://thesovreignstandard.com/**
```

**5. Click Save**

---

## PHASE 7: Update Google OAuth Settings (5 min)

**Why?** Allow Google OAuth to work with sovray.com

**What changes:** Authorized domains and redirect URIs in Google Console

**Read:** `/VM_DEPLOYMENT_GUIDE.md` (Step 7)

### Quick Steps:

**1. Open Google Cloud Console:**
- Go to: https://console.cloud.google.com/apis/credentials
- Find your OAuth 2.0 Client ID
- Click Edit (pencil icon)

**2. Authorized JavaScript origins - ADD:**
```
https://sovray.com
https://www.sovray.com
```

**3. Authorized JavaScript origins - REMOVE:**
```
https://thesovereignstandard.com
https://www.thesovereignstandard.com
https://thesovreignstandard.com
```

**4. Authorized JavaScript origins - KEEP:**
```
https://scmkektkoqjaumjrcghh.supabase.co
http://localhost:5173
```

**5. Authorized redirect URIs - ADD:**
```
https://sovray.com/auth/callback
https://www.sovray.com/auth/callback
```

**6. Authorized redirect URIs - REMOVE:**
```
https://thesovereignstandard.com/auth/callback
https://www.thesovereignstandard.com/auth/callback
https://thesovreignstandard.com/auth/callback
```

**7. Authorized redirect URIs - KEEP:**
```
https://scmkektkoqjaumjrcghh.supabase.co/auth/v1/callback
http://localhost:5173/auth/callback
```

**8. Click Save**

**9. Wait 5 minutes** for OAuth changes to propagate

---

## PHASE 8: Final Testing & Verification (15 min)

**Why?** Verify everything works end-to-end

**What to test:** Domain, SSL, auth, features, admin access

**Read:** `/VM_DEPLOYMENT_GUIDE.md` (Step 9)

### Complete Test Checklist:

**Domain & SSL:**
- [ ] Visit https://sovray.com - site loads
- [ ] Visit https://www.sovray.com - redirects properly
- [ ] Green padlock appears (SSL active)
- [ ] No certificate warnings
- [ ] No mixed content warnings in console (F12 → Console)

**Authentication:**
- [ ] Click "Sign Up" - form appears
- [ ] Check Terms checkbox - legal text shows "sovray.com"
- [ ] Try signup without checking Terms - blocked (correct behavior)
- [ ] Email/password registration works
- [ ] Email/password login works
- [ ] Logout works
- [ ] Google OAuth button appears
- [ ] Google OAuth login works (no 403 errors!)
- [ ] Password reset email sends
- [ ] Password reset flow works

**Admin Access:**
- [ ] Login as: harriscj@everdiligentconsulting.com
- [ ] Admin dashboard loads
- [ ] Shows "Level 5: Sovereign" access
- [ ] All admin features visible

**Core Features:**
- [ ] Intel Feed displays
- [ ] Articles load correctly
- [ ] Manifesto page displays
- [ ] War Chest/Tribute page loads
- [ ] Payment addresses display
- [ ] All navigation links work
- [ ] Mobile responsive (test on phone or resize browser)

**Technical:**
- [ ] No console errors (F12 → Console)
- [ ] Page load time < 3 seconds
- [ ] Images load correctly
- [ ] Fonts render properly

**Performance Test:**
```bash
curl -o /dev/null -s -w 'Total: %{time_total}s\n' https://sovray.com
# Should be under 2-3 seconds
```

---

## ✅ SUCCESS CRITERIA

**You're done when ALL of these are true:**
- ✅ https://sovray.com loads with green padlock
- ✅ Legal documents display "sovray.com" in text
- ✅ Email/password authentication works
- ✅ Google OAuth works (no 403 errors)
- ✅ Admin dashboard accessible
- ✅ All features operational
- ✅ No console errors
- ✅ Site is fast and responsive

---

## 📊 COMPLETE TIME BREAKDOWN

| Phase | Active Work | Wait Time | Can Skip? |
|-------|-------------|-----------|-----------|
| 0. Rename VM/Directory | 30 min | 5 min downtime | Optional |
| 1. Deploy Code | 15 min | - | No |
| 2. Update DNS | 15 min | - | No |
| 3. Update Nginx | 5 min | - | No |
| 4. DNS Propagation | - | 1-48 hours | No (must wait) |
| 5. SSL Certificates | 5 min | - | No |
| 6. Update Supabase | 5 min | - | No |
| 7. Update Google OAuth | 5 min | 5 min | No |
| 8. Testing | 15 min | - | No |
| **TOTAL** | **~95 min** | **1-48 hours** | - |

**Realistic timeline:** 1.5 hours of work + DNS wait (usually 1-4 hours)

---

## 🆘 TROUBLESHOOTING QUICK REFERENCE

| Problem | Likely Cause | Solution | See Guide |
|---------|--------------|----------|-----------|
| 404 after directory rename | Nginx path wrong | Update root path in Nginx config | `/RENAME_VM_AND_DIRECTORY.md` |
| Git push fails | Need Personal Access Token | Generate at github.com/settings/tokens | `/DEPLOY_CODE_TO_VM.md` |
| Build fails | Missing dependencies | `rm -rf node_modules && npm install` | `/DEPLOY_CODE_TO_VM.md` |
| DNS not resolving | Not propagated yet | Wait, check dnschecker.org | `/VM_DEPLOYMENT_GUIDE.md` |
| Certbot fails | DNS not ready | Wait for DNS to propagate | `/VM_DEPLOYMENT_GUIDE.md` |
| 403 OAuth error | Settings not updated | Update BOTH Supabase AND Google | `/VM_DEPLOYMENT_GUIDE.md` |
| Old domain still shows | Code not deployed | Pull from GitHub, rebuild | `/DEPLOY_CODE_TO_VM.md` |
| Blank page | Build or cache issue | Hard refresh, check dist/ folder | `/DEPLOY_CODE_TO_VM.md` |

---

## 📚 DOCUMENTATION INDEX

**Start here:**
1. **`/COMPLETE_MIGRATION_WORKFLOW.md`** ← You are here (master overview)

**Phase-specific guides:**
2. **`/RENAME_VM_AND_DIRECTORY.md`** ← Phase 0 (optional)
3. **`/DEPLOY_CODE_TO_VM.md`** ← Phase 1 (Git/VM deployment)
4. **`/VM_DEPLOYMENT_GUIDE.md`** ← Phases 2-8 (infrastructure)

**Quick references:**
5. **`/START_HERE_DOMAIN_MIGRATION.md`** ← 1-page overview
6. **`/COMPLETE_CHECKLIST.md`** ← Checkbox version
7. **`/NEXT_STEPS_sovray.com.md`** ← Detailed action items
8. **`/MIGRATION_COMPLETE_SUMMARY.md`** ← Full summary

**Choose your style:**
- **Prefer detailed step-by-step?** → Read `/VM_DEPLOYMENT_GUIDE.md`
- **Prefer checklists?** → Use `/COMPLETE_CHECKLIST.md`
- **Prefer quick overview?** → See `/START_HERE_DOMAIN_MIGRATION.md`
- **Want complete context?** → Read this file

---

## 💡 PRO TIPS FOR SUCCESS

**1. Do renames first (Phase 0)**
- Cleaner to set up new structure before migrating domain
- Easier to test with VM IP before DNS changes

**2. Test at each phase**
- Don't wait until the end to discover problems
- Test with VM IP while DNS propagates

**3. Use version control**
- Commit after each successful phase
- Easy to rollback if needed

**4. Document your changes**
- Write down what you did and when
- Note any customizations you made

**5. Keep backups**
- Backup directory before renaming
- Keep old SSL certs for 1 week
- Export Supabase data before major changes

**6. Test in incognito mode**
- Avoids browser cache issues
- Tests fresh user experience
- Required for OAuth testing

**7. Check logs**
```bash
# Nginx error log
sudo tail -f /var/log/nginx/error.log

# Nginx access log
sudo tail -f /var/log/nginx/access.log
```

---

## ⚠️ CRITICAL WARNINGS

**1. Order matters!**
- Don't skip phases
- Don't jump ahead (especially SSL before DNS)
- Follow the sequence

**2. DNS takes time**
- Be patient - can take 1-48 hours
- Don't panic if it's not instant
- Use dnschecker.org to monitor

**3. Test before deleting**
- Keep backups for at least 1 week
- Verify everything works before cleanup
- Better safe than sorry

**4. Update BOTH Supabase AND Google**
- OAuth won't work if only one is updated
- Both must have matching URLs
- Wait 5 minutes after OAuth changes

**5. Expect some downtime**
- During DNS switchover, site will be unreachable
- Usually 30 minutes to 2 hours
- Plan accordingly (do off-peak if possible)

---

## 🎓 WHAT YOU'LL LEARN

By completing this migration, you'll gain expertise in:
- ✅ DNS management and propagation
- ✅ Nginx web server configuration
- ✅ SSL/TLS certificate generation
- ✅ OAuth 2.0 configuration
- ✅ Git workflow and deployment
- ✅ Linux server administration
- ✅ Debugging production issues
- ✅ Full-stack deployment process

---

## 🎯 DECISION TREE: Where to Start?

**Do you want to rename VM and directory for consistency?**
- **YES** → Start at Phase 0
- **NO** → Start at Phase 1

**Do you already have Git set up and code deployed?**
- **YES** → Skip to Phase 2 (DNS)
- **NO** → Start at Phase 1

**Is DNS already pointing to your VM?**
- **YES** → Skip to Phase 5 (SSL)
- **NO** → Start at Phase 2

**Choose your path and follow the phases in order from your starting point.**

---

## 🔄 ROLLBACK PROCEDURE (If Something Goes Wrong)

**If you need to rollback:**

**1. Restore old directory (if renamed):**
```bash
cd ~
mv sovray sovray.failed
mv thesovereignstandard.backup thesovereignstandard
sudo nano /etc/nginx/sites-available/default
# Change root back to old path
sudo nginx -t && sudo systemctl reload nginx
```

**2. Restore old domain in DNS:**
- Go to Hostinger
- Point A records back to old server (if you had one)
- Or remove sovray.com records

**3. Restore old SSL cert:**
```bash
sudo certbot delete --cert-name sovray.com
sudo certbot --nginx -d thesovereignstandard.com -d www.thesovereignstandard.com
```

**4. Restore old Supabase URLs:**
- Change Site URL back
- Add old redirect URLs back

**5. Restore old Google OAuth:**
- Add old domains back
- Can leave new ones too (doesn't hurt)

---

## ✅ FINAL CHECKLIST

Before you start:
- [ ] You have admin access to Hostinger
- [ ] You have admin access to Google Cloud Console
- [ ] You have admin access to Supabase
- [ ] You have SSH access to your VM
- [ ] You have your GitHub credentials
- [ ] You have backups of current setup
- [ ] You have 2-3 hours available (including wait time)
- [ ] You're ready to learn and troubleshoot

After you complete:
- [ ] sovray.com loads with HTTPS
- [ ] All authentication works
- [ ] All features functional
- [ ] No errors in console
- [ ] Admin dashboard accessible
- [ ] You've tested thoroughly
- [ ] You've documented changes
- [ ] Old backups can be deleted (wait 1 week)

---

## 🚀 READY TO BEGIN?

**Your journey:**
```
Phase 0 → Phase 1 → Phase 2 → Phase 3 → Phase 4 (wait) → Phase 5 → Phase 6 → Phase 7 → Phase 8 → 🎉 DONE
```

**Estimated total time:** 1.5 hours active + DNS wait

**First step:** 
- Want to rename VM/directory? → Open `/RENAME_VM_AND_DIRECTORY.md`
- Skip renaming? → Open `/DEPLOY_CODE_TO_VM.md`

---

**🦅 Your sovereign platform awaits at sovray.com! 🦅**

**Let's make it happen!**
