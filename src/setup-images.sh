#!/bin/bash

# Setup Images for The Sovereign Standard
# This script downloads placeholder images if the real Figma assets are missing

set -e

echo "🖼️  Setting up image assets for The Sovereign Standard..."
echo ""

# Create assets directory if it doesn't exist
mkdir -p src/assets

# Check if images already exist
MISSING_COUNT=0

if [ ! -f "src/assets/6559e7c59a1f22e1d408c8064b2f30252176d549.png" ]; then
    echo "⚠️  Missing: Logo image"
    ((MISSING_COUNT++))
fi

if [ ! -f "src/assets/6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png" ]; then
    echo "⚠️  Missing: Hero banner image"
    ((MISSING_COUNT++))
fi

if [ ! -f "src/assets/c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png" ]; then
    echo "⚠️  Missing: Chess/strategy image"
    ((MISSING_COUNT++))
fi

if [ ! -f "src/assets/ff4669d30ae964c8788be401fc655feeb88f0093.png" ]; then
    echo "⚠️  Missing: Champion image"
    ((MISSING_COUNT++))
fi

if [ $MISSING_COUNT -eq 0 ]; then
    echo "✅ All images already exist! Skipping download."
    exit 0
fi

echo ""
echo "Found $MISSING_COUNT missing image(s)."
echo ""
echo "Would you like to:"
echo "  1) Download placeholder images from Unsplash (temporary)"
echo "  2) Skip - I'll add my own images manually"
echo ""
read -p "Enter choice (1 or 2): " choice

if [ "$choice" != "1" ]; then
    echo ""
    echo "ℹ️  Skipping automatic download."
    echo ""
    echo "📝 To add images manually:"
    echo "   1. Place your 4 PNG files in src/assets/"
    echo "   2. Use these exact filenames:"
    echo "      - 6559e7c59a1f22e1d408c8064b2f30252176d549.png"
    echo "      - 6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png"
    echo "      - c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png"
    echo "      - ff4669d30ae964c8788be401fc655feeb88f0093.png"
    echo ""
    echo "   3. Then run: npm run build"
    echo ""
    exit 0
fi

echo ""
echo "📥 Downloading placeholder images from Unsplash..."
echo ""

cd src/assets

# Logo (sovereign seal/crown)
if [ ! -f "6559e7c59a1f22e1d408c8064b2f30252176d549.png" ]; then
    echo "   → Logo image..."
    curl -sL "${logoImage:-https://images.unsplash.com/photo-1739460677746-7aec1b70a3f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb3ZlcmVpZ24lMjBzZWFsJTIwZ29sZCUyMGVtYmxlbXxlbnwxfHx8fDE3NjU0ODU4ODJ8MA&ixlib=rb-4.1.0&q=80&w=512}" \
        -o 6559e7c59a1f22e1d408c8064b2f30252176d549.png
fi

# Hero banner (dark banner)
if [ ! -f "6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png" ]; then
    echo "   → Hero banner..."
    curl -sL "https://images.unsplash.com/photo-1636654302178-da23e21243dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXJyaW9yJTIwY2hhbXBpb24lMjBnb2xkJTIwYXJtb3J8ZW58MXx8fHwxNzY1NDg1ODgyfDA&ixlib=rb-4.1.0&q=80&w=1920" \
        -o 6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png
fi

# Chess/strategy image
if [ ! -f "c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png" ]; then
    echo "   → Chess/strategy image..."
    curl -sL "https://images.unsplash.com/photo-1764105720608-2dc0dfbaeeb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwY2hlc3MlMjBzdHJhdGVneSUyMGtpbmd8ZW58MXx8fHwxNzY1NDg1ODgyfDA&ixlib=rb-4.1.0&q=80&w=1920" \
        -o c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png
fi

# Champion image
if [ ! -f "ff4669d30ae964c8788be401fc655feeb88f0093.png" ]; then
    echo "   → Champion image..."
    curl -sL "https://images.unsplash.com/photo-1742189415527-9149c0c546c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwY3Jvd24lMjBzb3ZlcmVpZ24lMjBsdXh1cnl8ZW58MXx8fHwxNzY1NDg1ODgxfDA&ixlib=rb-4.1.0&q=80&w=1080" \
        -o ff4669d30ae964c8788be401fc655feeb88f0093.png
fi

cd ../..

echo ""
echo "✅ Placeholder images downloaded successfully!"
echo ""
echo "⚠️  IMPORTANT: These are temporary placeholders from Unsplash."
echo "   Replace them with your actual Figma-exported images for production."
echo ""
echo "📝 Next steps:"
echo "   1. npm install"
echo "   2. npm run build"
echo "   3. Test locally: npm run dev"
echo ""
