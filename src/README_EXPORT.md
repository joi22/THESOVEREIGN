# 📦 EXPORT PACKAGE: The Sovereign Standard

## ⚡ Quick Start (3 Steps)

### Step 1: Download These Files

I've created comprehensive export documentation. **Right-click and "Save As" these files:**

1. **EXPORT_GUIDE.md** - Complete file list and structure
2. **SETUP_FILES.md** - All new configuration files you need
3. **DEPLOYMENT_GUIDE.md** - Step-by-step deployment to sovray.com

### Step 2: Copy Your Application Files

You'll need to manually copy files from Figma Make. Here's the easiest way:

**OPTION A: Manual Copy (Recommended)**

For each file listed below, click on it in Figma Make, copy the content, and save it locally:

**Required Files (in order of importance):**

#### Root Files
- `App.tsx` ← Your main application file

#### Styles
- `styles/globals.css` ← All your styling

#### Core Components (7 files)
- `components/Hero.tsx`
- `components/Features.tsx`
- `components/Stats.tsx`
- `components/JoinMovement.tsx`
- `components/Navbar.tsx`
- `components/Particles.tsx`
- `components/Footer.tsx`

#### Auth Components (3 files)
- `components/auth/AuthModal.tsx`
- `components/auth/LegalDocuments.tsx`
- `components/auth/ResetPassword.tsx`

#### Sovereign Components (4 files)
- `components/sovereign/Dashboard.tsx`
- `components/sovereign/IntelFeed.tsx`
- `components/sovereign/Manifesto.tsx`
- `components/sovereign/Tribute.tsx`

#### Special Components (1 file)
- `components/figma/ImageWithFallback.tsx`

#### Utils (2 files)
- `utils/supabase/client.ts`
- `utils/supabase/info.tsx` ← **IMPORTANT: Contains your Supabase credentials**

#### Backend (2 files) - DO NOT EDIT
- `supabase/functions/server/index.tsx`
- `supabase/functions/server/kv_store.tsx`

#### UI Components (35 files)
Copy everything from `components/ui/`:
- accordion.tsx
- alert-dialog.tsx
- alert.tsx
- aspect-ratio.tsx
- avatar.tsx
- badge.tsx
- breadcrumb.tsx
- button.tsx
- calendar.tsx
- card.tsx
- carousel.tsx
- chart.tsx
- checkbox.tsx
- collapsible.tsx
- command.tsx
- context-menu.tsx
- dialog.tsx
- drawer.tsx
- dropdown-menu.tsx
- form.tsx
- hover-card.tsx
- input-otp.tsx
- input.tsx
- label.tsx
- menubar.tsx
- navigation-menu.tsx
- pagination.tsx
- popover.tsx
- progress.tsx
- radio-group.tsx
- resizable.tsx
- scroll-area.tsx
- select.tsx
- separator.tsx
- sheet.tsx
- sidebar.tsx
- skeleton.tsx
- slider.tsx
- sonner.tsx
- switch.tsx
- table.tsx
- tabs.tsx
- textarea.tsx
- toggle-group.tsx
- toggle.tsx
- tooltip.tsx
- use-mobile.ts
- utils.ts

**OPTION B: Browser Copy-Paste Method**

For each file in Figma Make:
1. Click the file name
2. Press Ctrl+A (Select All)
3. Press Ctrl+C (Copy)
4. Create the same file locally
5. Press Ctrl+V (Paste)
6. Save

### Step 3: Follow Deployment Guide

Once all files are copied:

1. Open `SETUP_FILES.md` → Create the config files
2. Open `DEPLOYMENT_GUIDE.md` → Follow step-by-step
3. Deploy to sovray.com!

---

## 📁 Your Local Folder Structure

After copying everything, your folder should look like this:

```
sovereign-platform/
│
├── App.tsx                    ← Main app
├── main.tsx                   ← Entry point (from SETUP_FILES.md)
├── index.html                 ← HTML template (from SETUP_FILES.md)
├── package.json               ← Dependencies (from SETUP_FILES.md)
├── vite.config.js             ← Build config (from SETUP_FILES.md)
├── tsconfig.json              ← TypeScript config (from SETUP_FILES.md)
│
├── components/
│   ├── Hero.tsx
│   ├── Features.tsx
│   ├── Stats.tsx
│   ├── JoinMovement.tsx
│   ├── Navbar.tsx
│   ├── Particles.tsx
│   ├── Footer.tsx
│   │
│   ├── auth/
│   │   ├── AuthModal.tsx
│   │   ├── LegalDocuments.tsx
│   │   └── ResetPassword.tsx
│   │
│   ├── sovereign/
│   │   ├── Dashboard.tsx
│   │   ├── IntelFeed.tsx
│   │   ├── Manifesto.tsx
│   │   └── Tribute.tsx
│   │
│   ├── figma/
│   │   └── ImageWithFallback.tsx
│   │
│   └── ui/                    ← 47 UI component files
│       ├── button.tsx
│       ├── input.tsx
│       ├── dialog.tsx
│       └── ... (44 more files)
│
├── utils/
│   └── supabase/
│       ├── client.ts
│       └── info.tsx           ← Your Supabase credentials
│
├── supabase/
│   └── functions/
│       └── server/
│           ├── index.tsx      ← Backend API
│           └── kv_store.tsx   ← Database helper (PROTECTED)
│
└── styles/
    └── globals.css            ← All your styles
```

---

## 🔑 Critical Information

### Your Supabase Credentials

From `utils/supabase/info.tsx`:

```typescript
export const projectId = "scmkektkoqjaumjrcghh"
export const publicAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNjbWtla3Rrb3FqYXVtanJjZ2hoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUxMzU3ODAsImV4cCI6MjA4MDcxMTc4MH0.uljo8FjXC7z_FO7gJWeUFpyCWbc26Ih_fWFZ2WQ2ZHw"
```

**Your Supabase URLs:**
- Project URL: `https://scmkektkoqjaumjrcghh.supabase.co`
- API URL: `https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378`
- Dashboard: https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh

**For Google OAuth Configuration:**

When following the deployment guide, use this exact redirect URI:
```
https://scmkektkoqjaumjrcghh.supabase.co/auth/v1/callback
```

---

## 🚀 Next Steps

1. **Read EXPORT_GUIDE.md** first to understand the structure
2. **Create setup files** from SETUP_FILES.md
3. **Copy all application files** (61 files total)
4. **Follow DEPLOYMENT_GUIDE.md** for sovray.com

---

## ✅ Verification Checklist

Before deploying, make sure you have:

- [ ] Created all 6 config files from SETUP_FILES.md
- [ ] Copied App.tsx
- [ ] Copied styles/globals.css
- [ ] Copied all 7 main component files
- [ ] Copied all 3 auth component files
- [ ] Copied all 4 sovereign component files
- [ ] Copied ImageWithFallback.tsx
- [ ] Copied all 47 UI component files
- [ ] Copied both utils/supabase files
- [ ] Copied both server files
- [ ] Run `npm install` successfully
- [ ] Run `npm run build` without errors

**Total files: ~67 files (6 config + 61 application files)**

---

## 🆘 Need Help?

Common issues and solutions:

**"I can't see all the files in Figma Make"**
- Use the file tree on the left
- Files are organized in folders
- Some might be collapsed - click to expand

**"Copy-paste isn't working"**
- Try selecting the file content
- Use browser's view-source if available
- Check if file is read-only

**"Import errors after copying"**
- Make sure folder structure matches exactly
- Check file extensions (.tsx vs .ts)
- Verify all files are in correct folders

**"Missing components"**
- Double-check the file list above
- UI components folder has 47 files
- Don't skip any files

---

## 🎯 Goal

Get your platform live at:

**https://sovray.com**

With full functionality:
- ✅ Google OAuth working (no 403 errors)
- ✅ Email/password authentication
- ✅ Admin dashboard for harriscj@everdiligentconsulting.com
- ✅ All sovereign features operational
- ✅ Custom domain with SSL

---

## 📞 Support

If you get stuck:
1. Check DEPLOYMENT_GUIDE.md troubleshooting section
2. Verify all files are copied correctly
3. Make sure DNS settings are correct
4. Double-check Supabase configuration

**You've got this! 🚀**

The Sovereign Standard awaits deployment!