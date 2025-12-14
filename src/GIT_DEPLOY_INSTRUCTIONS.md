# Git-Based Deployment Instructions for Sovray

## Part 1: Setup Git Repository (Do this ONCE)

### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Name it: `sovray`
3. Make it **Private** (recommended for now)
4. **DO NOT** initialize with README, .gitignore, or license (we already have those)
5. Click "Create repository"

### Step 2: Push Code from Figma Make to GitHub

Download this project from Figma Make, then on your local machine:

```bash
# Unzip the downloaded file
unzip sovray.zip
cd sovray

# Initialize git
git init
git add .
git commit -m "Initial commit - The Sovereign Standard"

# Add GitHub as remote (replace USERNAME with your GitHub username)
git branch -M main
git remote add origin https://github.com/USERNAME/sovray.git
git push -u origin main
```

---

## Part 2: Deploy to Production Server

### Step 1: SSH into Your Server

```bash
ssh harriscj@35.245.234.21
```

### Step 2: Clone Repository

```bash
cd ~
git clone https://github.com/USERNAME/sovray.git
cd sovray
```

### Step 3: Find and Copy Image Assets

First, check if the images from your old installation still exist:

```bash
chmod +x GET_IMAGES.sh
./GET_IMAGES.sh
```

**If all 4 images are found:**
The script will show you copy commands. Run them to copy the images to `src/assets/`.

**If images are NOT found:**
You have two options:

**Option A:** Download from Figma Make
- In Figma Make, the images are available in the assets when you download
- Upload them to the server using:
  ```bash
  # From your local machine
  scp src/assets/*.png harriscj@35.245.234.21:~/sovray/src/assets/
  ```

**Option B:** Use temporary placeholders (not recommended for production)
- We can create placeholder images just to test the deployment

### Step 4: Run Deployment Script

```bash
chmod +x server-deploy.sh
./server-deploy.sh
```

This script will:
- ✅ Install npm dependencies
- ✅ Build the React app
- ✅ Copy to `/var/www/sovray`
- ✅ Set proper permissions
- ✅ Configure Nginx
- ✅ Reload Nginx

### Step 5: Enable HTTPS

```bash
sudo certbot --nginx -d sovray.com -d www.sovray.com
```

Follow the prompts:
- Enter your email
- Agree to terms
- Choose whether to redirect HTTP to HTTPS (recommended: Yes)

### Step 6: Verify Deployment

Visit: **https://sovray.com**

You should see The Sovereign Standard homepage!

---

## Part 3: Future Updates

Whenever you make changes:

```bash
# On your local machine
cd sovray
# Make your changes...
git add .
git commit -m "Description of changes"
git push

# On the server
cd ~/sovray
git pull
./server-deploy.sh
```

---

## Troubleshooting

### Images showing as white squares?

```bash
# Check if images exist
ls -la ~/sovray/src/assets/*.png

# Check if they were copied to production
ls -la /var/www/sovray/assets/*.png

# Check permissions
ls -la /var/www/sovray/assets/
```

### Site not loading?

```bash
# Check Nginx status
sudo systemctl status nginx

# Check Nginx error logs
sudo tail -50 /var/log/nginx/error.log

# Verify files exist
ls -la /var/www/sovray/
```

### Need to rebuild?

```bash
cd ~/sovray
npm run build
sudo rm -rf /var/www/sovray/*
sudo cp -r build/* /var/www/sovray/
sudo chown -R www-data:www-data /var/www/sovray
sudo systemctl reload nginx
```

---

## Important Notes

1. **Image Assets Required:** The 4 PNG files MUST be in `src/assets/` before building
2. **Nginx serves from:** `/var/www/sovray/`
3. **Source code is in:** `~/sovray/`
4. **Domain:** sovray.com (make sure DNS points to 35.245.234.21)
5. **SSL Cert:** Let's Encrypt via Certbot

---

## Quick Reference Commands

```bash
# Deploy latest changes
cd ~/sovray && git pull && ./server-deploy.sh

# View Nginx logs
sudo tail -f /var/log/nginx/error.log

# Restart Nginx
sudo systemctl restart nginx

# Check disk space
df -h

# Check what's running
sudo systemctl status nginx
```
