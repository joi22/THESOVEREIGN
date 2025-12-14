# 📁 FILE COPY INSTRUCTIONS
## Exact Files to Copy from Figma Make

---

## 🎯 How to Copy Files

For each file listed below:

### Method 1: Direct Copy (Recommended)

1. **In Figma Make:** Click the file name in the left sidebar
2. **Select all content:** Press `Ctrl+A` (Windows) or `Cmd+A` (Mac)
3. **Copy:** Press `Ctrl+C` or `Cmd+C`
4. **In your local project:** Create the file in the same location
5. **Paste:** Press `Ctrl+V` or `Cmd+V`
6. **Save:** Press `Ctrl+S` or `Cmd+S`

### Method 2: Read Tool

Some files may need to be downloaded. If Figma Make has an export feature, use it!

---

## 📂 COMPLETE FILE LIST (61 Application Files)

### ROOT FILES (1 file)

```
/App.tsx
```

**What it does:** Main application component
**Size:** ~110 lines
**Critical:** YES ⚠️

---

### STYLES (1 file)

```
/styles/globals.css
```

**What it does:** All CSS styling and Tailwind configuration
**Size:** ~400 lines
**Critical:** YES ⚠️

---

### UTILS (2 files)

```
/utils/supabase/client.ts
/utils/supabase/info.tsx
```

**What they do:**
- `client.ts` - Supabase client initialization
- `info.tsx` - Your Supabase credentials (projectId, publicAnonKey)

**Critical:** YES ⚠️ These contain your Supabase connection!

**IMPORTANT:** Your credentials from `info.tsx`:
```typescript
projectId: "scmkektkoqjaumjrcghh"
publicAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

### MAIN COMPONENTS (7 files)

```
/components/Hero.tsx
/components/Features.tsx
/components/Stats.tsx
/components/JoinMovement.tsx
/components/Navbar.tsx
/components/Particles.tsx
/components/Footer.tsx
```

**What they do:** Main homepage sections
**Critical:** YES

---

### AUTH COMPONENTS (3 files)

```
/components/auth/AuthModal.tsx
/components/auth/LegalDocuments.tsx
/components/auth/ResetPassword.tsx
```

**What they do:**
- `AuthModal.tsx` - Login/signup modal with Google OAuth
- `LegalDocuments.tsx` - Terms of Sovereign Service
- `ResetPassword.tsx` - Password reset functionality

**Critical:** YES - Required for authentication!

---

### SOVEREIGN COMPONENTS (4 files)

```
/components/sovereign/Dashboard.tsx
/components/sovereign/IntelFeed.tsx
/components/sovereign/Manifesto.tsx
/components/sovereign/Tribute.tsx
```

**What they do:** Core sovereign platform features
**Critical:** YES

---

### FIGMA COMPONENTS (1 file)

```
/components/figma/ImageWithFallback.tsx
```

**What it does:** Image component with error handling
**Critical:** YES

---

### UI COMPONENTS (47 files)

```
/components/ui/accordion.tsx
/components/ui/alert-dialog.tsx
/components/ui/alert.tsx
/components/ui/aspect-ratio.tsx
/components/ui/avatar.tsx
/components/ui/badge.tsx
/components/ui/breadcrumb.tsx
/components/ui/button.tsx           ⚠️ CRITICAL
/components/ui/calendar.tsx
/components/ui/card.tsx             ⚠️ CRITICAL
/components/ui/carousel.tsx
/components/ui/chart.tsx
/components/ui/checkbox.tsx         ⚠️ CRITICAL
/components/ui/collapsible.tsx
/components/ui/command.tsx
/components/ui/context-menu.tsx
/components/ui/dialog.tsx           ⚠️ CRITICAL
/components/ui/drawer.tsx
/components/ui/dropdown-menu.tsx
/components/ui/form.tsx
/components/ui/hover-card.tsx
/components/ui/input-otp.tsx
/components/ui/input.tsx            ⚠️ CRITICAL
/components/ui/label.tsx
/components/ui/menubar.tsx
/components/ui/navigation-menu.tsx
/components/ui/pagination.tsx
/components/ui/popover.tsx
/components/ui/progress.tsx
/components/ui/radio-group.tsx
/components/ui/resizable.tsx
/components/ui/scroll-area.tsx
/components/ui/select.tsx
/components/ui/separator.tsx
/components/ui/sheet.tsx
/components/ui/sidebar.tsx
/components/ui/skeleton.tsx
/components/ui/slider.tsx
/components/ui/sonner.tsx           ⚠️ CRITICAL (toast notifications)
/components/ui/switch.tsx
/components/ui/table.tsx
/components/ui/tabs.tsx
/components/ui/textarea.tsx
/components/ui/toggle-group.tsx
/components/ui/toggle.tsx
/components/ui/tooltip.tsx
/components/ui/use-mobile.ts
/components/ui/utils.ts             ⚠️ CRITICAL (utilities)
```

**What they do:** Reusable UI components (buttons, inputs, dialogs, etc.)
**Critical:** Most are required. Marked items (⚠️) are essential.

**PRO TIP:** Copy ALL of them to avoid missing dependencies!

---

### SERVER FILES (2 files) - DO NOT EDIT!

```
/supabase/functions/server/index.tsx
/supabase/functions/server/kv_store.tsx
```

**What they do:**
- `index.tsx` - Your Hono API server with all routes
- `kv_store.tsx` - Database helper functions (PROTECTED FILE)

**Critical:** YES ⚠️
**WARNING:** These files are deployed separately to Supabase. Copy them but DO NOT MODIFY!

---

## 📊 COPY PROGRESS TRACKER

Use this to track your progress:

### Root & Core (6 files)
- [ ] App.tsx
- [ ] styles/globals.css
- [ ] utils/supabase/client.ts
- [ ] utils/supabase/info.tsx

### Main Components (7 files)
- [ ] components/Hero.tsx
- [ ] components/Features.tsx
- [ ] components/Stats.tsx
- [ ] components/JoinMovement.tsx
- [ ] components/Navbar.tsx
- [ ] components/Particles.tsx
- [ ] components/Footer.tsx

### Auth Components (3 files)
- [ ] components/auth/AuthModal.tsx
- [ ] components/auth/LegalDocuments.tsx
- [ ] components/auth/ResetPassword.tsx

### Sovereign Components (4 files)
- [ ] components/sovereign/Dashboard.tsx
- [ ] components/sovereign/IntelFeed.tsx
- [ ] components/sovereign/Manifesto.tsx
- [ ] components/sovereign/Tribute.tsx

### Figma Components (1 file)
- [ ] components/figma/ImageWithFallback.tsx

### Server Files (2 files)
- [ ] supabase/functions/server/index.tsx
- [ ] supabase/functions/server/kv_store.tsx

### UI Components - Group 1 (10 files)
- [ ] components/ui/accordion.tsx
- [ ] components/ui/alert-dialog.tsx
- [ ] components/ui/alert.tsx
- [ ] components/ui/aspect-ratio.tsx
- [ ] components/ui/avatar.tsx
- [ ] components/ui/badge.tsx
- [ ] components/ui/breadcrumb.tsx
- [ ] components/ui/button.tsx
- [ ] components/ui/calendar.tsx
- [ ] components/ui/card.tsx

### UI Components - Group 2 (10 files)
- [ ] components/ui/carousel.tsx
- [ ] components/ui/chart.tsx
- [ ] components/ui/checkbox.tsx
- [ ] components/ui/collapsible.tsx
- [ ] components/ui/command.tsx
- [ ] components/ui/context-menu.tsx
- [ ] components/ui/dialog.tsx
- [ ] components/ui/drawer.tsx
- [ ] components/ui/dropdown-menu.tsx
- [ ] components/ui/form.tsx

### UI Components - Group 3 (10 files)
- [ ] components/ui/hover-card.tsx
- [ ] components/ui/input-otp.tsx
- [ ] components/ui/input.tsx
- [ ] components/ui/label.tsx
- [ ] components/ui/menubar.tsx
- [ ] components/ui/navigation-menu.tsx
- [ ] components/ui/pagination.tsx
- [ ] components/ui/popover.tsx
- [ ] components/ui/progress.tsx
- [ ] components/ui/radio-group.tsx

### UI Components - Group 4 (10 files)
- [ ] components/ui/resizable.tsx
- [ ] components/ui/scroll-area.tsx
- [ ] components/ui/select.tsx
- [ ] components/ui/separator.tsx
- [ ] components/ui/sheet.tsx
- [ ] components/ui/sidebar.tsx
- [ ] components/ui/skeleton.tsx
- [ ] components/ui/slider.tsx
- [ ] components/ui/sonner.tsx
- [ ] components/ui/switch.tsx

### UI Components - Group 5 (7 files)
- [ ] components/ui/table.tsx
- [ ] components/ui/tabs.tsx
- [ ] components/ui/textarea.tsx
- [ ] components/ui/toggle-group.tsx
- [ ] components/ui/toggle.tsx
- [ ] components/ui/tooltip.tsx
- [ ] components/ui/use-mobile.ts
- [ ] components/ui/utils.ts

**TOTAL: 61 application files** ✅

---

## 🔍 VERIFICATION

After copying all files, your folder should have:

```
sovereign-platform/
├── App.tsx ✓
├── main.tsx (from SETUP_FILES.md)
├── index.html (from SETUP_FILES.md)
├── package.json (from SETUP_FILES.md)
├── vite.config.js (from SETUP_FILES.md)
├── tsconfig.json (from SETUP_FILES.md)
│
├── components/ (15 files)
│   ├── Hero.tsx ✓
│   ├── Features.tsx ✓
│   ├── Stats.tsx ✓
│   ├── JoinMovement.tsx ✓
│   ├── Navbar.tsx ✓
│   ├── Particles.tsx ✓
│   ├── Footer.tsx ✓
│   │
│   ├── auth/ (3 files) ✓
│   ├── sovereign/ (4 files) ✓
│   ├── figma/ (1 file) ✓
│   └── ui/ (47 files) ✓
│
├── utils/
│   └── supabase/ (2 files) ✓
│
├── supabase/
│   └── functions/
│       └── server/ (2 files) ✓
│
└── styles/
    └── globals.css ✓
```

**Total files: 67** (6 setup + 61 application)

---

## ⚠️ CRITICAL FILES (Must Copy First!)

If you're short on time, copy these FIRST:

1. **App.tsx** - Main app
2. **styles/globals.css** - All styling
3. **utils/supabase/client.ts** - Database connection
4. **utils/supabase/info.tsx** - Credentials
5. **components/ui/button.tsx** - UI foundation
6. **components/ui/input.tsx** - Form inputs
7. **components/ui/dialog.tsx** - Modals
8. **components/ui/sonner.tsx** - Notifications
9. **components/auth/AuthModal.tsx** - Login
10. **supabase/functions/server/index.tsx** - Backend API

---

## 🎯 NEXT STEP

After copying all files:

1. ✅ Verify file count (61 application files)
2. ✅ Create setup files from SETUP_FILES.md
3. ✅ Run `npm install`
4. ✅ Run `npm run build`
5. ✅ Follow DEPLOYMENT_GUIDE.md

---

## 💡 PRO TIPS

**Faster copying:**
- Copy all UI components in one batch
- Use multi-cursor editing if your editor supports it
- Create folder structure first, then copy files

**Avoid mistakes:**
- Don't skip any files (even small ones)
- Match folder structure exactly
- Keep file names exactly the same (case-sensitive!)

**Save time:**
- Copy files in the order listed above
- Test build after copying critical files
- Use checklist to track progress

---

## 🆘 COMMON ISSUES

**"Can't find file in Figma Make"**
→ Check if it's in a subfolder
→ Use file tree navigation
→ Search by filename

**"File content looks different"**
→ Make sure you copied the entire file
→ Check for cut-off content
→ Verify indentation is preserved

**"Import errors after copying"**
→ Verify folder structure matches
→ Check file extensions (.tsx vs .ts vs .css)
→ Make sure no typos in filenames

---

Ready to copy? Start with the Critical Files list! 🚀
