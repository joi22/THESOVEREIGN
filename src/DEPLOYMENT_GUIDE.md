# Supabase Edge Function Deployment Guide

## Overview
Your Supabase Edge Function `make-server-4240c378` is ready to deploy. The code exists in `/supabase/functions/make-server-4240c378/index.tsx` and contains all the necessary routes for authentication, manifesto, intel feed, archives, and briefings.

## Option 1: Deploy via Supabase CLI (Recommended)

### Prerequisites
1. Install Supabase CLI if you haven't already:
   ```bash
   npm install -g supabase
   ```

2. Link your local project to your Supabase project:
   ```bash
   supabase link --project-ref scmkektkoqjaumjrcghh
   ```
   You'll be prompted for your Supabase access token (get it from https://supabase.com/dashboard/account/tokens)

### Deploy the Function
From your project root directory, run:
```bash
supabase functions deploy make-server-4240c378
```

This will:
- Upload the function code to Supabase
- Set up the Edge Function runtime
- Make it available at: `https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/`

### Verify Deployment
Test the health endpoint:
```bash
curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health
```

Expected response:
```json
{"status":"ok"}
```

## Option 2: Deploy via Supabase Dashboard (Manual)

### Step 1: Access Edge Functions
1. Go to https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh
2. Navigate to **Edge Functions** in the left sidebar
3. Click **Create a new function** or select existing `make-server-4240c378`

### Step 2: Copy the Code
1. Open `/supabase/functions/make-server-4240c378/index.tsx` from this project
2. Copy the entire file contents (all 698 lines)
3. Paste into the Supabase Dashboard editor

### Step 3: Create kv_store.tsx
1. In the same function directory, create a new file called `kv_store.tsx`
2. Copy the contents from `/supabase/functions/server/kv_store.tsx`
3. Paste into the new file

### Step 4: Deploy
1. Click **Deploy** button in the dashboard
2. Wait for deployment to complete (usually 30-60 seconds)

### Step 5: Verify Environment Variables
Ensure these secrets are set in your Edge Function:
- ✅ SUPABASE_URL
- ✅ SUPABASE_ANON_KEY
- ✅ SUPABASE_SERVICE_ROLE_KEY
- ✅ GOOGLE_CLIENT_ID
- ✅ GOOGLE_CLIENT_SECRET

Go to: Settings → Edge Functions → Secrets to verify

## After Deployment

### Test Your Endpoints

1. **Health Check:**
   ```bash
   curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health
   ```

2. **Google OAuth Config:**
   ```bash
   curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/auth/google/config
   ```

3. **Manifesto Signatures:**
   ```bash
   curl https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/manifesto
   ```

### Update Frontend (if needed)
Your frontend is already configured to use:
```typescript
const SERVER_URL = `https://${projectId}.supabase.co/functions/v1/make-server-4240c378`;
```

No changes needed! Once deployed, your application should immediately connect.

## Troubleshooting

### 404 Errors
- Function not deployed yet
- Function name mismatch
- Check function name in Supabase Dashboard matches `make-server-4240c378`

### 405 Method Not Allowed
- CORS configuration issue
- Function deployed successfully, but with old code
- Re-deploy the function

### 500 Server Errors
- Check Edge Function logs in Supabase Dashboard
- Verify environment variables are set
- Look for errors in: Edge Functions → make-server-4240c378 → Logs

### Failed to Fetch
- Edge Function is not running
- Network connectivity issue
- Check browser console for CORS errors

## View Logs

### Via CLI:
```bash
supabase functions logs make-server-4240c378
```

### Via Dashboard:
1. Go to Edge Functions → make-server-4240c378
2. Click **Logs** tab
3. View real-time logs and errors

## Function Routes

Your deployed function includes these routes:

### Public Routes
- `GET /make-server-4240c378/health` - Health check
- `GET /make-server-4240c378/auth/google/config` - Get Google OAuth client ID
- `POST /make-server-4240c378/auth/google` - Google OAuth callback
- `POST /make-server-4240c378/signup` - Email/password signup
- `GET /make-server-4240c378/manifesto` - Get signatures
- `POST /make-server-4240c378/manifesto` - Sign manifesto
- `GET /make-server-4240c378/intel` - Get intel feed (approved only)
- `GET /make-server-4240c378/briefings` - Get briefings
- `GET /make-server-4240c378/archives` - List archives

### Protected Routes (Require Auth)
- `POST /make-server-4240c378/intel` - Create intel post
- `DELETE /make-server-4240c378/manifesto/:id` - Delete signature (admin only)
- `PUT /make-server-4240c378/intel/:id/status` - Update intel status (admin only)
- `POST /make-server-4240c378/archives` - Upload archive (admin only)
- `POST /make-server-4240c378/archives/upload-token` - Get upload token (admin only)
- `DELETE /make-server-4240c378/archives/:name` - Delete archive (admin only)
- `POST /make-server-4240c378/briefings` - Create briefing (admin only)
- `DELETE /make-server-4240c378/briefings/:id` - Delete briefing (admin only)

## Next Steps

1. **Deploy the function** using Option 1 or Option 2 above
2. **Test the health endpoint** to verify deployment
3. **Check your React app** - it should automatically connect
4. **Monitor logs** for any errors during initial requests
5. **Test authentication** with both email/password and Google OAuth

## Need Help?

- Supabase CLI Docs: https://supabase.com/docs/guides/cli
- Edge Functions Docs: https://supabase.com/docs/guides/functions
- Your Project: https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh
