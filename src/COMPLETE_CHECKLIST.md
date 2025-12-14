# ✅ COMPLETE MIGRATION CHECKLIST: sovray.com

## 🎯 THE COMPLETE WORKFLOW

### Phase 1: Code Deployment (15 min)
- [ ] Export updated files from Figma Make
- [ ] Commit to local Git repo: `git add . && git commit -m "Update domain to sovray.com"`
- [ ] Push to GitHub: `git push origin main`
- [ ] SSH to VM: `ssh your-username@your-vm-ip`
- [ ] Pull changes: `cd ~/thesovereignstandard && git pull origin main`
- [ ] Rebuild: `npm run build`
- [ ] Reload Nginx: `sudo systemctl reload nginx`
- [ ] Verify: `grep sovray.com components/auth/LegalDocuments.tsx`

**See:** `/DEPLOY_CODE_TO_VM.md` for detailed instructions

---

### Phase 2: DNS Configuration (15 min)
- [ ] Get VM IP: `curl ifconfig.me`
- [ ] Login to Hostinger: https://hpanel.hostinger.com
- [ ] Go to: Domains → sovray.com → DNS
- [ ] Add A record: `@` → `YOUR_VM_IP` → TTL: 3600
- [ ] Add A record: `www` → `YOUR_VM_IP` → TTL: 3600
- [ ] Save changes

---

### Phase 3: Nginx Configuration (5 min)
- [ ] SSH to VM: `ssh your-username@your-vm-ip`
- [ ] Edit config: `sudo nano /etc/nginx/sites-available/default`
- [ ] Update line: `server_name sovray.com www.sovray.com;`
- [ ] Test: `sudo nginx -t`
- [ ] Reload: `sudo systemctl reload nginx`

---

### Phase 4: DNS Propagation Wait (1-48 hours)
- [ ] Check status: https://dnschecker.org/#A/sovray.com
- [ ] Wait for IP to appear globally (usually 1-4 hours)
- [ ] Clear local DNS cache if needed
- [ ] Test with: `ping sovray.com` (should show your VM IP)

---

### Phase 5: SSL Certificates (5 min)
⚠️ **Only after DNS propagates!**

- [ ] Delete old cert: `sudo certbot delete --cert-name thesovereignstandard.com`
- [ ] Generate new: `sudo certbot --nginx -d sovray.com -d www.sovray.com`
- [ ] Answer prompts: email, agree, no share, yes redirect
- [ ] Verify: `sudo certbot certificates` (should show sovray.com)
- [ ] Test: `curl -I https://sovray.com` (should show HTTP/2 200)

---

### Phase 6: Supabase Configuration (5 min)
- [ ] Open: https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh
- [ ] Go to: Authentication → URL Configuration
- [ ] Update Site URL: `https://sovray.com`
- [ ] Add Redirect URLs:
  - [ ] `https://sovray.com`
  - [ ] `https://sovray.com/**`
  - [ ] `https://www.sovray.com`
  - [ ] `https://www.sovray.com/**`
  - [ ] `http://localhost:5173/**`
- [ ] Remove old URLs (thesovereignstandard.com, thesovreignstandard.com)
- [ ] Click Save

---

### Phase 7: Google OAuth Configuration (5 min)
- [ ] Open: https://console.cloud.google.com/apis/credentials
- [ ] Find OAuth 2.0 Client ID → Click Edit
- [ ] Authorized JavaScript origins - ADD:
  - [ ] `https://sovray.com`
  - [ ] `https://www.sovray.com`
- [ ] Authorized JavaScript origins - REMOVE:
  - [ ] `https://thesovereignstandard.com`
  - [ ] `https://www.thesovereignstandard.com`
  - [ ] `https://thesovreignstandard.com`
- [ ] Authorized redirect URIs - ADD:
  - [ ] `https://sovray.com/auth/callback`
  - [ ] `https://www.sovray.com/auth/callback`
- [ ] Authorized redirect URIs - REMOVE:
  - [ ] `https://thesovereignstandard.com/auth/callback`
  - [ ] `https://www.thesovereignstandard.com/auth/callback`
  - [ ] `https://thesovreignstandard.com/auth/callback`
- [ ] Keep these:
  - [ ] `https://scmkektkoqjaumjrcghh.supabase.co`
  - [ ] `https://scmkektkoqjaumjrcghh.supabase.co/auth/v1/callback`
  - [ ] `http://localhost:5173`
  - [ ] `http://localhost:5173/auth/callback`
- [ ] Click Save
- [ ] Wait 5 minutes for changes to propagate

---

### Phase 8: Final Testing (10 min)
- [ ] Visit: https://sovray.com
- [ ] Check: Green padlock (SSL working)
- [ ] Check: No certificate warnings
- [ ] Check: Page loads correctly
- [ ] Check: No console errors
- [ ] Test: Email/password registration
- [ ] Test: Email/password login
- [ ] Test: Google OAuth login (should work, no 403)
- [ ] Test: Password reset email sends
- [ ] Test: Terms checkbox prevents signup when unchecked
- [ ] Test: Admin login (harriscj@everdiligentconsulting.com)
- [ ] Test: Admin dashboard loads (Level 5 access)
- [ ] Test: Intel Feed displays
- [ ] Test: Manifesto displays
- [ ] Test: War Chest/Tribute page loads
- [ ] Test: All navigation works
- [ ] Verify: Legal documents show "sovray.com" in text

---

## ⏱️ TIME BREAKDOWN

| Phase | Active Time | Wait Time |
|-------|-------------|-----------|
| Code Deployment | 15 min | - |
| DNS Configuration | 15 min | - |
| Nginx Configuration | 5 min | - |
| DNS Propagation | - | 1-48 hours |
| SSL Certificates | 5 min | - |
| Supabase Configuration | 5 min | - |
| Google OAuth Configuration | 5 min | - |
| Final Testing | 10 min | - |
| **TOTAL** | **60 min** | **1-48 hours** |

---

## 🆘 QUICK TROUBLESHOOTING

| Problem | Solution |
|---------|----------|
| Git push fails | Use Personal Access Token from https://github.com/settings/tokens |
| Git pull conflicts | `git stash && git pull && git stash pop` |
| Build fails | `rm -rf dist node_modules && npm install && npm run build` |
| DNS not resolving | Wait longer, check dnschecker.org |
| Certbot fails | DNS not propagated yet - wait and retry |
| 403 OAuth error | Update BOTH Supabase AND Google Console, wait 5 min |
| Blank page | Hard refresh (Ctrl+Shift+R) or clear cache |
| Old domain still shows | Check file: `grep sovray.com components/auth/LegalDocuments.tsx` |

---

## 📚 DOCUMENTATION REFERENCE

| File | Purpose |
|------|---------|
| `/DEPLOY_CODE_TO_VM.md` | Complete Git/VM deployment guide |
| `/START_HERE_DOMAIN_MIGRATION.md` | Quick 7-step overview |
| `/VM_DEPLOYMENT_GUIDE.md` | Detailed infrastructure guide |
| `/NEXT_STEPS_sovray.com.md` | Action items with commands |
| `/MIGRATION_COMPLETE_SUMMARY.md` | Full migration summary |
| `/COMPLETE_CHECKLIST.md` | This file - complete checklist |

---

## ⚠️ CRITICAL WARNINGS

1. **DO NOT skip Phase 1** - Code must be deployed first
2. **DO NOT run Certbot before DNS propagates** - It will fail
3. **DO NOT test OAuth until BOTH Supabase AND Google are updated**
4. **DO NOT forget to wait 5 minutes after OAuth changes**
5. **DO test in incognito mode** - Avoids browser cache issues

---

## ✅ YOU'RE DONE WHEN...

All of these are true:
- ✅ `https://sovray.com` loads with green padlock
- ✅ Legal terms display "sovray.com" in text
- ✅ Email/password authentication works
- ✅ Google OAuth works (no 403 errors)
- ✅ Admin dashboard accessible
- ✅ All features operational
- ✅ No console errors

---

## 🎯 START HERE

**Step 1:** Open `/DEPLOY_CODE_TO_VM.md`  
**Step 2:** Follow this checklist in order  
**Step 3:** Check off each item as you complete it  

---

**🦅 Make sovray.com sovereign! 🦅**

**Estimated completion time:** ~1 hour active + DNS wait
