# 🚨 CRITICAL: IMAGES ARE MISSING

## The Problem

Your code uses `figma:asset` imports like this:

```typescript
import logoImage from "figma:asset/6559e7c59a1f22e1d408c8064b2f30252176d549.png";
```

**This only works inside Figma Make's environment.** When you download/export the project:
- ❌ The `figma:asset` scheme breaks
- ❌ The actual PNG files are NOT included in the download
- ❌ Your images will show as broken/white squares

## ✅ THE FIX - Complete Solution

I've updated all the code to use proper relative imports:

```typescript
import logoImage from "../src/assets/6559e7c59a1f22e1d408c8064b2f30252176d549.png";
```

**But you still need to add the actual image files!**

---

## 🎯 SOLUTION 1: Export from Figma Make (BEST)

### Step 1: Export Images from Figma

If you still have access to Figma Make:

1. In Figma Make, find the **Assets panel** or **Images section**
2. Look for these 4 images:
   - Logo (6559e7c... .png)
   - Hero banner (6bed8ac... .png)
   - Chess image (c075fd2b... .png)
   - Champion image (ff4669d... .png)

3. **Export each image:**
   - Right-click → Export → PNG @ 2x
   - Save with the original filename (keep the hash)

### Step 2: Add to Project

```bash
# On your local machine:
cd ~/Downloads/sovray  # Or wherever you extracted the project

# Create assets folder
mkdir -p src/assets

# Copy your exported images here
cp ~/Downloads/6559e7c59a1f22e1d408c8064b2f30252176d549.png src/assets/
cp ~/Downloads/6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png src/assets/
cp ~/Downloads/c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png src/assets/
cp ~/Downloads/ff4669d30ae964c8788be401fc655feeb88f0093.png src/assets/

# Verify
ls -la src/assets/*.png
```

---

## 🎯 SOLUTION 2: Use Automated Setup Script (QUICK)

I created a script that downloads temporary placeholder images:

```bash
# On your local machine, in the sovray folder:
chmod +x setup-images.sh
./setup-images.sh

# Choose option 1 to download placeholders
# Or option 2 to skip (if you'll add manually)
```

This uses high-quality Unsplash images that match the theme:
- ✅ Gold sovereign seal for logo
- ✅ Dark warrior/champion imagery
- ✅ Chess strategy visuals

**These are TEMPORARY placeholders** - replace with your real images later.

---

## 🎯 SOLUTION 3: Manual Download (If script doesn't work)

```bash
cd src/assets

# Logo
curl -o 6559e7c59a1f22e1d408c8064b2f30252176d549.png \
  "https://images.unsplash.com/photo-1739460677746-7aec1b70a3f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=512"

# Hero banner
curl -o 6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png \
  "https://images.unsplash.com/photo-1636654302178-da23e21243dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920"

# Chess image
curl -o c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png \
  "https://images.unsplash.com/photo-1764105720608-2dc0dfbaeeb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920"

# Champion image
curl -o ff4669d30ae964c8788be401fc655feeb88f0093.png \
  "https://images.unsplash.com/photo-1742189415527-9149c0c546c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"
```

---

## 📋 Required Files Checklist

After adding images, verify:

```bash
ls -la src/assets/

# You should see:
# 6559e7c59a1f22e1d408c8064b2f30252176d549.png  (Logo)
# 6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png  (Hero banner)
# c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png  (Chess)
# ff4669d30ae964c8788be401fc655feeb88f0093.png  (Champion)
```

---

## 🚀 Updated Deployment Steps

### On Local Machine:

```bash
# 1. Add images (using one of the solutions above)
./setup-images.sh  # Or manually add files

# 2. Verify images exist
ls -la src/assets/*.png

# 3. Push to GitHub
git add .
git commit -m "Add image assets"
git push
```

### On Server:

```bash
ssh harriscj@YOUR_SERVER_IP

# Pull latest code (includes images)
cd ~/sovray
git pull

# Install & build
npm install
npm run build

# Verify images in build
ls -la build/assets/*.png

# Deploy to production
sudo cp -r build/* /var/www/sovray/
sudo chown -R www-data:www-data /var/www/sovray
sudo systemctl reload nginx
```

### Test:

Visit https://sovray.com and verify:
- ✅ Logo appears in navbar
- ✅ Hero images display (not white squares)
- ✅ Champion image in Features section
- ✅ No broken image icons

---

## 🐛 Troubleshooting

### Problem: Images still missing after build

```bash
# Check source files
ls -la src/assets/*.png

# Rebuild
npm run build

# Check build output
ls -la build/assets/
```

### Problem: 404 errors for images in browser

```bash
# Check production files
ls -la /var/www/sovray/assets/*.png

# Check permissions
sudo chmod 644 /var/www/sovray/assets/*.png
sudo chown www-data:www-data /var/www/sovray/assets/*.png

# Restart Nginx
sudo systemctl reload nginx
```

### Problem: Images in build but different names

Vite automatically hashes assets during build. This is normal:
- Source: `6559e7c5...png`
- Build: `6559e7c5-AbCd1234.png`

The imports handle this automatically.

---

## 🎯 Why This Happened

Figma Make uses a **virtual module system** for assets:
- Inside Figma Make: `figma:asset/abc.png` → served by Figma
- After export: `figma:asset/abc.png` → broken link, no file exists

The Vite config has an alias to redirect these imports:
```typescript
'figma:asset': path.resolve(__dirname, './src/assets')
```

This redirects `figma:asset/abc.png` to `./src/assets/abc.png`, but the actual PNG files need to exist in that folder.

---

## 📝 Summary

1. ✅ **Code is fixed** - imports now use correct paths
2. ⚠️ **Images missing** - you need to add 4 PNG files
3. 🛠️ **Solution provided** - use setup script or manual download
4. 🚀 **Deploy** - push to GitHub, pull on server, rebuild

**START HERE:**
```bash
chmod +x setup-images.sh
./setup-images.sh
```

Then continue with the main deployment guide!
