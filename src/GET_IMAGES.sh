#!/bin/bash

# Script to help locate the 4 required image files
# Run this on your server to find if the images exist anywhere

echo "🔍 Searching for Sovray image assets..."
echo ""

FILES=(
    "6559e7c59a1f22e1d408c8064b2f30252176d549.png"
    "6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png"
    "c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png"
    "ff4669d30ae964c8788be401fc655feeb88f0093.png"
)

FOUND=0

for file in "${FILES[@]}"; do
    echo "Searching for: $file"
    result=$(find /home -name "$file" 2>/dev/null)
    if [ -n "$result" ]; then
        echo "  ✅ Found: $result"
        FOUND=$((FOUND + 1))
    else
        echo "  ❌ Not found"
    fi
    echo ""
done

echo "Summary: Found $FOUND of 4 required images"
echo ""

if [ $FOUND -eq 4 ]; then
    echo "🎉 All images found! You can copy them to src/assets/"
    echo ""
    echo "Run this to copy them:"
    echo "  mkdir -p ~/sovray/src/assets"
    for file in "${FILES[@]}"; do
        result=$(find /home -name "$file" 2>/dev/null | head -1)
        if [ -n "$result" ]; then
            echo "  cp $result ~/sovray/src/assets/"
        fi
    done
else
    echo "⚠️  Some images are missing. You'll need to:"
    echo "  1. Download them from Figma Make, OR"
    echo "  2. Use placeholder images for now"
fi
