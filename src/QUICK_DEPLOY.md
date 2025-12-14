# Quick Deployment Reference

## 🚀 Deploy in 3 Commands (Fastest Method)

```bash
# 1. Install Supabase CLI (if not installed)
npm install -g supabase

# 2. Login to Supabase
supabase login

# 3. Deploy the function
supabase functions deploy make-server-4240c378 --project-ref scmkektkoqjaumjrcghh
```

## ✅ Verify Deployment

```bash
curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health
```

Expected: `{"status":"ok"}`

## 🎯 One-Line Deploy (Use deployment script)

**Linux/Mac:**
```bash
chmod +x deploy.sh && ./deploy.sh
```

**Windows:**
```cmd
deploy.bat
```

## 📱 Manual Dashboard Deployment

1. Go to: https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh/functions
2. Select or create function: `make-server-4240c378`
3. Copy contents from: `/supabase/functions/make-server-4240c378/index.tsx`
4. Ensure `kv_store.tsx` is also present
5. Click **Deploy**

## 🔧 Troubleshooting

**"Not logged in"**
```bash
supabase login
```

**"Project not linked"**
```bash
supabase link --project-ref scmkektkoqjaumjrcghh
```

**"Function not found" (404)**
- Wait 30 seconds after deployment
- Check function name matches exactly: `make-server-4240c378`

**"Failed to fetch"**
- Function might still be deploying
- Check logs: `supabase functions logs make-server-4240c378`
- Verify environment variables are set

## 📊 Monitor After Deployment

```bash
# Watch real-time logs
supabase functions logs make-server-4240c378 --follow

# View function details
supabase functions list
```

## 🌐 Your Endpoints

Once deployed, your API will be live at:

**Base URL:**
```
https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378
```

**Test Endpoints:**
- `/health` - Health check
- `/manifesto` - Get signatures
- `/intel` - Get intel feed
- `/briefings` - Get briefings
- `/auth/google/config` - Get Google OAuth config

## ⚡ What Happens After Deployment?

1. ✅ Your React app will automatically connect
2. ✅ Google OAuth will work with sovray.com
3. ✅ All API endpoints become available
4. ✅ "Failed to fetch" errors will disappear

## 🎉 Success Indicators

After deployment, you should see:
- ✅ Health endpoint returns `{"status":"ok"}`
- ✅ No more 404/405 errors in browser console
- ✅ Login modal works for both email and Google
- ✅ Manifesto signatures load
- ✅ Intel feed displays

## 📖 Full Documentation

See `DEPLOYMENT_GUIDE.md` for complete instructions and troubleshooting.

---

**Your Supabase Project:** https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh

**Need help?** Check the logs or review DEPLOYMENT_GUIDE.md
