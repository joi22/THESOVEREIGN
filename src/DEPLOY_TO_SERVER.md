# Deploy Sovray to Production Server

## Step 1: Download Project from Figma Make

In Figma Make, click the **Download** button (or export option) to download the complete project as a ZIP file.

## Step 2: Transfer to Server

### Option A: Using SCP (from your local machine)
```bash
# Unzip the downloaded file first
unzip sovray.zip

# Transfer to server
scp -r sovray harriscj@35.245.234.21:~/
```

### Option B: Using GitHub (recommended)
```bash
# On your local machine, inside the sovray directory
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main

# Then on the server
cd ~
git clone <your-github-repo-url> sovray
```

## Step 3: On the Server - Install and Build

```bash
# SSH into server
ssh harriscj@35.245.234.21

# Navigate to project
cd ~/sovray

# Install dependencies
npm install

# Build the project
npm run build

# Copy to production directory
sudo mkdir -p /var/www/sovray
sudo cp -r build/* /var/www/sovray/
sudo chown -R www-data:www-data /var/www/sovray
sudo chmod -R 755 /var/www/sovray
```

## Step 4: Configure Nginx

```bash
# Create Nginx config
sudo tee /etc/nginx/sites-available/sovray <<'EOF'
server {
    listen 80;
    server_name sovray.com www.sovray.com;

    root /var/www/sovray;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Static assets caching
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
EOF

# Enable the site
sudo ln -sf /etc/nginx/sites-available/sovray /etc/nginx/sites-enabled/

# Remove default
sudo rm -f /etc/nginx/sites-enabled/default

# Test config
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

## Step 5: Setup SSL with Certbot

```bash
sudo certbot --nginx -d sovray.com -d www.sovray.com
```

## Step 6: Verify

Visit https://sovray.com and everything should work!

## Future Deployments

After making changes:

```bash
cd ~/sovray
git pull  # if using git
npm install  # if dependencies changed
npm run build
sudo rm -rf /var/www/sovray/*
sudo cp -r build/* /var/www/sovray/
sudo chown -R www-data:www-data /var/www/sovray
sudo systemctl reload nginx
```
