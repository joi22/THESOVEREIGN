# 🚀 COMPLETE DEPLOYMENT GUIDE - START HERE

## ⚡ Quick Overview

You're deploying **The Sovereign Standard** to **sovray.com** on a Google Cloud VM.

**CRITICAL ISSUE:** Your images use `figma:asset` imports which don't work outside Figma Make.
- ✅ I've fixed all the code
- ⚠️ You still need to add the 4 PNG files

---

## 📋 PART 1: FIX IMAGES (Do This FIRST!)

### Option A: Run Setup Script (EASIEST)

```bash
# On your local machine, in the sovray project folder:
chmod +x setup-images.sh
./setup-images.sh

# Choose option 1 to download high-quality Unsplash placeholders
# Or option 2 to add your own images manually
```

### Option B: Add Your Own Images

```bash
# Create assets folder
mkdir -p src/assets

# Add these 4 files (export from Figma or use your own):
# src/assets/6559e7c59a1f22e1d408c8064b2f30252176d549.png (Logo)
# src/assets/6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png (Hero banner)
# src/assets/c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png (Chess image)
# src/assets/ff4669d30ae964c8788be401fc655feeb88f0093.png (Champion)
```

### Verify Images Exist

```bash
ls -la src/assets/*.png

# Should show 4 PNG files
```

**🚨 DO NOT SKIP THIS!** Without images, your site will have broken/white squares.

---

## 📋 PART 2: CREATE NEW GOOGLE CLOUD VM

### Step 1: Create VM Instance

Go to: https://console.cloud.google.com/compute/instances

```
Name: sovry-prod
Region: us-central1
Zone: us-central1-a
Machine type: e2-medium (2 vCPU, 4 GB RAM)

Boot disk:
  OS: Ubuntu 22.04 LTS
  Size: 30 GB

Firewall:
  ✓ Allow HTTP traffic
  ✓ Allow HTTPS traffic

Click "CREATE"
```

### Step 2: Reserve Static IP

```
Navigation Menu → VPC Network → IP Addresses
Click "RESERVE EXTERNAL STATIC ADDRESS"

Name: sovray-static-ip
Region: Same as VM (us-central1)
Attached to: sovry-prod

Note the IP address (e.g., 35.245.234.21)
```

### Step 3: Update DNS

Go to your domain registrar (where you bought sovray.com):

```
Add A Records:

Type: A
Name: @
Value: 35.245.234.21
TTL: 3600

Type: A
Name: www
Value: 35.245.234.21
TTL: 3600
```

Wait 5-10 minutes for DNS to propagate.

---

## 📋 PART 3: SETUP SERVER

### Step 1: SSH to Server

```bash
ssh harriscj@35.245.234.21
# Accept fingerprint when prompted
```

### Step 2: Update System

```bash
sudo apt update
sudo apt upgrade -y
```

### Step 3: Install Node.js 20

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Verify
node -v   # Should show v20.x.x
npm -v    # Should show 10.x.x
```

### Step 4: Install Nginx

```bash
sudo apt install nginx -y
sudo systemctl start nginx
sudo systemctl enable nginx
```

### Step 5: Install Certbot (SSL)

```bash
sudo apt install certbot python3-certbot-nginx -y
```

### Step 6: Install Git

```bash
sudo apt install git -y
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

---

## 📋 PART 4: PUSH CODE TO GITHUB

### On Your Local Machine:

```bash
# Navigate to your sovray folder
cd ~/Downloads/sovray  # Or wherever you have it

# Verify images exist (CRITICAL!)
ls -la src/assets/*.png

# Initialize Git
git init
git add .
git commit -m "Initial commit - The Sovereign Standard"

# Set main branch
git branch -M main

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/sovray.git

# Push
git push -u origin main

# You may need a Personal Access Token from:
# https://github.com/settings/tokens
```

---

## 📋 PART 5: DEPLOY TO SERVER

### Step 1: Clone Repository

```bash
# On server:
cd ~
git clone https://github.com/YOUR_USERNAME/sovray.git
cd sovray
```

### Step 2: Install & Build

```bash
# Install dependencies
npm install

# Build production bundle
npm run build

# Verify images in build
ls -la build/assets/*.png
# Should see your 4 images (may have hashed names)
```

### Step 3: Deploy to Web Root

```bash
# Create production directory
sudo mkdir -p /var/www/sovray

# Copy built files
sudo cp -r build/* /var/www/sovray/

# Set ownership
sudo chown -R www-data:www-data /var/www/sovray

# Set permissions
sudo chmod -R 755 /var/www/sovray

# Verify
ls -la /var/www/sovray/
```

### Step 4: Configure Nginx

```bash
sudo tee /etc/nginx/sites-available/sovray > /dev/null <<'EOF'
server {
    listen 80;
    server_name sovray.com www.sovray.com;

    root /var/www/sovray;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;

    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/json;
}
EOF
```

### Step 5: Enable Site

```bash
# Enable site
sudo ln -sf /etc/nginx/sites-available/sovray /etc/nginx/sites-enabled/

# Remove default
sudo rm -f /etc/nginx/sites-enabled/default

# Test config
sudo nginx -t

# Restart
sudo systemctl restart nginx
```

### Step 6: Test HTTP

Open browser: http://sovray.com

Should see your site (without HTTPS yet).

---

## 📋 PART 6: ENABLE HTTPS (SSL)

### Step 1: Verify DNS

```bash
# From your local machine:
nslookup sovray.com
# Should show your server IP

ping sovray.com
# Should ping successfully
```

### Step 2: Run Certbot

```bash
# On server:
sudo certbot --nginx -d sovray.com -d www.sovray.com

# Follow prompts:
# - Enter email
# - Agree to terms (Y)
# - Redirect to HTTPS (recommended - choose 2)
```

### Step 3: Test Auto-Renewal

```bash
sudo certbot renew --dry-run
```

### Step 4: Verify HTTPS

Open browser: https://sovray.com

Should see:
- ✅ Green padlock
- ✅ Site loads
- ✅ Images display (not white squares!)
- ✅ No mixed content warnings

---

## 📋 PART 7: CONFIGURE GOOGLE OAUTH

### Update Google Cloud Console

Go to: https://console.cloud.google.com/apis/credentials

Find your OAuth 2.0 Client ID → Edit:

**Authorized JavaScript origins:**
```
https://sovray.com
https://www.sovray.com
```

**Authorized redirect URIs:**
```
https://scmkektkoqjaumjrcghh.supabase.co/auth/v1/callback
```

Click **SAVE**.

### Test Authentication

1. Visit: https://sovray.com
2. Click "ENTER PYRAMID"
3. Try "Continue with Google"
4. Should see Google login with sovray.com branding ✓
5. Sign in successfully ✓

---

## 📋 PART 8: FUTURE UPDATES

### Quick Deploy Script

```bash
# On server:
cd ~/sovray
./server-deploy.sh

# This script:
# - Pulls latest code from GitHub
# - Installs dependencies
# - Builds project
# - Deploys to /var/www/sovray
# - Reloads Nginx
```

### Manual Deploy

```bash
# On local machine:
git add .
git commit -m "Your changes"
git push

# On server:
cd ~/sovray
git pull
npm install  # Only if dependencies changed
npm run build
sudo cp -r build/* /var/www/sovray/
sudo systemctl reload nginx
```

---

## ✅ FINAL VERIFICATION CHECKLIST

Before considering deployment complete:

### Images
- [ ] All 4 PNG files exist in `src/assets/`
- [ ] Images display in build folder
- [ ] Images display on production site
- [ ] No white squares or broken images

### Infrastructure
- [ ] VM created with static IP
- [ ] DNS A records point to server
- [ ] Node.js 20 installed
- [ ] Nginx running
- [ ] SSL certificate active

### Application
- [ ] Code pushed to GitHub
- [ ] Code cloned to server
- [ ] Build successful
- [ ] Files deployed to `/var/www/sovray`
- [ ] Site loads at https://sovray.com
- [ ] Google OAuth works
- [ ] Email signup works
- [ ] Mobile responsive

### Testing
- [ ] Homepage loads
- [ ] Hero images display
- [ ] Logo in navbar displays
- [ ] Features section images display
- [ ] Authentication modal opens
- [ ] Google login redirects properly
- [ ] Dashboard accessible after login
- [ ] No console errors
- [ ] SSL certificate valid

---

## 🐛 TROUBLESHOOTING

### Problem: Images showing as white squares

```bash
# Check source
ls -la ~/sovray/src/assets/*.png

# Rebuild
cd ~/sovray
npm run build

# Check build output
ls -la build/assets/*.png

# Redeploy
sudo cp -r build/* /var/www/sovray/
sudo systemctl reload nginx
```

### Problem: Site not loading

```bash
# Check Nginx status
sudo systemctl status nginx

# Check logs
sudo tail -50 /var/log/nginx/error.log

# Restart Nginx
sudo systemctl restart nginx
```

### Problem: SSL errors

```bash
# Check certificate
sudo certbot certificates

# Renew if needed
sudo certbot renew --force-renewal

# Restart Nginx
sudo systemctl restart nginx
```

### Problem: 502 Bad Gateway

```bash
# Check if files exist
ls -la /var/www/sovray/

# Check Nginx config
sudo nginx -t

# Fix config and restart
sudo systemctl restart nginx
```

---

## 📝 IMPORTANT NOTES

1. **Images are CRITICAL** - The site won't look right without them
2. **DNS takes time** - Wait 5-10 minutes after updating DNS
3. **SSL requires DNS** - Can't get SSL until DNS is working
4. **Placeholders are OK** - Use Unsplash images temporarily, replace with real ones later
5. **Test thoroughly** - Check all features before marking complete

---

## 🎯 QUICK START SUMMARY

```bash
# 1. Fix images (local machine)
cd ~/sovray
./setup-images.sh

# 2. Push to GitHub
git init && git add . && git commit -m "Initial" && git push

# 3. Create VM in Google Cloud
# (Use web console)

# 4. Setup server (SSH to server)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs nginx certbot python3-certbot-nginx git

# 5. Deploy code
git clone https://github.com/YOUR_USERNAME/sovray.git
cd sovray && npm install && npm run build
sudo cp -r build/* /var/www/sovray/

# 6. Configure Nginx
# (Use config from Part 5)

# 7. Enable SSL
sudo certbot --nginx -d sovray.com -d www.sovray.com

# 8. Test
# Visit https://sovray.com
```

---

## 📚 ADDITIONAL RESOURCES

- **Images Guide:** `/IMAGES_CRITICAL_README.md`
- **Asset Details:** `/src/assets/README_IMAGES.md`
- **Setup Script:** `/setup-images.sh`
- **Deploy Script:** `/server-deploy.sh`

---

**YOU'RE READY! Start with Part 1 (Fix Images), then follow each part in order.**

Good luck! 🚀
