# 🚀 Deploy Updated Code from Figma Make → GitHub → VM

## 📊 What You Need To Do

Your updated code files are currently **in Figma Make**. You need to:

1. ✅ Export updated files from Figma Make
2. ✅ Update your local GitHub repository
3. ✅ Push changes to GitHub
4. ✅ Pull changes on your VM
5. ✅ Rebuild the React app on your VM

---

## OPTION A: Full Project Update (Recommended)

### STEP 1: Export All Files from Figma Make

**In Figma Make:**

1. Click the **Export** button (if available)
2. OR manually copy/download all files

**Files that MUST be updated on your VM:**
- `/components/auth/LegalDocuments.tsx` (CRITICAL - contains domain changes)
- All other files (optional, but recommended for consistency)

---

### STEP 2: Update Your Local Git Repository

**If you already have the project locally with Git initialized:**

```bash
# Navigate to your local project folder
cd /path/to/your/local/sovereign-standard

# Copy the updated files from Figma Make into this folder
# (Overwrite the existing files)

# Check what changed
git status

# You should see:
# modified: components/auth/LegalDocuments.tsx
# modified: DEPLOYMENT_GUIDE.md
# modified: README_EXPORT.md
# etc.
```

---

### STEP 3: Commit Changes to Git

```bash
# Stage all changed files
git add .

# Commit with a descriptive message
git commit -m "Update domain from thesovereignstandard.com to sovray.com"

# Check commit was successful
git log -1
```

Expected output:
```
commit abc123def456...
Author: Your Name <your.email@example.com>
Date:   Thu Dec 11 2025

    Update domain from thesovereignstandard.com to sovray.com
```

---

### STEP 4: Push to GitHub

```bash
# Push to your GitHub repository
git push origin main
```

**If you get authentication error:**
- You need a Personal Access Token (not password)
- Generate at: https://github.com/settings/tokens
- Use token as password when prompted

Expected output:
```
Enumerating objects: 25, done.
Counting objects: 100% (25/25), done.
Delta compression using up to 8 threads
Compressing objects: 100% (15/15), done.
Writing objects: 100% (15/15), 2.34 KiB | 2.34 MiB/s, done.
Total 15 (delta 10), reused 0 (delta 0)
To https://github.com/your-username/sovereign-standard.git
   abc1234..def5678  main -> main
```

---

### STEP 5: Pull Changes on Your VM

**SSH into your VM:**

```bash
ssh your-username@your-vm-ip
```

**Navigate to project directory:**

```bash
cd ~/thesovereignstandard
```

**Check current status:**

```bash
# See current branch
git branch

# See if there are remote changes
git fetch
git status
```

**Pull the latest changes:**

```bash
git pull origin main
```

Expected output:
```
remote: Enumerating objects: 25, done.
remote: Counting objects: 100% (25/25), done.
remote: Compressing objects: 100% (5/5), done.
remote: Total 15 (delta 10), reused 15 (delta 10), pack-reused 0
Unpacking objects: 100% (15/15), done.
From https://github.com/your-username/sovereign-standard
 * branch            main       -> FETCH_HEAD
   abc1234..def5678  main       -> origin/main
Updating abc1234..def5678
Fast-forward
 components/auth/LegalDocuments.tsx | 8 ++++----
 DEPLOYMENT_GUIDE.md                | 18 +++++++++---------
 README_EXPORT.md                   | 4 ++--
 QUICK_START.md                     | 8 ++++----
 START_HERE.md                      | 12 ++++++------
 EXPORT_PACKAGE_INDEX.md            | 6 +++---
 COMPLETE_DEPLOYMENT_FLOW.md        | 6 +++---
 GITHUB_SETUP.html                  | 3 +--
 8 files changed, 36 insertions(+), 29 deletions(-)
```

---

### STEP 6: Rebuild the React App

**Still on your VM:**

```bash
# Make sure you're in the project directory
cd ~/thesovereignstandard

# Rebuild the React app
npm run build
```

Expected output:
```
> sovereign-platform@1.0.0 build
> vite build

vite v5.x.x building for production...
✓ 1234 modules transformed.
dist/index.html                   0.45 kB │ gzip:  0.30 kB
dist/assets/index-abc123.css     12.34 kB │ gzip:  3.45 kB
dist/assets/index-def456.js     234.56 kB │ gzip: 78.90 kB
✓ built in 5.23s
```

---

### STEP 7: Reload Nginx

**Still on your VM:**

```bash
# Test Nginx config
sudo nginx -t

# Reload Nginx to serve new build
sudo systemctl reload nginx
```

Expected output:
```
nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
```

---

### STEP 8: Verify Update

**Check that files were updated:**

```bash
# Verify LegalDocuments.tsx has the new domain
grep -n "sovray.com" components/auth/LegalDocuments.tsx

# You should see lines with sovray.com
```

**Test in browser (after DNS propagates):**
- Go to https://sovray.com (or your VM IP if DNS not ready)
- Click "Sign Up"
- Check the Terms of Service checkbox link
- Verify it shows "sovray.com" in the legal text

---

## OPTION B: Quick Update (Just Critical Files)

If you only want to update the critical production file:

### STEP 1: Copy Single File to VM

**From your local machine:**

```bash
# Copy just the updated LegalDocuments.tsx
scp /path/to/updated/LegalDocuments.tsx your-username@your-vm-ip:~/thesovereignstandard/components/auth/LegalDocuments.tsx
```

### STEP 2: Rebuild on VM

```bash
ssh your-username@your-vm-ip
cd ~/thesovereignstandard
npm run build
sudo systemctl reload nginx
```

---

## OPTION C: Manual Edit on VM (Not Recommended)

If you can't access the files from Figma Make:

```bash
ssh your-username@your-vm-ip
cd ~/thesovereignstandard
nano components/auth/LegalDocuments.tsx

# Manually change these lines:
# Line 7: TheSovereignStandard.com → sovray.com
# Line 10: TheSovereignStandard.com.app → sovray.com
# Line 15: TheSovereignStandard.com → sovray.com
# Line 35: TheSovereignStandard.com → sovray.com

# Save: Ctrl+X, Y, Enter

# Rebuild
npm run build
sudo systemctl reload nginx
```

---

## 🧪 VERIFICATION CHECKLIST

After deploying:

- [ ] `git pull` on VM completed without errors
- [ ] `npm run build` completed successfully
- [ ] No build errors in console
- [ ] `dist/` folder updated (check timestamp: `ls -la dist/`)
- [ ] Nginx reloaded successfully
- [ ] Site loads (test with VM IP or domain after DNS)
- [ ] Legal documents show "sovray.com" in text

---

## 🆘 TROUBLESHOOTING

### Problem: "Git not initialized" on VM

**Solution:**
```bash
cd ~/thesovereignstandard
git init
git remote add origin https://github.com/your-username/sovereign-standard.git
git fetch
git checkout main
```

### Problem: "Permission denied" when pulling

**Solution:**
```bash
# Generate SSH key on VM
ssh-keygen -t ed25519 -C "your_email@example.com"

# Copy public key
cat ~/.ssh/id_ed25519.pub

# Add to GitHub: Settings → SSH Keys → New SSH Key
# Then change remote to SSH:
git remote set-url origin git@github.com:your-username/sovereign-standard.git
```

### Problem: Merge conflicts

**Solution:**
```bash
# If you edited files directly on VM, you may have conflicts
git status

# See conflicted files
# Option 1: Keep remote version (your new changes)
git checkout --theirs path/to/file
git add path/to/file

# Option 2: Keep local version
git checkout --ours path/to/file
git add path/to/file

# Option 3: Manually edit to resolve
nano path/to/file
# Fix conflicts, save
git add path/to/file

# Complete merge
git commit -m "Resolve merge conflicts"
```

### Problem: Build fails with errors

**Solution:**
```bash
# Clean build
cd ~/thesovereignstandard
rm -rf dist node_modules
npm install
npm run build
```

### Problem: Site still shows old domain

**Causes:**
1. Browser cache - Hard refresh (Ctrl+Shift+R)
2. CDN cache - Wait 5 minutes
3. Nginx serving old build - Check `ls -la dist/` timestamp
4. Files didn't actually update - Verify with `grep sovray.com components/auth/LegalDocuments.tsx`

---

## ⚡ COMPLETE WORKFLOW SUMMARY

```bash
# === ON YOUR LOCAL MACHINE ===

# 1. Update local repo with files from Figma Make
cd /path/to/local/sovereign-standard
# (copy updated files here)

# 2. Commit and push
git add .
git commit -m "Update domain to sovray.com"
git push origin main

# === ON YOUR VM ===

# 3. SSH into VM
ssh your-username@your-vm-ip

# 4. Navigate to project
cd ~/thesovereignstandard

# 5. Pull changes
git pull origin main

# 6. Rebuild
npm run build

# 7. Reload Nginx
sudo systemctl reload nginx

# 8. Verify
grep -n "sovray.com" components/auth/LegalDocuments.tsx

# Done! 🎉
```

---

## 📋 PRE-DEPLOYMENT CHECKLIST

Before you start:

- [ ] You have Git installed locally
- [ ] You have your GitHub repo set up
- [ ] You have SSH access to your VM
- [ ] You have the updated files from Figma Make
- [ ] You have GitHub credentials (Personal Access Token)
- [ ] Your VM has Git installed (`which git`)
- [ ] Your VM project is connected to GitHub repo

---

## 🎯 SUCCESS CRITERIA

You'll know the deployment worked when:

1. ✅ `git pull` on VM shows "Updating abc123..def456"
2. ✅ `npm run build` completes without errors
3. ✅ `ls -la dist/` shows fresh timestamp
4. ✅ Nginx reload succeeds
5. ✅ `grep sovray.com` finds the new domain in files
6. ✅ Browser shows updated content (after DNS and hard refresh)

---

## ⏱️ TIME ESTIMATE

- Export from Figma Make: 5 minutes
- Git commit and push: 2 minutes
- SSH into VM: 1 minute
- Git pull on VM: 1 minute
- Rebuild: 2-5 minutes
- Reload Nginx: 30 seconds
- Verify: 2 minutes

**Total: ~15-20 minutes**

---

## 🔗 RELATED DOCUMENTATION

After deploying code:
1. Update DNS → See `/START_HERE_DOMAIN_MIGRATION.md`
2. Update Nginx → See `/VM_DEPLOYMENT_GUIDE.md`
3. Update SSL → See `/VM_DEPLOYMENT_GUIDE.md`
4. Update Supabase → See `/VM_DEPLOYMENT_GUIDE.md`
5. Update Google OAuth → See `/VM_DEPLOYMENT_GUIDE.md`

---

**🦅 Deploy with confidence! 🦅**

**Next:** After code is deployed, follow `/START_HERE_DOMAIN_MIGRATION.md` for infrastructure updates.
