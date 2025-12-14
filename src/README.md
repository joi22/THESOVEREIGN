# The Sovereign Standard

Elite intelligence platform for sovereign individuals.

## 🚨 ANSWER TO YOUR QUESTION

**"Why aren't my pictures being added when downloading from Figma or viewing on GitHub?"**

**ANSWER:** Figma Make doesn't export the actual image files - only code with broken `figma:asset` references. The PNG files never get included in downloads or GitHub.

**FIX (30 seconds):**
```bash
chmod +x setup-images.sh && ./setup-images.sh
```

**Full explanation:** [YOUR_QUESTION_ANSWERED.md](./YOUR_QUESTION_ANSWERED.md)

---

## 📚 Documentation

Choose your path:

### 🆕 First Time Deployment
→ **[START_HERE_COMPLETE.md](./START_HERE_COMPLETE.md)** - Complete step-by-step guide from scratch

### 🖼️ Image Issues
→ **[ANSWER_TO_YOUR_QUESTION.md](./ANSWER_TO_YOUR_QUESTION.md)** - Why images aren't included & how to fix
→ **[IMAGES_CRITICAL_README.md](./IMAGES_CRITICAL_README.md)** - Detailed image troubleshooting

### 🔄 Quick Updates
→ **[server-deploy.sh](./server-deploy.sh)** - One-command deployment script

---

## ⚡ Quick Start

### 1. Fix Images (REQUIRED)

```bash
# Run the setup script
./setup-images.sh

# Or manually add these 4 files to src/assets/:
# - 6559e7c59a1f22e1d408c8064b2f30252176d549.png (logo)
# - 6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png (hero banner)
# - c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png (chess image)
# - ff4669d30ae964c8788be401fc655feeb88f0093.png (champion image)
```

### 2. Local Development

```bash
npm install
npm run dev
# Visit http://localhost:3000
```

### 3. Build for Production

```bash
npm run build
# Output in ./build folder
```

---

## 🚀 Deployment to Google Cloud

### First-Time Setup

Follow the complete guide: **[START_HERE_COMPLETE.md](./START_HERE_COMPLETE.md)**

Summary:
1. Create Google Cloud VM (e2-medium, Ubuntu 22.04)
2. Reserve static IP and configure DNS
3. Install Node.js 20, Nginx, Certbot
4. Clone repository and build
5. Configure Nginx and enable SSL
6. Update Google OAuth settings

### Quick Deploy (After Initial Setup)

```bash
# On server:
cd ~/sovray
./server-deploy.sh
```

Or manually:
```bash
git pull
npm install
npm run build
sudo cp -r build/* /var/www/sovray/
sudo systemctl reload nginx
```

---

## 🔧 Technology Stack

- **Frontend:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS 4.0
- **Animation:** Motion (Framer Motion)
- **Backend:** Supabase (Database, Auth, Edge Functions)
- **Server:** Hono on Supabase Edge Functions
- **Hosting:** Google Cloud Compute Engine VM
- **Web Server:** Nginx + Let's Encrypt SSL
- **Authentication:** Email/Password + Google OAuth

---

## 📁 Project Structure

```
sovray/
├── src/
│   ├── assets/              # Images (ADD YOUR 4 PNG FILES HERE!)
│   └── main.tsx             # App entry point
├── components/
│   ├── Hero.tsx             # Hero section with framed images
│   ├── Features.tsx         # Three pillars
│   ├── Navbar.tsx           # Navigation with logo
│   ├── auth/                # Authentication components
│   ├── sovereign/           # Dashboard and authenticated sections
│   └── ui/                  # Reusable UI components
├── supabase/
│   └── functions/
│       └── server/          # Hono backend server
│           ├── index.tsx    # Server routes
│           └── kv_store.tsx # Database utilities
├── utils/
│   └── supabase/            # Supabase client & config
├── setup-images.sh          # Image setup script (Mac/Linux)
├── setup-images.bat         # Image setup script (Windows)
├── server-deploy.sh         # Deployment script
└── vite.config.ts           # Vite configuration
```

---

## 🌐 Environment Variables

Your Supabase credentials are already configured in the codebase:
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`

---

## 🔐 Google OAuth Setup

After deploying to sovray.com:

1. Go to: https://console.cloud.google.com/apis/credentials
2. Edit your OAuth 2.0 Client ID
3. Add authorized origins:
   - `https://sovray.com`
   - `https://www.sovray.com`
4. Add redirect URI:
   - `https://scmkektkoqjaumjrcghh.supabase.co/auth/v1/callback`
5. Save

---

## 📋 Required Files Checklist

Before deploying, verify:

- [ ] All 4 PNG files in `src/assets/`
- [ ] `npm install` completes without errors
- [ ] `npm run build` succeeds
- [ ] Images appear in `build/assets/`
- [ ] Code pushed to GitHub
- [ ] DNS A records configured
- [ ] Google OAuth credentials updated

---

## 🐛 Troubleshooting

### Images showing as white squares?
→ Check `/IMAGES_CRITICAL_README.md`

### Site not loading?
```bash
sudo systemctl status nginx
sudo tail -50 /var/log/nginx/error.log
```

### Google OAuth errors?
- Verify authorized origins include `https://sovray.com`
- Check redirect URI includes Supabase callback URL
- Wait 5 minutes after updating Google Cloud Console

### Build fails?
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📞 Support

- **Image Issues:** `/ANSWER_TO_YOUR_QUESTION.md`
- **Deployment:** `/START_HERE_COMPLETE.md`
- **Quick Reference:** `/DEPLOYMENT_CHECKLIST.md`

---

## 🎯 Production URL

https://sovray.com

---

## ⚖️ License

Proprietary - Ever Diligent Consulting, LLC

---

**🚀 Ready to deploy?** Start here: [START_HERE_COMPLETE.md](./START_HERE_COMPLETE.md)