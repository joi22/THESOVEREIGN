# 📚 Documentation Index - The Sovereign Standard

Quick navigation to all guides and resources.

---

## 🚨 START HERE

### First Time User?
→ **[START_HERE_COMPLETE.md](./START_HERE_COMPLETE.md)**
   Complete step-by-step deployment guide from scratch (VM creation to production)

### Images Missing/Broken?
→ **[ANSWER_TO_YOUR_QUESTION.md](./ANSWER_TO_YOUR_QUESTION.md)**
   Why your pictures aren't included when downloading from Figma Make

→ **[WHY_IMAGES_MISSING.txt](./WHY_IMAGES_MISSING.txt)**
   Simple text explanation with visual diagrams

---

## 🖼️ Image Setup & Troubleshooting

| Document | Purpose |
|----------|---------|
| [ANSWER_TO_YOUR_QUESTION.md](./ANSWER_TO_YOUR_QUESTION.md) | Complete explanation of the image problem & all solutions |
| [IMAGES_CRITICAL_README.md](./IMAGES_CRITICAL_README.md) | Detailed image troubleshooting guide |
| [WHY_IMAGES_MISSING.txt](./WHY_IMAGES_MISSING.txt) | Plain text explanation with visual ASCII diagrams |
| [src/assets/README_IMAGES.md](./src/assets/README_IMAGES.md) | Asset folder documentation |

**Quick Fix Scripts:**
- `setup-images.sh` (Mac/Linux) - Automated image setup
- `setup-images.bat` (Windows) - Automated image setup

---

## 🚀 Deployment Guides

| Document | Use Case |
|----------|----------|
| [START_HERE_COMPLETE.md](./START_HERE_COMPLETE.md) | ⭐ **Primary Guide** - Complete first-time deployment |
| [server-deploy.sh](./server-deploy.sh) | Quick deploy script for updates |
| [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) | Checklist to verify successful deployment |

**Legacy Deployment Docs (Reference Only):**
- Various `DEPLOY_*.md` files - Historical documentation from iterative development

---

## 🔧 Technical Reference

| Document | Content |
|----------|---------|
| [README.md](./README.md) | Main project README with quick start |
| [package.json](./package.json) | Dependencies and scripts |
| [vite.config.ts](./vite.config.ts) | Build configuration |
| [tsconfig.json](./tsconfig.json) | TypeScript configuration |

---

## 📁 Project Structure

```
sovray/
│
├── 📄 START_HERE_COMPLETE.md           ⭐ START HERE for deployment
├── 📄 ANSWER_TO_YOUR_QUESTION.md       ⭐ START HERE for image issues
├── 📄 README.md                         Main project documentation
│
├── 🖼️ IMAGE SETUP
│   ├── setup-images.sh                  Mac/Linux image setup script
│   ├── setup-images.bat                 Windows image setup script
│   ├── IMAGES_CRITICAL_README.md        Image troubleshooting
│   └── WHY_IMAGES_MISSING.txt           Plain text explanation
│
├── 🚀 DEPLOYMENT
│   ├── server-deploy.sh                 Deployment automation script
│   ├── DEPLOYMENT_CHECKLIST.md          Verification checklist
│   └── deploy.sh / deploy.bat           Local deployment helpers
│
├── 💻 SOURCE CODE
│   ├── App.tsx                          Main app component
│   ├── components/                      React components
│   │   ├── Hero.tsx                     Hero section
│   │   ├── Navbar.tsx                   Navigation
│   │   ├── Features.tsx                 Three pillars
│   │   ├── auth/                        Authentication
│   │   ├── sovereign/                   Dashboard
│   │   └── ui/                          UI components
│   ├── src/
│   │   ├── main.tsx                     Entry point
│   │   └── assets/                      ⚠️ ADD YOUR IMAGES HERE
│   ├── utils/
│   │   └── supabase/                    Supabase client
│   └── supabase/
│       └── functions/
│           └── server/                  Backend API (Hono)
│
└── 🛠️ CONFIGURATION
    ├── vite.config.ts                   Vite build config
    ├── tsconfig.json                    TypeScript config
    ├── package.json                     Dependencies
    └── index.html                       HTML template
```

---

## 🎯 Common Tasks

### "I just downloaded the project and want to deploy it"
1. Read [ANSWER_TO_YOUR_QUESTION.md](./ANSWER_TO_YOUR_QUESTION.md) - Understand the image issue
2. Run `./setup-images.sh` - Fix images immediately
3. Follow [START_HERE_COMPLETE.md](./START_HERE_COMPLETE.md) - Deploy step-by-step

### "My images are showing as white squares"
1. Check [WHY_IMAGES_MISSING.txt](./WHY_IMAGES_MISSING.txt) - Understand the problem
2. Follow [IMAGES_CRITICAL_README.md](./IMAGES_CRITICAL_README.md) - Troubleshoot
3. Run `./setup-images.sh` - Quick fix

### "I need to update my deployed site"
1. Make your changes locally
2. Test with `npm run dev`
3. Push to GitHub: `git push`
4. On server: `./server-deploy.sh`

### "I'm starting from scratch with a new VM"
1. Follow [START_HERE_COMPLETE.md](./START_HERE_COMPLETE.md) completely
2. Don't skip any steps
3. Use [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) to verify

### "Google OAuth isn't working"
1. Check [START_HERE_COMPLETE.md](./START_HERE_COMPLETE.md) - Part 7
2. Verify authorized origins include `https://sovray.com`
3. Verify redirect URI includes Supabase callback URL
4. Wait 5 minutes after changes in Google Cloud Console

---

## 📊 Document Priority

| Priority | Documents | When to Use |
|----------|-----------|-------------|
| 🔴 Critical | START_HERE_COMPLETE.md<br>ANSWER_TO_YOUR_QUESTION.md | First deployment, Image issues |
| 🟡 Important | IMAGES_CRITICAL_README.md<br>README.md | Troubleshooting, Reference |
| 🟢 Reference | DEPLOYMENT_CHECKLIST.md<br>server-deploy.sh | Verification, Updates |
| ⚪ Legacy | Various DEPLOY_*.md files | Historical context only |

---

## 🆘 Troubleshooting Quick Links

| Problem | Solution |
|---------|----------|
| Images not showing | [ANSWER_TO_YOUR_QUESTION.md](./ANSWER_TO_YOUR_QUESTION.md) |
| Can't deploy to server | [START_HERE_COMPLETE.md](./START_HERE_COMPLETE.md) |
| Build fails | Check `src/assets/` has 4 PNG files |
| 404 errors | Verify Nginx config and file permissions |
| SSL certificate errors | Re-run Certbot, check DNS |
| Google OAuth fails | Update authorized origins in Google Cloud |

---

## 💡 Quick Commands

### Setup Images
```bash
# Mac/Linux
chmod +x setup-images.sh && ./setup-images.sh

# Windows
setup-images.bat
```

### Local Development
```bash
npm install
npm run dev
# Visit http://localhost:3000
```

### Build for Production
```bash
npm run build
# Output in ./build/
```

### Deploy to Server
```bash
# On server
cd ~/sovray
./server-deploy.sh
```

### Verify Images Exist
```bash
ls -la src/assets/*.png
# Should show 4 PNG files
```

---

## 📝 Maintenance

### Regular Updates
1. Update code locally
2. Test thoroughly: `npm run dev`
3. Build: `npm run build`
4. Push: `git push`
5. Deploy: SSH to server → `./server-deploy.sh`

### SSL Certificate Renewal
Automatic via Certbot, but verify:
```bash
sudo certbot renew --dry-run
```

### Backup
Important files to backup:
- `/var/www/sovray/` (production files)
- `~/sovray/` (source code - but also on GitHub)
- Nginx config: `/etc/nginx/sites-available/sovray`

---

## 🎓 Learning Path

1. **Understand the Image Issue** (10 min)
   - Read [ANSWER_TO_YOUR_QUESTION.md](./ANSWER_TO_YOUR_QUESTION.md)
   - Or [WHY_IMAGES_MISSING.txt](./WHY_IMAGES_MISSING.txt) for simple version

2. **Fix Images** (5 min)
   - Run `./setup-images.sh`
   - Verify with `ls -la src/assets/*.png`

3. **Deploy** (30-60 min)
   - Follow [START_HERE_COMPLETE.md](./START_HERE_COMPLETE.md)
   - Use [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) to verify

4. **Test & Verify** (10 min)
   - Visit https://sovray.com
   - Test all features
   - Verify images display correctly

---

## 🔗 External Resources

- **Figma Make:** Where this project was built
- **Google Cloud Console:** https://console.cloud.google.com
- **Supabase Dashboard:** Your Supabase project dashboard
- **GitHub Repository:** Your sovray repository
- **Domain Registrar:** Where sovray.com DNS is managed

---

## ✅ Success Criteria

Your deployment is complete when:
- [ ] All 4 images exist in `src/assets/`
- [ ] Project builds without errors
- [ ] Site loads at https://sovray.com
- [ ] Images display (no white squares)
- [ ] SSL certificate is valid (green padlock)
- [ ] Google OAuth works
- [ ] Email signup works
- [ ] Mobile responsive
- [ ] No console errors

---

**Ready to start?**

→ **New User:** [START_HERE_COMPLETE.md](./START_HERE_COMPLETE.md)

→ **Image Issues:** [ANSWER_TO_YOUR_QUESTION.md](./ANSWER_TO_YOUR_QUESTION.md)

→ **Quick Deploy:** `./server-deploy.sh`
