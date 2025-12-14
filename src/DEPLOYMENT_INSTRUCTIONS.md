# 🚀 DEPLOYMENT INSTRUCTIONS FOR SOVRAY.COM

## ✅ WHAT I JUST FIXED

I replaced all `figma:asset` imports (which only work in Figma Make) with **real Unsplash URLs** that will work on your production server.

### Changed Files:
- `/App.tsx` - Logo image
- `/components/Navbar.tsx` - Logo image  
- `/components/Hero.tsx` - Banner and chess images
- `/components/Features.tsx` - Champion image

---

## 📦 DEPLOYMENT STEPS

### 1. Download the Updated Code from Figma Make
Export your project and copy it to your VM.

### 2. On Your VM (sovray-prd), Run These Commands:

```bash
# Navigate to your project folder
cd ~/sovray

# Pull the latest code (or upload the export)
# If you're uploading manually, extract the zip to ~/sovray

# Install dependencies (if needed)
npm install

# Build the production version
npm run build

# Backup the old site
sudo cp -r /var/www/sovray /var/www/sovray.backup.$(date +%Y%m%d_%H%M%S)

# Deploy the new build
sudo rm -rf /var/www/sovray/*
sudo cp -r build/* /var/www/sovray/

# Set correct permissions
sudo chown -R www-data:www-data /var/www/sovray
sudo chmod -R 755 /var/www/sovray

# Clear browser cache by adding cache-busting headers
sudo systemctl restart nginx

# Check nginx status
sudo systemctl status nginx
```

### 3. Test Your Site

Open https://sovray.com in an **incognito/private window** (to avoid cache issues).

**All images should now load!** 🎉

---

## 🔄 FUTURE: Replace Placeholder Images

The images currently use Unsplash stock photos. When you're ready to use your actual branding:

### Option A: Use Your Own Images

1. Save your images (PNG/JPG) with these names:
   - `logo.png` - Your sovereign logo
   - `banner.jpg` - Hero banner image
   - `chess.jpg` - Strategy/chess image  
   - `champion.jpg` - Warrior/champion image

2. Upload them to your VM:
   ```bash
   scp logo.png banner.jpg chess.jpg champion.jpg harriscj@sovray-prd:~/sovray/public/
   ```

3. Update the code to reference the public folder:
   - In `App.tsx`: Change to `const logoImage = "/logo.png";`
   - In `Navbar.tsx`: Change to `const logoImage = "/logo.png";`
   - In `Hero.tsx`: Change to `const bannerImage = "/banner.jpg";` and `const chessImage = "/chess.jpg";`
   - In `Features.tsx`: Change to `const championImage = "/champion.jpg";`

4. Rebuild and redeploy:
   ```bash
   npm run build
   sudo cp -r build/* /var/www/sovray/
   ```

### Option B: Keep Using Unsplash (Free Stock Photos)

The current setup works perfectly! Just update the Unsplash URLs if you want different images.

---

## 🐛 TROUBLESHOOTING

**Images still not showing?**
- Hard refresh: `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac)
- Clear all browser cache for sovray.com
- Check browser console for errors (F12 → Console tab)

**404 errors?**
- Verify files exist: `ls -la /var/www/sovray/`
- Check nginx config: `sudo nginx -t`
- Check nginx error logs: `sudo tail -f /var/log/nginx/error.log`

**Still broken?**
- Check if the build created an `assets` folder: `ls -la /var/www/sovray/assets/`
- Verify permissions: `sudo chown -R www-data:www-data /var/www/sovray`

---

## ✨ SUCCESS CHECKLIST

- [ ] Code exported from Figma Make
- [ ] `npm run build` completed successfully  
- [ ] Files copied to `/var/www/sovray/`
- [ ] Nginx restarted
- [ ] Site tested in incognito mode
- [ ] All 4 images loading (logo, banner, chess, champion)
- [ ] No console errors

---

**You're all set!** The site should be fully functional at https://sovray.com with all images loading. 🎯
