# Your Question: Why aren't my pictures being added?

## Direct Answer

**Your pictures are NOT being added when you download from Figma Make or view on GitHub because:**

1. **The pictures live on Figma's servers**, not in your code files
2. **The code uses virtual `figma:asset` imports** that only work inside Figma Make
3. **When you export/download, the actual PNG files are NOT included**
4. **GitHub only gets the code with broken image references**

---

## What's Actually Happening

### Inside Figma Make:
```
Your Code → "figma:asset/abc.png" 
            ↓
Figma Make's System → Serves the image from their cloud
            ↓
Your Browser → ✅ Image displays perfectly
```

### After Downloading:
```
Your Code → "figma:asset/abc.png"
            ↓
Your Computer → ❌ "What is figma:asset? I don't have that file!"
            ↓
Your Browser → ❌ Broken image / white square
```

### On GitHub:
```
Repository Contains:
  ✅ All your code (.tsx, .ts, .css files)
  ✅ Package.json with dependencies
  ✅ Configuration files
  ❌ NO PNG image files
  ❌ NO assets in src/assets/

Clone Repository:
  ✅ Code downloads fine
  ❌ Images are missing
  ❌ Site shows white squares where images should be
```

---

## Technical Explanation

The `figma:asset` prefix is what's called a **"virtual module scheme"**. It's similar to how `http://` tells your browser to fetch something from the web.

But `figma:asset` is not a standard protocol - it's specific to Figma Make's internal build system.

### What Vite (your build tool) sees:

**Inside Figma Make:**
```javascript
import logo from "figma:asset/abc.png"
// Figma's system intercepts this and serves abc.png
```

**Outside Figma Make:**
```javascript
import logo from "figma:asset/abc.png"
// Vite: "Unknown protocol 'figma:asset'"
// Vite: "No file found at this path"
// Result: Build error or broken image
```

---

## Proof

Try this yourself:

1. **Download your project from Figma Make**
2. **Look in the src/assets/ folder** → Empty or doesn't exist
3. **Search the code for "figma:asset"** → You'll find references
4. **Try to build: `npm run build`** → May work, but images will be broken
5. **Look in build/assets/** → No PNG files (or broken references)

---

## The Fix

### What I Did For You:

✅ **Changed all imports** from `figma:asset/abc.png` to `../src/assets/abc.png`

Files updated:
- `/App.tsx` - Line 19 (logo)
- `/components/Navbar.tsx` - Line 5 (logo)
- `/components/Hero.tsx` - Lines 3-4 (banner + chess images)
- `/components/Features.tsx` - Line 5 (champion image)

✅ **Created src/assets/ folder** - Where images need to go

✅ **Created setup scripts** - To download placeholder images:
- `setup-images.sh` (Mac/Linux)
- `setup-images.bat` (Windows)

✅ **Wrote documentation** - Multiple guides explaining the issue

---

## What YOU Need To Do

### Quick Fix (5 minutes):

```bash
# Run the setup script
chmod +x setup-images.sh
./setup-images.sh

# Choose option 1 to download high-quality placeholders
# Images will be automatically added to src/assets/

# Verify
ls -la src/assets/*.png

# Should show 4 files:
# 6559e7c59a1f22e1d408c8064b2f30252176d549.png (Logo)
# 6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png (Hero banner)
# c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png (Chess)
# ff4669d30ae964c8788be401fc655feeb88f0093.png (Champion)
```

### Then Build & Deploy:

```bash
# Build locally
npm run build

# Push to GitHub (now includes images!)
git add .
git commit -m "Add image assets"
git push

# On server
cd ~/sovray
git pull  # Images come with it
npm run build
sudo cp -r build/* /var/www/sovray/
```

---

## Why This Isn't Documented Well

Figma Make's asset system is designed to be **"invisible"** - it just works automatically when you're inside Figma Make. This is great for usability, but creates confusion when you export:

- ✅ **In Figma Make:** Assets "just work" - no setup needed
- ❌ **After Export:** Assets are missing - manual setup required

Most visual builders (Webflow, Framer, etc.) handle this differently:
- They convert virtual asset references to real files during export
- Or they host the assets permanently on their CDN

Figma Make uses virtual references that break outside their environment, requiring you to manually provide the actual image files.

---

## The 4 Missing Images

Here's what each image is used for:

| Filename (hash) | Purpose | Where Used | Recommended Size |
|----------------|---------|------------|------------------|
| `6559e7c5...png` | Logo | Navbar, Favicon | 512x512px |
| `6bed8ac...png` | Hero Banner | Hero section (carousel) | 1920x1080px |
| `c075fd2b...png` | Chess Image | Hero section (carousel) | 1920x1080px |
| `ff4669d...png` | Champion | Features/"Three Pillars" | 1080x1080px |

---

## Verification Steps

After running setup-images.sh:

### 1. Check Source Files
```bash
ls -la src/assets/
# Should show 4 .png files
```

### 2. Build Project
```bash
npm run build
# Should complete without errors
```

### 3. Check Build Output
```bash
ls -la build/assets/
# Should show images (with hashed names like abc-xyz123.png)
```

### 4. Test Locally
```bash
npm run dev
# Visit http://localhost:3000
# All images should display (no white squares)
```

### 5. Deploy
```bash
git push  # Images now in GitHub
# SSH to server, git pull, build, deploy
# Images will be included automatically
```

---

## Common Misconceptions

### ❌ "The images are in my Figma file, so they should be in the export"
- Nope. The export only contains code, not assets.

### ❌ "I can see the images in Figma Make preview, so they're in my project"
- Nope. Those are served from Figma's servers, not from your files.

### ❌ "The vite.config.ts has 'figma:asset' alias, so it should work"
- Nope. The alias redirects to `./src/assets/`, but that folder is empty.

### ❌ "I'll just upload the code and the images will appear"
- Nope. The PNG files must be in src/assets/ before building.

---

## The Bottom Line

```
Question: "Why aren't my pictures being added when downloading from Figma or viewing on GitHub?"

Answer: Because Figma Make doesn't export the actual image files.
        It only exports code with broken image references.
        You need to manually add the 4 PNG files to src/assets/

Solution: Run ./setup-images.sh (takes 30 seconds)
          OR manually export images from Figma
          OR use your own images with the same filenames

Then: Build, push to GitHub, deploy to server
      Images will now be included everywhere ✅
```

---

## Next Steps

1. ✅ **Run the setup script NOW**
   ```bash
   ./setup-images.sh
   ```

2. ✅ **Verify images exist**
   ```bash
   ls -la src/assets/*.png
   ```

3. ✅ **Build and test**
   ```bash
   npm run build
   npm run dev
   ```

4. ✅ **Push to GitHub**
   ```bash
   git add .
   git commit -m "Add image assets"
   git push
   ```

5. ✅ **Deploy to server**
   - Follow [START_HERE_COMPLETE.md](./START_HERE_COMPLETE.md)

---

## Summary

| Where | Images Included? | Why? |
|-------|------------------|------|
| Figma Make | ✅ Yes (virtual) | Served from Figma's cloud |
| Downloaded ZIP | ❌ No | Export doesn't include assets |
| GitHub | ❌ No | Only code was pushed |
| After setup-images.sh | ✅ Yes | Script downloads placeholders |
| After build | ✅ Yes | Bundled in build/assets/ |
| Production server | ✅ Yes | Copied from build folder |

**The fix is simple: Run `./setup-images.sh` and the problem is solved forever.**

---

**Ready?** Run this now:

```bash
chmod +x setup-images.sh && ./setup-images.sh
```

That's it! Your images will now be included everywhere: locally, on GitHub, and in production deployments.
