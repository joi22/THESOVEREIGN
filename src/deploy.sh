#!/bin/bash

# Sovereign Standard - Edge Function Deployment Script
# This script deploys the make-server-4240c378 Supabase Edge Function

echo "=========================================="
echo "  Sovereign Standard Deployment Script"
echo "=========================================="
echo ""

# Check if Supabase CLI is installed
if ! command -v supabase &> /dev/null
then
    echo "❌ Supabase CLI not found!"
    echo ""
    echo "Install it with:"
    echo "  npm install -g supabase"
    echo ""
    exit 1
fi

echo "✅ Supabase CLI found"
echo ""

# Deploy the function
echo "🚀 Deploying Edge Function: make-server-4240c378"
echo ""
supabase functions deploy make-server-4240c378 --project-ref scmkektkoqjaumjrcghh

if [ $? -eq 0 ]; then
    echo ""
    echo "=========================================="
    echo "✅ DEPLOYMENT SUCCESSFUL!"
    echo "=========================================="
    echo ""
    echo "Your Edge Function is now available at:"
    echo "https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378"
    echo ""
    echo "Testing health endpoint..."
    echo ""
    
    # Test the health endpoint
    HEALTH_RESPONSE=$(curl -s https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378/health)
    
    if [[ $HEALTH_RESPONSE == *"ok"* ]]; then
        echo "✅ Health check passed: $HEALTH_RESPONSE"
    else
        echo "⚠️  Health check response: $HEALTH_RESPONSE"
    fi
    
    echo ""
    echo "Next steps:"
    echo "1. Your React app should now connect automatically"
    echo "2. Test Google OAuth at: https://sovray.com"
    echo "3. Monitor logs with: supabase functions logs make-server-4240c378"
    echo ""
else
    echo ""
    echo "=========================================="
    echo "❌ DEPLOYMENT FAILED"
    echo "=========================================="
    echo ""
    echo "Troubleshooting:"
    echo "1. Make sure you're logged in: supabase login"
    echo "2. Link your project: supabase link --project-ref scmkektkoqjaumjrcghh"
    echo "3. Check the deployment guide: DEPLOYMENT_GUIDE.md"
    echo ""
    exit 1
fi
