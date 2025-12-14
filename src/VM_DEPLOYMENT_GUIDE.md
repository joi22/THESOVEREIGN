# 🚀 Deploy The Sovereign Standard to Google Cloud VM
## Complete Guide for sovray.com

---

## 📋 Your Infrastructure

**Domain:** sovray.com (registered with Hostinger)  
**Front-end Hosting:** Google Cloud Compute Engine VM  
**Backend:** Supabase (Database, Auth, Edge Functions)  
**Project Location:** `~/thesovereignstandard/`  

---

## ⚡ Quick Steps Overview

1. Update DNS records in Hostinger → Point to your VM IP
2. Configure Nginx on VM → Add sovray.com server block
3. Update SSL certificates → Add sovray.com to Certbot
4. Update Supabase settings → Change redirect URLs
5. Update Google OAuth → Change authorized domains
6. Test everything → Verify all features work

**Total time:** ~30 minutes + DNS wait (1-48 hours)

---

## STEP 1: Get Your VM's IP Address

SSH into your Google Cloud VM:

```bash
# Check your VM's external IP
curl ifconfig.me
```

**Write down this IP address** - you'll need it for DNS configuration.

Example output: `34.123.45.67`

---

## STEP 2: Update DNS Records in Hostinger

### Login to Hostinger

1. Go to https://hpanel.hostinger.com
2. Login with your credentials
3. Navigate to: **Domains** → **sovray.com** → **DNS / Name Servers**

### Delete Old DNS Records

If there are existing A or CNAME records pointing to old servers, delete them.

### Add New DNS Records

Add these 4 records (replace `YOUR_VM_IP` with the IP from Step 1):

**Record 1 - Root domain:**
```
Type: A
Name: @ (or leave blank)
Points to: YOUR_VM_IP
TTL: 3600
```

**Record 2 - WWW subdomain:**
```
Type: A
Name: www
Points to: YOUR_VM_IP  
TTL: 3600
```

**Record 3 (Optional) - CAA Record for SSL:**
```
Type: CAA
Name: @ (or leave blank)
Tag: issue
Value: letsencrypt.org
TTL: 3600
```

### Save Changes

Click **Save** or **Add Record** after each entry.

### Verify DNS Propagation

DNS changes take time to propagate (1-48 hours, usually 1-4 hours).

Check status at: https://dnschecker.org/#A/sovray.com

You should see your VM IP appearing globally.

---

## STEP 3: Configure Nginx on Your VM

SSH into your VM:

```bash
ssh your-username@YOUR_VM_IP
cd ~/thesovereignstandard
```

### Find Your Nginx Configuration

Your Nginx config is likely in one of these locations:

```bash
# Check if config exists
ls -la /etc/nginx/sites-available/
ls -la /etc/nginx/conf.d/
```

### Update Nginx Server Block

Edit your Nginx configuration file:

```bash
sudo nano /etc/nginx/sites-available/default
# OR
sudo nano /etc/nginx/conf.d/default.conf
```

**Find the `server_name` line** and update it:

```nginx
server {
    listen 80;
    listen [::]:80;
    
    # UPDATE THIS LINE:
    server_name sovray.com www.sovray.com;
    
    # Root directory for your React build
    root /home/YOUR_USERNAME/thesovereignstandard/dist;
    index index.html;
    
    # React Router support
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    
    # Cache static assets
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

**Replace `YOUR_USERNAME`** with your actual username.

### Test Nginx Configuration

```bash
sudo nginx -t
```

You should see:
```
nginx: configuration file /etc/nginx/nginx.conf test is successful
```

### Reload Nginx

```bash
sudo systemctl reload nginx
```

---

## STEP 4: Update SSL Certificates with Certbot

### Remove Old Certificates (if any)

```bash
# List existing certificates
sudo certbot certificates

# If you see old domain certificates, delete them
sudo certbot delete --cert-name thesovereignstandard.com
sudo certbot delete --cert-name thesovreignstandard.com
```

### Generate New SSL Certificate for sovray.com

```bash
sudo certbot --nginx -d sovray.com -d www.sovray.com
```

**Answer the prompts:**
- Email address: (your email)
- Agree to Terms: Yes
- Share email: No (or Yes, your choice)
- Redirect HTTP to HTTPS: Yes (recommended - option 2)

Certbot will:
1. Verify domain ownership (via ACME challenge)
2. Generate SSL certificates
3. Auto-configure Nginx for HTTPS
4. Set up auto-renewal

### Verify SSL Works

After DNS propagates and Certbot succeeds:

```bash
# Test HTTPS
curl -I https://sovray.com
```

You should see `HTTP/2 200` or `HTTP/1.1 200`

---

## STEP 5: Rebuild and Deploy Your React App

Your code needs to reference the new domain in any hard-coded URLs.

### Check for Old Domain References

```bash
cd ~/thesovereignstandard
grep -r "thesovereignstandard" . --exclude-dir=node_modules --exclude-dir=dist
grep -r "thesovreignstandard" . --exclude-dir=node_modules --exclude-dir=dist
```

If you find any, update them to `sovray.com`.

### Rebuild Your App

```bash
cd ~/thesovereignstandard
npm run build
```

### Verify Nginx is Serving the New Build

```bash
# Check that dist folder exists
ls -la dist/

# Reload Nginx (if needed)
sudo systemctl reload nginx
```

---

## STEP 6: Update Supabase Settings

### Go to Supabase Dashboard

URL: https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh

### Update Site URL

1. Navigate to: **Authentication** → **URL Configuration**
2. Update **Site URL**:
   ```
   https://sovray.com
   ```

### Update Redirect URLs

In the same **URL Configuration** section, under **Redirect URLs**, add:

```
https://sovray.com
https://sovray.com/**
https://www.sovray.com
https://www.sovray.com/**
http://localhost:5173/**
```

**Remove these old URLs:**
```
https://thesovereignstandard.com
https://thesovereignstandard.com/**
https://www.thesovereignstandard.com
https://www.thesovereignstandard.com/**
https://thesovreignstandard.com
https://thesovreignstandard.com/**
https://www.thesovreignstandard.com
https://www.thesovreignstandard.com/**
```

### Click Save

---

## STEP 7: Update Google OAuth Settings

### Go to Google Cloud Console

URL: https://console.cloud.google.com/apis/credentials

### Find Your OAuth 2.0 Client ID

Look for your OAuth client (probably named something like "Sovereign Standard" or "Web client").

Click **Edit** (pencil icon).

### Update Authorized JavaScript Origins

**Add these:**
```
https://sovray.com
https://www.sovray.com
```

**Remove these (if present):**
```
https://thesovereignstandard.com
https://www.thesovereignstandard.com
https://thesovreignstandard.com
https://www.thesovreignstandard.com
```

**Keep these:**
```
https://scmkektkoqjaumjrcghh.supabase.co
http://localhost:5173
```

### Update Authorized Redirect URIs

**Add these:**
```
https://sovray.com/auth/callback
https://www.sovray.com/auth/callback
```

**Remove these (if present):**
```
https://thesovereignstandard.com/auth/callback
https://www.thesovereignstandard.com/auth/callback
https://thesovreignstandard.com/auth/callback
https://www.thesovreignstandard.com/auth/callback
```

**Keep these:**
```
https://scmkektkoqjaumjrcghh.supabase.co/auth/v1/callback
http://localhost:5173/auth/callback
```

### Click Save

---

## STEP 8: Wait for DNS Propagation

DNS changes can take 1-48 hours to fully propagate globally. Usually it takes 1-4 hours.

### Check DNS Status

Use this tool: https://dnschecker.org/#A/sovray.com

You should see your VM IP address appearing in most locations around the world.

### What to Expect

- ⏱️ **1-10 minutes:** Local DNS cache clears
- ⏱️ **10-60 minutes:** Most ISPs see new records
- ⏱️ **1-4 hours:** ~90% of global DNS servers updated
- ⏱️ **24-48 hours:** 100% global propagation

---

## STEP 9: Test Everything

After DNS propagates, test all features:

### Domain & SSL Tests

- [ ] Visit https://sovray.com - site loads
- [ ] Visit https://www.sovray.com - redirects to sovray.com
- [ ] Green padlock appears (SSL active)
- [ ] No certificate warnings
- [ ] No mixed content warnings in console

### Authentication Tests

- [ ] Email/password registration works
- [ ] Email/password login works
- [ ] Google OAuth login works (no 403 errors)
- [ ] Password reset email sends
- [ ] Terms checkbox prevents signup when unchecked

### Feature Tests

- [ ] Admin login works (harriscj@everdiligentconsulting.com)
- [ ] Admin dashboard loads (Level 5 access)
- [ ] Intel Feed displays
- [ ] Manifesto displays
- [ ] War Chest/Tribute loads
- [ ] All navigation works

### Performance Tests

```bash
# Test page load speed
curl -o /dev/null -s -w 'Total: %{time_total}s\n' https://sovray.com

# Should be under 2 seconds for first load
```

---

## 🆘 Troubleshooting

### DNS not propagating?

**Problem:** sovray.com doesn't load or shows old site

**Solutions:**
- Wait longer (up to 48 hours)
- Clear your local DNS cache:
  - **Mac:** `sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder`
  - **Windows:** `ipconfig /flushdns`
  - **Linux:** `sudo systemd-resolve --flush-caches`
- Check dnschecker.org - if most locations show your new IP, it's working
- Try accessing from your phone with WiFi off (uses cellular DNS)

### Certbot fails with 404 errors?

**Problem:** Certbot can't verify domain ownership

**Causes:**
- DNS hasn't propagated yet → **Wait longer**
- Nginx not serving ACME challenge → Check Nginx is running
- Firewall blocking port 80 → Check VM firewall rules

**Solution:**
```bash
# Make sure Nginx is running
sudo systemctl status nginx

# Check firewall
sudo ufw status

# If UFW is active, allow HTTP/HTTPS
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
```

### Google OAuth still shows 403 error?

**Problem:** "Error 403: redirect_uri_mismatch"

**Causes:**
- OAuth settings not saved → Go back and click Save
- Still using old redirect URIs → Double-check Google Console
- Cache issue → Wait 5-10 minutes after saving

**Solution:**
1. Go to Google Console → APIs & Services → Credentials
2. Edit OAuth Client
3. Verify redirect URIs EXACTLY match:
   - `https://scmkektkoqjaumjrcghh.supabase.co/auth/v1/callback`
   - `https://sovray.com/auth/callback`
4. Click Save
5. Wait 5 minutes
6. Clear browser cache
7. Try again in incognito/private browsing

### Site loads but looks broken (blank page)?

**Problem:** React app not building correctly

**Solution:**
```bash
cd ~/thesovereignstandard

# Clean rebuild
rm -rf dist node_modules
npm install
npm run build

# Check for errors in build output
# If successful, dist/ folder should have index.html and assets/

# Reload Nginx
sudo systemctl reload nginx
```

### "Connection is not private" SSL warning?

**Problem:** SSL certificate not working

**Causes:**
- Certbot hasn't run yet → Run certbot command from Step 4
- DNS not propagated → Wait for DNS to propagate first
- Certificate for wrong domain → Check cert with `sudo certbot certificates`

**Solution:**
```bash
# Check what certificates exist
sudo certbot certificates

# If wrong domain, delete and recreate
sudo certbot delete --cert-name OLD_DOMAIN
sudo certbot --nginx -d sovray.com -d www.sovray.com
```

---

## ✅ Success Checklist

You're done when ALL of these are checked:

- [ ] DNS records updated in Hostinger
- [ ] DNS propagated (visible on dnschecker.org)
- [ ] Nginx configured with sovray.com server_name
- [ ] SSL certificate generated for sovray.com
- [ ] React app rebuilt and deployed to dist/
- [ ] Supabase Site URL updated to https://sovray.com
- [ ] Supabase Redirect URLs updated
- [ ] Google OAuth JavaScript origins updated
- [ ] Google OAuth Redirect URIs updated
- [ ] https://sovray.com loads with green padlock
- [ ] Email/password auth works
- [ ] Google OAuth works (no 403)
- [ ] Admin dashboard accessible
- [ ] All features operational

---

## 🎉 Congratulations!

**Your Sovereign Standard is now live at: https://sovray.com**

The platform is fully operational with:
- ✅ Custom domain (sovray.com)
- ✅ SSL/HTTPS encryption
- ✅ Google OAuth authentication  
- ✅ All sovereign features working
- ✅ Professional deployment on Google Cloud

---

## 📝 Future Maintenance

### Updating Your App

When you make code changes:

```bash
# On your VM
cd ~/thesovereignstandard

# Pull latest code from GitHub (if using Git)
git pull

# Rebuild
npm run build

# Reload Nginx
sudo systemctl reload nginx
```

### SSL Certificate Renewal

Certbot auto-renews certificates. Test auto-renewal:

```bash
sudo certbot renew --dry-run
```

If successful, your certificates will auto-renew every 90 days.

### Monitoring

Check Nginx logs:

```bash
# Access logs
sudo tail -f /var/log/nginx/access.log

# Error logs
sudo tail -f /var/log/nginx/error.log
```

---

## 🔗 Quick Reference Links

- **Your Site:** https://sovray.com
- **Hostinger Panel:** https://hpanel.hostinger.com
- **Supabase Dashboard:** https://supabase.com/dashboard/project/scmkektkoqjaumjrcghh
- **Google Cloud Console:** https://console.cloud.google.com
- **DNS Checker:** https://dnschecker.org/#A/sovray.com
- **SSL Checker:** https://www.ssllabs.com/ssltest/analyze.html?d=sovray.com

---

**🦅 Your platform is sovereign! 🦅**
