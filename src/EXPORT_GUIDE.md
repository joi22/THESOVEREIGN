# Export Guide for The Sovereign Standard

## Quick Start

This guide will help you export your entire Sovereign Platform from Figma Make to deploy on Google Cloud.

## Step 1: Create Local Project Structure

Create a new folder called `sovereign-platform` on your computer, then create this exact folder structure:

```
sovereign-platform/
├── components/
│   ├── auth/
│   ├── sovereign/
│   ├── ui/
│   └── figma/
├── utils/
│   └── supabase/
├── supabase/
│   └── functions/
│       └── server/
├── styles/
├── public/
└── [root files]
```

## Step 2: Copy Files in This Order

### A. Root Configuration Files (Create NEW files)

1. **package.json** - See SETUP_FILES.md
2. **vite.config.js** - See SETUP_FILES.md
3. **index.html** - See SETUP_FILES.md
4. **main.tsx** - See SETUP_FILES.md
5. **tsconfig.json** - See SETUP_FILES.md

### B. Copy Existing Application Files

Copy these files from Figma Make (I'll provide content below):

**Root:**
- App.tsx

**Styles:**
- styles/globals.css

**Components:**
- components/Features.tsx
- components/Footer.tsx
- components/Hero.tsx
- components/JoinMovement.tsx
- components/Navbar.tsx
- components/Particles.tsx
- components/Stats.tsx

**Auth Components:**
- components/auth/AuthModal.tsx
- components/auth/LegalDocuments.tsx
- components/auth/ResetPassword.tsx

**Sovereign Components:**
- components/sovereign/Dashboard.tsx
- components/sovereign/IntelFeed.tsx
- components/sovereign/Manifesto.tsx
- components/sovereign/Tribute.tsx

**Figma Components:**
- components/figma/ImageWithFallback.tsx

**UI Components (35 files):**
- All files in components/ui/ folder

**Utils:**
- utils/supabase/client.ts
- utils/supabase/info.tsx

**Backend (Supabase Functions):**
- supabase/functions/server/index.tsx
- supabase/functions/server/kv_store.tsx

## Step 3: What NOT to Copy

Skip these files (they're only for Figma Make):
- Attributions.md
- guidelines/Guidelines.md

## Next Steps

After copying all files:
1. Run `npm install`
2. Run `npm run build`
3. Follow the deployment guide in DEPLOYMENT_GUIDE.md

## File Count Checklist

- [ ] 1 App.tsx
- [ ] 1 globals.css
- [ ] 7 main component files
- [ ] 3 auth component files
- [ ] 4 sovereign component files
- [ ] 1 ImageWithFallback component
- [ ] 35 UI component files
- [ ] 2 utils files
- [ ] 2 server files
- [ ] 5 new config files

**Total: ~61 files**

## Need the actual file contents?

See the following files I'm creating:
- ALL_FILES_PART1.md
- ALL_FILES_PART2.md
- ALL_FILES_PART3.md
- SETUP_FILES.md
- DEPLOYMENT_GUIDE.md
