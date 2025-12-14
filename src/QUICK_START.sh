#!/bin/bash

# Quick Start Script for Sovray Deployment
# This helps you get started quickly

echo "╔════════════════════════════════════════════════════════╗"
echo "║     THE SOVEREIGN STANDARD - DEPLOYMENT HELPER        ║"
echo "╚════════════════════════════════════════════════════════╝"
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

# Check if we're on the server or local machine
if [ -f "/etc/nginx/nginx.conf" ]; then
    echo -e "${GREEN}✓ Detected: Running on production server${NC}"
    ON_SERVER=true
else
    echo -e "${YELLOW}⚠ Detected: Running on local machine${NC}"
    ON_SERVER=false
fi

echo ""

if [ "$ON_SERVER" = true ]; then
    echo "═══════════════════════════════════════════════════════"
    echo "  SERVER DEPLOYMENT CHECKLIST"
    echo "═══════════════════════════════════════════════════════"
    echo ""
    
    # Check if we're in the sovray directory
    if [ ! -f "package.json" ]; then
        echo -e "${RED}❌ Not in sovray directory${NC}"
        echo ""
        echo "Please run:"
        echo "  cd ~/sovray"
        echo "  ./QUICK_START.sh"
        exit 1
    fi
    
    echo -e "${GREEN}✓ In sovray directory${NC}"
    
    # Check for image assets
    echo ""
    echo -e "${BLUE}Checking for image assets...${NC}"
    
    IMAGES=(
        "6559e7c59a1f22e1d408c8064b2f30252176d549.png"
        "6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png"
        "c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png"
        "ff4669d30ae964c8788be401fc655feeb88f0093.png"
    )
    
    FOUND=0
    for img in "${IMAGES[@]}"; do
        if [ -f "src/assets/$img" ]; then
            echo -e "  ${GREEN}✓${NC} $img"
            FOUND=$((FOUND + 1))
        else
            echo -e "  ${RED}✗${NC} $img"
        fi
    done
    
    echo ""
    
    if [ $FOUND -eq 4 ]; then
        echo -e "${GREEN}✓ All 4 images found!${NC}"
        echo ""
        echo "Ready to deploy! Run:"
        echo -e "  ${BLUE}./server-deploy.sh${NC}"
    else
        echo -e "${YELLOW}⚠ Missing $((4 - FOUND)) image(s)${NC}"
        echo ""
        echo "To find images from old installation, run:"
        echo -e "  ${BLUE}./GET_IMAGES.sh${NC}"
        echo ""
        echo "Or upload them from your local machine:"
        echo -e "  ${BLUE}scp src/assets/*.png harriscj@35.245.234.21:~/sovray/src/assets/${NC}"
    fi
    
    echo ""
    echo "═══════════════════════════════════════════════════════"
    
else
    echo "═══════════════════════════════════════════════════════"
    echo "  LOCAL MACHINE SETUP"
    echo "═══════════════════════════════════════════════════════"
    echo ""
    echo "Follow these steps:"
    echo ""
    echo "1. ${BLUE}Create GitHub repository${NC}"
    echo "   → Go to: https://github.com/new"
    echo "   → Name: sovray"
    echo "   → Privacy: Private"
    echo ""
    echo "2. ${BLUE}Push code to GitHub${NC}"
    echo "   git init"
    echo "   git add ."
    echo "   git commit -m \"Initial commit - Sovray\""
    echo "   git branch -M main"
    echo "   git remote add origin https://github.com/USERNAME/sovray.git"
    echo "   git push -u origin main"
    echo ""
    echo "3. ${BLUE}Make sure you have the 4 image files in src/assets/${NC}"
    echo "   - 6559e7c59a1f22e1d408c8064b2f30252176d549.png"
    echo "   - 6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png"
    echo "   - c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png"
    echo "   - ff4669d30ae964c8788be401fc655feeb88f0093.png"
    echo ""
    echo "4. ${BLUE}Deploy to server${NC}"
    echo "   ssh harriscj@35.245.234.21"
    echo "   git clone https://github.com/USERNAME/sovray.git"
    echo "   cd sovray"
    echo "   ./QUICK_START.sh"
    echo ""
    echo "═══════════════════════════════════════════════════════"
fi

echo ""
echo "📚 For detailed instructions, see: GIT_DEPLOY_INSTRUCTIONS.md"
echo ""
