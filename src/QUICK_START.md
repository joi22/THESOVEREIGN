# ⚡ QUICK START CHECKLIST
## Deploy The Sovereign Standard in 30 Minutes

---

## 📋 Pre-Flight Checklist

- [ ] Have access to sovray.com domain registrar
- [ ] Have Google Cloud account
- [ ] Have Node.js installed (check: `node --version`)
- [ ] Have terminal/command prompt access
- [ ] Have text editor (VS Code, Sublime, Notepad++, etc.)

---

## ✈️ Flight Plan (6 Phases)

### Phase 1: CREATE LOCAL PROJECT (5 min)

1. Create folder: `sovereign-platform`
2. Create subfolders:
   - `components/auth`
   - `components/sovereign`  
   - `components/ui`
   - `components/figma`
   - `utils/supabase`
   - `supabase/functions/server`
   - `styles`

✅ Done? → Proceed to Phase 2

---

### Phase 2: ADD CONFIG FILES (5 min)

Open **SETUP_FILES.md** and create these 6 files:

1. [ ] `package.json`
2. [ ] `vite.config.js`
3. [ ] `index.html`
4. [ ] `main.tsx`
5. [ ] `tsconfig.json`
6. [ ] `tsconfig.node.json`

✅ Done? → Proceed to Phase 3

---

### Phase 3: COPY APPLICATION FILES (10 min)

Copy files from Figma Make to your local folder.

**Essential files (must have):**
- [ ] `App.tsx`
- [ ] `styles/globals.css`
- [ ] `utils/supabase/client.ts`
- [ ] `utils/supabase/info.tsx`

**Component files (7):**
- [ ] All files in components/ root (Hero, Features, Stats, etc.)

**Auth files (3):**
- [ ] All files in components/auth/

**Sovereign files (4):**
- [ ] All files in components/sovereign/

**UI files (47):**
- [ ] All files in components/ui/

**Figma files (1):**
- [ ] components/figma/ImageWithFallback.tsx

**Server files (2):**
- [ ] supabase/functions/server/index.tsx
- [ ] supabase/functions/server/kv_store.tsx

✅ Done? → Proceed to Phase 4

---

### Phase 4: BUILD & TEST (3 min)

Open terminal in `sovereign-platform` folder:

```bash
# Install
npm install

# Build
npm run build

# Test (optional)
npm run dev
```

**Expected output:**
```
✓ built in xxxs
```

❌ **If errors:** Fix them before proceeding!

✅ Done? → Proceed to Phase 5

---

### Phase 5: DEPLOY TO FIREBASE (5 min)

```bash
# Install Firebase
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting
```

**Settings:**
- Public directory: `dist`
- Single-page app: `Yes`
- GitHub: `No`
- Overwrite: `No`

```bash
# Deploy!
npm run build
firebase deploy --only hosting
```

**You'll get a URL like:**
`https://sovereign-standard.web.app`

✅ Test this URL! → Proceed to Phase 6

---

### Phase 6: CONNECT DOMAIN (2 min + wait time)

**In Firebase Console:**
1. Hosting → Add custom domain
2. Enter: `sovray.com`
3. Copy the DNS records shown

**In your domain registrar:**
1. Go to DNS settings
2. Add A records:
   - `@` → `151.101.1.195`
   - `@` → `151.101.65.195`
3. Add TXT record (verification from Firebase)
4. Save

**Wait:** DNS takes 1-24 hours (usually ~1 hour)

✅ Done? → Your site goes live!

---

## 🔧 POST-DEPLOYMENT SETUP (5 min)

### Configure Supabase

**In Supabase Dashboard:**

1. Authentication → URL Configuration
2. Site URL: `https://sovray.com`
3. Redirect URLs:
   ```
   https://sovray.com/**
   https://www.sovray.com/**
   ```

### Fix Google OAuth

**In Google Cloud Console:**

1. APIs & Services → Credentials
2. Edit OAuth Client
3. Add redirect URI:
   ```
   https://scmkektkoqjaumjrcghh.supabase.co/auth/v1/callback
   https://sovray.com/auth/callback
   ```

---

## 🎉 SUCCESS CHECKLIST

Test these after DNS propagates:

- [ ] https://sovray.com loads
- [ ] SSL certificate active (green padlock)
- [ ] Email/password login works
- [ ] Google OAuth works (no 403)
- [ ] Admin login works (harriscj@everdiligentconsulting.com)
- [ ] Dashboard accessible
- [ ] All features working

---

## ⏱️ Time Breakdown

- Phase 1: 5 minutes
- Phase 2: 5 minutes  
- Phase 3: 10 minutes
- Phase 4: 3 minutes
- Phase 5: 5 minutes
- Phase 6: 2 minutes + wait
- Post-deploy: 5 minutes

**Total active time: ~35 minutes**
**Total wait time: 1-24 hours (DNS)**

---

## 🆘 Emergency Troubleshooting

**Build fails?**
→ Check that all files are copied
→ Verify folder structure matches

**Deploy fails?**
→ Make sure `npm run build` works first
→ Check Firebase CLI is logged in

**Domain not working?**
→ Wait longer (DNS can take 24-48 hours)
→ Check https://dnschecker.org

**Google OAuth 403?**
→ Verify redirect URIs match exactly
→ Use correct Supabase project ref
→ Wait 5 min after saving changes

**Need detailed help?**
→ See DEPLOYMENT_GUIDE.md

---

## 📚 Full Documentation

- **README_EXPORT.md** - Complete export overview
- **EXPORT_GUIDE.md** - File list and structure  
- **SETUP_FILES.md** - All config file contents
- **DEPLOYMENT_GUIDE.md** - Detailed step-by-step guide

---

## 🚀 Ready to Launch?

Start with Phase 1!

**Destination: https://sovray.com**

Let's make your platform sovereign! 🦅