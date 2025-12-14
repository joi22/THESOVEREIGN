# 🔄 Rename VM Instance & Project Directory for sovray.com

## 📊 Overview

With your new domain `sovray.com`, you should update:
1. **VM instance name** in Google Cloud Console (cosmetic, but good for organization)
2. **Project directory** on the VM (functional change - requires config updates)

---

## OPTION A: Rename VM Instance (Cosmetic Only)

### What This Changes
- VM instance name in Google Cloud Console
- How you identify the VM in your project list
- **Does NOT change:** IP address, hostname, or any functionality

### What Stays The Same
- External IP address (keep using this for DNS)
- All configurations
- SSH access
- Everything continues working

### Steps to Rename VM Instance

**In Google Cloud Console:**

1. Go to: https://console.cloud.google.com/compute/instances
2. Find your current VM instance (probably named "sovereign-standard" or similar)
3. **STOP the instance** (important - can't rename while running)
   - Click the 3 dots menu → Stop
   - Wait for status to show "STOPPED"
4. Click the 3 dots menu → **Edit**
5. Change **Name** field to: `sovray-production` (or `sovray-vm`, `sovray-app`, etc.)
6. Scroll down → Click **Save**
7. **START the instance**
   - Click the 3 dots menu → Start
   - Wait for status to show "RUNNING"

**Verification:**
```bash
# SSH still works with same IP
ssh your-username@your-vm-ip

# Everything runs normally
```

### Downtime
⚠️ **Yes, ~2-5 minutes** while VM stops and restarts

### Recommended New Name
- `sovray-production` (clear purpose)
- `sovray-vm` (simple)
- `sovray-app` (descriptive)
- `sovray-web-server` (very descriptive)

---

## OPTION B: Rename Project Directory (Functional Change)

### What This Changes
- Directory path: `~/thesovereignstandard/` → `~/sovray/`
- Nginx configuration (must update)
- All file paths that reference the directory
- **Functionality:** Requires config updates to work

### What Stays The Same
- VM instance name (unless you also do Option A)
- External IP address
- All code and files (just in a different location)

### ⚠️ IMPORTANT DECISION

**When should you do this?**

**Option B1: Before deploying updated code (Cleaner)**
- Rename directory first
- Clone fresh from GitHub into new directory
- Configure everything for new path
- Simpler, cleaner approach

**Option B2: After deploying updated code (More complex)**
- Rename existing directory
- Update all configs to point to new path
- More steps, but preserves existing setup

**I recommend Option B1 (rename first, then deploy).**

---

## OPTION B1: Rename Directory - Clean Approach (RECOMMENDED)

### STEP 1: Backup Current Setup

**SSH into your VM:**
```bash
ssh your-username@your-vm-ip
cd ~
```

**Check what's currently running:**
```bash
# Note your current directory
pwd
ls -la

# Check Nginx config
cat /etc/nginx/sites-available/default | grep root
```

**Backup existing directory (just in case):**
```bash
# Create backup
cp -r ~/thesovereignstandard ~/thesovereignstandard.backup

# Or create compressed backup
tar -czf thesovereignstandard-backup-$(date +%Y%m%d).tar.gz ~/thesovereignstandard
```

---

### STEP 2: Create New Directory with New Name

```bash
cd ~

# Create new directory
mkdir sovray

# Verify
ls -la | grep sovray
```

---

### STEP 3: Clone GitHub Repo into New Directory

**If using HTTPS:**
```bash
cd ~/sovray
git clone https://github.com/your-username/sovereign-standard.git .

# Note the dot (.) at the end - clones INTO current directory
```

**If using SSH:**
```bash
cd ~/sovray
git clone git@github.com:your-username/sovereign-standard.git .
```

**Verify:**
```bash
ls -la ~/sovray
# Should see: components/, supabase/, package.json, etc.
```

---

### STEP 4: Install Dependencies & Build

```bash
cd ~/sovray

# Install dependencies
npm install

# Build the app
npm run build

# Verify dist folder exists
ls -la dist/
```

---

### STEP 5: Update Nginx Configuration

**Edit Nginx config:**
```bash
sudo nano /etc/nginx/sites-available/default
```

**Find and update these lines:**

**OLD:**
```nginx
server {
    listen 80;
    listen [::]:80;
    
    server_name sovray.com www.sovray.com;
    
    # OLD PATH:
    root /home/YOUR_USERNAME/thesovereignstandard/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

**NEW:**
```nginx
server {
    listen 80;
    listen [::]:80;
    
    server_name sovray.com www.sovray.com;
    
    # NEW PATH:
    root /home/YOUR_USERNAME/sovray/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

**Replace `YOUR_USERNAME`** with your actual username.

**To find your username:**
```bash
whoami
```

**Save:** Ctrl+X, Y, Enter

---

### STEP 6: Test & Reload Nginx

```bash
# Test config
sudo nginx -t

# Should show:
# nginx: configuration file /etc/nginx/nginx.conf test is successful
```

**If test fails:**
- Check for typos in path
- Make sure `/home/username/sovray/dist` exists
- Verify username is correct

**If test succeeds:**
```bash
# Reload Nginx
sudo systemctl reload nginx
```

---

### STEP 7: Update SSL Certificate Paths (If Needed)

**Check if Certbot updated Nginx config with HTTPS:**
```bash
sudo cat /etc/nginx/sites-available/default | grep ssl
```

**If you see SSL configuration, look for paths like:**
```nginx
root /home/YOUR_USERNAME/thesovereignstandard/dist;
```

**Update to:**
```nginx
root /home/YOUR_USERNAME/sovray/dist;
```

**Then:**
```bash
sudo nginx -t
sudo systemctl reload nginx
```

---

### STEP 8: Verify Everything Works

**Test locally on VM:**
```bash
curl -I http://localhost
# Should show: HTTP/1.1 200 OK
```

**Test with domain (after DNS propagates):**
```bash
curl -I https://sovray.com
# Should show: HTTP/2 200
```

**Test in browser:**
- Visit https://sovray.com
- Check that site loads
- Verify no errors in console
- Test authentication

---

### STEP 9: Clean Up Old Directory (Optional)

**Only do this after verifying everything works!**

```bash
# Remove backup (if everything works)
rm -rf ~/thesovereignstandard.backup

# OR remove compressed backup
rm ~/thesovereignstandard-backup-*.tar.gz

# Remove old directory (BE CAREFUL - VERIFY FIRST)
rm -rf ~/thesovereignstandard
```

⚠️ **Warning:** This is permanent. Make absolutely sure the new directory works first.

---

## OPTION B2: Rename Directory - In-Place Approach

### STEP 1: Stop Nginx (Prevent Access During Migration)

```bash
sudo systemctl stop nginx
```

---

### STEP 2: Rename Directory

```bash
cd ~

# Rename directory
mv thesovereignstandard sovray

# Verify
ls -la | grep sovray
```

---

### STEP 3: Update Nginx Configuration

```bash
sudo nano /etc/nginx/sites-available/default

# Change:
# root /home/YOUR_USERNAME/thesovereignstandard/dist;
# TO:
# root /home/YOUR_USERNAME/sovray/dist;

# Save: Ctrl+X, Y, Enter
```

---

### STEP 4: Test & Start Nginx

```bash
# Test config
sudo nginx -t

# Start Nginx
sudo systemctl start nginx
```

---

### STEP 5: Verify

```bash
curl -I http://localhost
# Should show: HTTP/1.1 200 OK
```

---

## COMPARISON: Which Option for Directory?

| Factor | B1: Clean Approach | B2: In-Place |
|--------|-------------------|--------------|
| **Complexity** | Simple, fresh start | Moderate, some gotchas |
| **Downtime** | ~5 minutes | ~2 minutes |
| **Risk** | Low (fresh clone) | Medium (moving files) |
| **Recommended** | ✅ **YES** | If you need to preserve local changes |
| **When to use** | Standard case | Have uncommitted changes |

**I recommend B1 (Clean Approach)** - it's simpler and less error-prone.

---

## RECOMMENDED WORKFLOW: Both Renames

### Phase 1: Rename Directory First (30 min)

1. Backup current directory
2. Create new directory: `~/sovray/`
3. Clone GitHub repo into new directory
4. Install dependencies
5. Build app
6. Update Nginx config
7. Test & reload Nginx
8. Verify everything works
9. Remove old directory

### Phase 2: Rename VM Instance (5 min + downtime)

1. Stop VM in Google Cloud Console
2. Edit → Change name to `sovray-production`
3. Save
4. Start VM
5. Verify still works

### Phase 3: Continue with Domain Migration

Now follow `/START_HERE_DOMAIN_MIGRATION.md`:
1. Update DNS
2. Update Nginx server_name
3. Generate SSL certificates
4. Update Supabase
5. Update Google OAuth
6. Test

---

## COMPLETE UPDATED WORKFLOW

### Stage 1: Prepare VM (Your Question)
- [ ] Backup existing directory
- [ ] Create new directory: `~/sovray/`
- [ ] Clone code into new directory
- [ ] Build app
- [ ] Update Nginx to point to new directory
- [ ] Test and verify
- [ ] (Optional) Rename VM instance in Google Cloud

### Stage 2: Deploy Code (Git/GitHub)
- [ ] Export files from Figma Make
- [ ] Commit to Git
- [ ] Push to GitHub
- [ ] Pull on VM: `cd ~/sovray && git pull`
- [ ] Rebuild: `npm run build`
- [ ] Reload Nginx

### Stage 3: Update Infrastructure
- [ ] Update Hostinger DNS
- [ ] Update Nginx server_name
- [ ] Wait for DNS propagation
- [ ] Generate SSL certificates
- [ ] Update Supabase URLs
- [ ] Update Google OAuth
- [ ] Test everything

---

## 📋 SUMMARY OF NAME CHANGES

| Item | Old Name | New Name | Impact |
|------|----------|----------|--------|
| **Domain** | thesovereignstandard.com | sovray.com | High - requires DNS, SSL, OAuth |
| **VM Instance** | (your current name) | sovray-production | Low - cosmetic only |
| **Directory** | ~/thesovereignstandard/ | ~/sovray/ | Medium - requires Nginx config update |
| **Code references** | thesovereignstandard.com | sovray.com | High - already done ✅ |

---

## ⏱️ TIME ESTIMATES

| Task | Time | Downtime |
|------|------|----------|
| Rename directory (clean) | 30 min | 5 min |
| Rename directory (in-place) | 15 min | 2 min |
| Rename VM instance | 5 min | 3 min |
| Update Nginx config | 5 min | 0 min |
| **TOTAL** | **30-40 min** | **5-8 min** |

---

## 🆘 TROUBLESHOOTING

### Problem: Nginx shows 404 after rename

**Cause:** Path in Nginx config doesn't match actual directory

**Solution:**
```bash
# Check what Nginx is looking for
sudo cat /etc/nginx/sites-available/default | grep root

# Check what actually exists
ls -la ~/sovray/dist/

# Make sure they match
```

### Problem: Git pull fails in new directory

**Cause:** Git remote not set up or wrong branch

**Solution:**
```bash
cd ~/sovray
git remote -v
# Should show your GitHub repo

# If not:
git remote add origin https://github.com/your-username/sovereign-standard.git
git fetch
git checkout main
```

### Problem: Build fails in new directory

**Cause:** Dependencies not installed or wrong Node version

**Solution:**
```bash
cd ~/sovray
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Problem: Old directory still being used

**Cause:** Nginx config not updated

**Solution:**
```bash
# Check current Nginx config
sudo nginx -t

# Look for path errors
sudo cat /etc/nginx/sites-available/default | grep root

# Update path, then:
sudo nginx -t
sudo systemctl reload nginx
```

---

## 💡 PRO TIPS

1. **Do directory rename BEFORE domain migration** - cleaner workflow
2. **Test on VM IP first** - verify new directory works before DNS changes
3. **Keep backup for 1 week** - in case you need to rollback
4. **Use consistent naming** - `sovray` everywhere for clarity
5. **Document your changes** - write down what you did and when

---

## 🎯 RECOMMENDED NAMING CONVENTION

**VM Instance Name:**
```
sovray-production
```
or
```
sovray-web-01
```

**Project Directory:**
```
~/sovray/
```
or
```
~/sovray-app/
```

**I recommend the simplest:**
- VM: `sovray-production`
- Directory: `~/sovray/`

---

## ✅ UPDATED MASTER CHECKLIST

With directory and VM rename included:

### Phase 0: Rename & Reorganize (30 min)
- [ ] Backup existing directory
- [ ] Create `~/sovray/` directory
- [ ] Clone repo into new directory
- [ ] Build app
- [ ] Update Nginx config paths
- [ ] Test and verify
- [ ] (Optional) Rename VM instance

### Phase 1: Code Deployment (15 min)
- [ ] Export files from Figma Make
- [ ] Commit and push to GitHub
- [ ] Pull on VM: `cd ~/sovray && git pull`
- [ ] Rebuild and reload

### Phase 2-7: Infrastructure Updates
- [ ] DNS, Nginx, SSL, Supabase, OAuth, Testing
- [ ] (See `/COMPLETE_CHECKLIST.md`)

---

## 🔗 UPDATED FILE PATHS FOR ALL GUIDES

After renaming directory, all commands change from:
```bash
cd ~/thesovereignstandard
```

To:
```bash
cd ~/sovray
```

This affects:
- `/DEPLOY_CODE_TO_VM.md`
- `/VM_DEPLOYMENT_GUIDE.md`
- `/START_HERE_DOMAIN_MIGRATION.md`
- `/COMPLETE_CHECKLIST.md`

**Just mentally substitute `~/sovray` wherever you see `~/thesovereignstandard`.**

---

## ⚠️ CRITICAL DECISION POINT

**Should you rename the directory?**

**YES, if:**
- ✅ You want complete consistency with new branding
- ✅ You're comfortable with server configuration
- ✅ You have time for ~30 minutes of work
- ✅ You like clean, organized systems

**NO, if:**
- ❌ You want to minimize changes
- ❌ You're not confident with Nginx configuration
- ❌ The current setup works and you don't want to risk breaking it
- ❌ Directory name doesn't matter to you

**My recommendation:** **YES, rename it.** It's worth the 30 minutes for long-term consistency and clarity.

---

**🦅 Ready to rename for complete sovereign branding! 🦅**

**Next step:** Decide if you want to rename, then follow the appropriate steps in this guide.
