# 🖼️ HOW TO FIX YOUR MISSING IMAGES

## The Problem

Your images are not showing because **the actual PNG files don't exist** in `/src/assets/`. 

When you were working in Figma Make, the images appeared fine because Figma was serving them through virtual `figma:asset` imports. But when the project was exported, only the CODE was exported - **not the actual image files**.

## ✅ THE SOLUTION

You need to get the **4 actual PNG image files** into your `/src/assets/` directory.

### Required Files:
1. `6559e7c59a1f22e1d408c8064b2f30252176d549.png` - Logo (Sovereign seal/emblem)
2. `6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png` - Hero banner image
3. `c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png` - Chess/strategy image
4. `ff4669d30ae964c8788be401fc655feeb88f0093.png` - Champion/warrior image

---

## 🎯 OPTION 1: Export from Figma (BEST - Your Original Images)

If you still have access to Figma Make:

1. **Open your Figma Make project**
2. **Find the Assets panel** or look for the images in your design
3. **Export each image:**
   - Right-click the image → Export → PNG @ 2x (or original size)
   - Save with the exact filename shown above (or note the filename)

4. **Copy to your project:**
   ```bash
   # Navigate to your sovray project directory
   cd ~/path/to/sovray
   
   # Copy your exported Figma images
   cp ~/Downloads/your-logo-image.png src/assets/6559e7c59a1f22e1d408c8064b2f30252176d549.png
   cp ~/Downloads/your-hero-image.png src/assets/6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png
   cp ~/Downloads/your-chess-image.png src/assets/c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png
   cp ~/Downloads/your-champion-image.png src/assets/ff4669d30ae964c8788be401fc655feeb88f0093.png
   
   # Verify
   ls -la src/assets/*.png
   ```

---

## 🎯 OPTION 2: Use Automated Script (QUICK - Placeholder Images)

I've created a script that downloads high-quality placeholder images from Unsplash:

```bash
# On your local machine
cd ~/path/to/sovray

# Run the setup script
chmod +x setup-images.sh
./setup-images.sh

# Choose option 1 to download placeholders
```

**What this does:**
- Downloads 4 placeholder images from Unsplash that match your sovereign/dark theme
- Saves them with the correct filenames
- These are NOT your original images, but they'll work until you export the real ones

---

## 🎯 OPTION 3: Use Your Own Images

If you have your own images you want to use:

```bash
cd ~/path/to/sovray/src/assets

# Add your 4 images with these EXACT filenames:
# - 6559e7c59a1f22e1d408c8064b2f30252176d549.png (logo - 512x512px recommended)
# - 6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png (hero banner - 1920x1080px)
# - c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png (chess image - 1920x1080px)
# - ff4669d30ae964c8788be401fc655feeb88f0093.png (champion image - 1080x1080px)

# Verify
ls -la *.png
```

---

## ✅ After Adding Images

Once you have the images in place:

```bash
# 1. Verify they exist
ls -la src/assets/*.png

# 2. Test locally
npm install
npm run dev

# 3. Build for production
npm run build

# 4. Deploy to your VM
./deploy.sh
```

---

## 📝 Important Notes

1. **File names MUST match exactly** - The code imports these specific filenames
2. **Keep the original hashes** - These are the filenames from your Figma export
3. **Image sizes:**
   - Logo: ~512x512px (square)
   - Hero banner: ~1920x1080px (widescreen)
   - Chess: ~1920x1080px (widescreen)
   - Champion: ~1080x1080px (square)

4. **File format:** PNG (supports transparency)

---

## 🔍 How to Check if Images Are Working

### Locally:
```bash
npm run dev
# Open http://localhost:5173 in your browser
# Check browser console for any 404 errors
```

### On Production:
```bash
# SSH into your VM
ssh harriscj@35.245.234.21

# Check if images exist
ls -la /var/www/sovray/assets/*.png

# Check Nginx logs
sudo tail -f /var/log/nginx/error.log
```

---

## ❓ Still Having Issues?

### Images show as broken in dev:
- Clear your browser cache (Ctrl+Shift+Delete)
- Check browser console for 404 errors
- Verify files exist: `ls -la src/assets/*.png`

### Images work locally but not in production:
- Rebuild: `npm run build`
- Check build output: `ls -la build/assets/*.png`
- Redeploy to server: `./deploy.sh`
- Check file permissions on server: `sudo chmod 644 /var/www/sovray/assets/*.png`

---

## 💡 Why This Happened

Figma Make uses a **virtual module system** for images:
- Inside Figma: `import img from "figma:asset/abc.png"` → Figma serves the image
- After export: `import img from "figma:asset/abc.png"` → **Broken** (no file exists)

I've already updated your code to use proper relative imports:
- ✅ `import img from "../src/assets/abc.png"` → Works with real files

But you still need the actual PNG files in the `/src/assets/` folder!
