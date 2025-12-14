#!/bin/bash

# Sovray Production Deployment Script
# Run this on your server after transferring files

set -e

echo "🚀 Starting Sovray deployment..."

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if in sovray directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Are you in the sovray directory?"
    exit 1
fi

# Install dependencies
echo -e "${BLUE}📦 Installing dependencies...${NC}"
npm install

# Build project
echo -e "${BLUE}🔨 Building project...${NC}"
npm run build

# Check if build succeeded
if [ ! -d "build" ]; then
    echo "❌ Error: Build directory not found. Build may have failed."
    exit 1
fi

# Copy to production directory
echo -e "${BLUE}📁 Copying to production directory...${NC}"
sudo mkdir -p /var/www/sovray
sudo rm -rf /var/www/sovray/*
sudo cp -r build/* /var/www/sovray/

# Set permissions
echo -e "${BLUE}🔐 Setting permissions...${NC}"
sudo chown -R www-data:www-data /var/www/sovray
sudo chmod -R 755 /var/www/sovray

# Configure Nginx if not already configured
if [ ! -f /etc/nginx/sites-available/sovray ]; then
    echo -e "${BLUE}⚙️  Configuring Nginx...${NC}"
    sudo tee /etc/nginx/sites-available/sovray > /dev/null <<'NGINX_EOF'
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
NGINX_EOF

    sudo ln -sf /etc/nginx/sites-available/sovray /etc/nginx/sites-enabled/
    sudo rm -f /etc/nginx/sites-enabled/default
fi

# Test Nginx config
echo -e "${BLUE}🧪 Testing Nginx configuration...${NC}"
sudo nginx -t

# Reload Nginx
echo -e "${BLUE}🔄 Reloading Nginx...${NC}"
sudo systemctl reload nginx

echo -e "${GREEN}✅ Deployment complete!${NC}"
echo ""
echo "🌐 Your site should now be available at:"
echo "   http://sovray.com"
echo ""
echo "🔒 To enable HTTPS, run:"
echo "   sudo certbot --nginx -d sovray.com -d www.sovray.com"
