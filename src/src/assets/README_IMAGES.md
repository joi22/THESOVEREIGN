# 🖼️ IMAGE ASSETS GUIDE

## ⚠️ CRITICAL: Your Images Are Missing!

The application code references 4 PNG images that **DO NOT EXIST** in this export. These images use a Figma-specific `figma:asset` import scheme that only works inside Figma Make.

## 📋 Required Images

You need these 4 files in the `/src/assets/` folder:

1. **6559e7c59a1f22e1d408c8064b2f30252176d549.png** - Logo (used in navbar and favicon)
2. **6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png** - Hero banner image
3. **c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png** - Chess/strategy image
4. **ff4669d30ae964c8788be401fc655feeb88f0093.png** - Champion/warrior image

## 🔧 How to Fix This

### Option 1: Export from Figma (RECOMMENDED)

If you have access to the original Figma file:

1. Open your Figma project
2. Select each image/frame that you imported
3. Right-click → "Export" → PNG (2x recommended for quality)
4. Save with the exact filenames listed above
5. Place all 4 PNG files in this `/src/assets/` directory

### Option 2: Use Placeholder Images

If you don't have the original files, you can use temporary placeholders:

```bash
# Download placeholder images from Unsplash
cd src/assets

# Logo (sovereign crown/seal)
curl -o 6559e7c59a1f22e1d408c8064b2f30252176d549.png "https://images.unsplash.com/photo-1739460677746-7aec1b70a3f6?w=512&h=512&fit=crop"

# Hero banner (dark aesthetic)
curl -o 6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png "https://images.unsplash.com/photo-1636654302178-da23e21243dd?w=1920&h=1080&fit=crop"

# Chess/strategy image
curl -o c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png "https://images.unsplash.com/photo-1764105720608-2dc0dfbaeeb3?w=1920&h=1080&fit=crop"

# Champion/warrior image
curl -o ff4669d30ae964c8788be401fc655feeb88f0093.png "https://images.unsplash.com/photo-1742189415527-9149c0c546c8?w=1080&h=1080&fit=crop"
```

### Option 3: Create SVG Placeholders

Create simple SVG placeholders as temporary stand-ins until you get the real images.

## 📝 After Adding Images

Once you've added the images:

1. **Verify they exist:**
   ```bash
   ls -la src/assets/*.png
   ```

2. **Rebuild the project:**
   ```bash
   npm run build
   ```

3. **Deploy to server:**
   ```bash
   # Copy new build to production
   sudo cp -r build/* /var/www/sovray/
   sudo systemctl reload nginx
   ```

## 🐛 Troubleshooting

**Images showing as broken/white squares?**
- Check that all 4 PNG files exist in `/src/assets/`
- Verify filenames match EXACTLY (case-sensitive)
- Rebuild with `npm run build`

**Images not loading on production?**
- Check browser console for 404 errors
- Verify `/var/www/sovray/assets/` contains the images
- Check file permissions: `sudo chmod 644 /var/www/sovray/assets/*.png`

## 📁 Directory Structure

```
src/
└── assets/
    ├── 6559e7c59a1f22e1d408c8064b2f30252176d549.png  (Logo)
    ├── 6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png  (Hero banner)
    ├── c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png  (Chess image)
    ├── ff4669d30ae964c8788be401fc655feeb88f0093.png  (Champion image)
    └── README_IMAGES.md  (This file)
```

## 🎯 Final Checklist

- [ ] All 4 PNG files exist in `/src/assets/`
- [ ] Filenames match exactly (including case)
- [ ] Images are high quality (recommended 1080p or higher)
- [ ] Project rebuilds without errors (`npm run build`)
- [ ] Images display correctly locally (`npm run dev`)
- [ ] Images display correctly on production server
