# ❓ Why Aren't My Pictures Being Added?

## The Answer

Your pictures **ARE NOT being included** when you download from Figma Make or view in GitHub because:

### 🔍 Root Cause

The code uses **`figma:asset` imports**:

```typescript
import logoImage from "figma:asset/6559e7c59a1f22e1d408c8064b2f30252176d549.png";
```

This is a **virtual module scheme** that only exists inside Figma Make's environment. It's NOT a real file path.

### What Happens:

1. **Inside Figma Make:** ✅ Works perfectly
   - Figma's internal system serves these images
   - They display correctly in the preview

2. **When you download/export:** ❌ Breaks
   - The `figma:asset` references stay in the code
   - But the actual PNG files **are NOT included** in the download
   - You get code that references non-existent files

3. **On GitHub:** ❌ Images missing
   - The repository only has code with broken image imports
   - No actual PNG files are present
   - Anyone who clones it will see broken images

### Visual Explanation:

```
Figma Make Environment:
├── Your code: import img from "figma:asset/abc.png"
└── Figma's servers: [Serves abc.png automatically] ✓

Downloaded/Exported Code:
├── Your code: import img from "figma:asset/abc.png"
└── src/assets/: [EMPTY - No PNG files!] ✗

On Server/GitHub:
├── Your code: import img from "figma:asset/abc.png"
├── src/assets/: [EMPTY]
└── Browser: "404 - Image not found" ✗
```

---

## ✅ The Solution (What I Did)

### Step 1: Fixed the Code ✓

I changed ALL image imports from:
```typescript
import img from "figma:asset/abc.png"  // Virtual - doesn't work outside Figma
```

To:
```typescript
import img from "../src/assets/abc.png"  // Real file path
```

Files updated:
- `/App.tsx`
- `/components/Navbar.tsx`
- `/components/Hero.tsx`
- `/components/Features.tsx`

### Step 2: Created Asset Directory ✓

Created `/src/assets/` folder where the images need to go.

### Step 3: Created Setup Scripts ✓

**For Mac/Linux:** `setup-images.sh`
**For Windows:** `setup-images.bat`

These scripts:
- Check if images are missing
- Offer to download high-quality Unsplash placeholders
- Or guide you to add your own images manually

### Step 4: Created Documentation ✓

- `/IMAGES_CRITICAL_README.md` - Detailed explanation
- `/src/assets/README_IMAGES.md` - Asset folder guide
- `/START_HERE_COMPLETE.md` - Complete deployment guide

---

## 🎯 What You Need to Do

### Option 1: Use Placeholder Images (Quick)

```bash
# Mac/Linux
chmod +x setup-images.sh
./setup-images.sh

# Windows
setup-images.bat

# Choose option 1 to download placeholders
```

This gives you working images immediately so you can deploy and test.

### Option 2: Export Your Real Images (Best)

If you can access the original Figma project:

1. **Find the images** in Figma Make's asset panel
2. **Export each one:**
   - Right-click → Export → PNG @ 2x
   - Save with the original hash filename
3. **Copy to project:**
   ```bash
   cp ~/Downloads/6559e7c5*.png src/assets/
   cp ~/Downloads/6bed8ac*.png src/assets/
   cp ~/Downloads/c075fd2*.png src/assets/
   cp ~/Downloads/ff4669d*.png src/assets/
   ```

### Option 3: Use Your Own Images

Replace with any images you want:
- Just use the same filenames
- Recommended sizes:
  - Logo: 512x512px
  - Hero images: 1920x1080px
  - Champion: 1080x1080px

---

## 📋 Required Files

You need these 4 files in `/src/assets/`:

| Filename | Purpose | Recommended Size |
|----------|---------|------------------|
| `6559e7c59a1f22e1d408c8064b2f30252176d549.png` | Logo (navbar, favicon) | 512x512px |
| `6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png` | Hero banner | 1920x1080px |
| `c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png` | Chess/strategy image | 1920x1080px |
| `ff4669d30ae964c8788be401fc655feeb88f0093.png` | Champion image | 1080x1080px |

---

## ✅ Verification

After adding images:

```bash
# Check they exist
ls -la src/assets/*.png

# Should show 4 files:
# 6559e7c59a1f22e1d408c8064b2f30252176d549.png
# 6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png
# c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png
# ff4669d30ae964c8788be401fc655feeb88f0093.png
```

Build and test:
```bash
npm run build

# Check build output
ls -la build/assets/*.png

# Test locally
npm run dev
# Visit http://localhost:3000
# Images should display correctly
```

---

## 🚀 Deploy to Server

Once images are added:

```bash
# Push to GitHub
git add .
git commit -m "Add image assets"
git push

# On server
ssh harriscj@YOUR_SERVER_IP
cd ~/sovray
git pull
npm run build
sudo cp -r build/* /var/www/sovray/
sudo systemctl reload nginx
```

---

## 🐛 Why This Isn't Obvious

Figma Make's design makes it **seem** like images are part of your project:
- ✓ They display in the preview
- ✓ They work during development
- ✓ The code references them

But behind the scenes:
- ✗ They're served by Figma's servers (not in your files)
- ✗ The export doesn't include them
- ✗ The virtual `figma:asset` scheme breaks outside Figma

This is a **known limitation** of Figma Make's asset system.

---

## 📝 Summary

### The Problem:
- `figma:asset` imports only work in Figma Make
- Actual PNG files don't get exported
- Images are missing in downloads/GitHub

### The Fix:
- ✅ I updated all imports to use real file paths
- ✅ Created setup scripts to help you add images
- ✅ Documented everything clearly

### What You Do:
1. Run `setup-images.sh` (or `.bat` on Windows)
2. Choose to download placeholders or add your own
3. Verify with `ls -la src/assets/*.png`
4. Build and deploy

---

## 🎯 Quick Start

```bash
# 1. Fix images
./setup-images.sh

# 2. Verify
ls -la src/assets/*.png

# 3. Build
npm run build

# 4. Deploy
git push && ssh server "cd sovray && git pull && npm run build && sudo cp -r build/* /var/www/sovray/"
```

**That's it!** Your images will now be included everywhere: downloads, GitHub, and production deployments.

---

**Need help?** Check:
- `/START_HERE_COMPLETE.md` - Full deployment guide
- `/IMAGES_CRITICAL_README.md` - Detailed image troubleshooting
- `/src/assets/README_IMAGES.md` - Asset folder specifics
