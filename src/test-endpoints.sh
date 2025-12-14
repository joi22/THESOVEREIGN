#!/bin/bash

# Sovereign Standard - Endpoint Testing Script
# Run this after deploying to verify all endpoints work

BASE_URL="https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378"

echo "=========================================="
echo "  Testing Sovereign Standard Endpoints"
echo "=========================================="
echo ""

# Color codes for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

test_endpoint() {
    local name=$1
    local url=$2
    local expected=$3
    
    echo -n "Testing $name... "
    
    response=$(curl -s -w "\n%{http_code}" "$url")
    http_code=$(echo "$response" | tail -n1)
    body=$(echo "$response" | head -n-1)
    
    if [ "$http_code" = "200" ]; then
        if [[ $body == *"$expected"* ]]; then
            echo -e "${GREEN}✅ PASS${NC}"
            echo "   Response: $body"
        else
            echo -e "${YELLOW}⚠️  WARNING${NC}"
            echo "   Expected substring: $expected"
            echo "   Got: $body"
        fi
    else
        echo -e "${RED}❌ FAIL${NC}"
        echo "   HTTP Status: $http_code"
        echo "   Response: $body"
    fi
    echo ""
}

echo "🔍 Public Endpoints"
echo "-------------------"

# Test health endpoint
test_endpoint "Health Check" \
    "$BASE_URL/health" \
    "ok"

# Test Google OAuth config
test_endpoint "Google OAuth Config" \
    "$BASE_URL/auth/google/config" \
    "clientId"

# Test manifesto endpoint
test_endpoint "Manifesto Signatures" \
    "$BASE_URL/manifesto" \
    "signatures"

# Test intel feed
test_endpoint "Intel Feed" \
    "$BASE_URL/intel" \
    "feed"

# Test briefings
test_endpoint "Briefings" \
    "$BASE_URL/briefings" \
    "briefings"

# Test archives
test_endpoint "Archives" \
    "$BASE_URL/archives" \
    "files"

echo "=========================================="
echo "  Test Summary"
echo "=========================================="
echo ""
echo "If all tests show ✅ PASS, your Edge Function is working correctly!"
echo ""
echo "Next steps:"
echo "1. Open https://sovray.com in your browser"
echo "2. Test the login functionality"
echo "3. Try signing the manifesto"
echo "4. Check that Google OAuth uses sovray.com domain"
echo ""
echo "Monitor logs with:"
echo "  supabase functions logs make-server-4240c378 --follow"
echo ""
