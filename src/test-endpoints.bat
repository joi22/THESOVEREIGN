@echo off
REM Sovereign Standard - Endpoint Testing Script (Windows)
REM Run this after deploying to verify all endpoints work

set BASE_URL=https://scmkektkoqjaumjrcghh.supabase.co/functions/v1/make-server-4240c378

echo ==========================================
echo   Testing Sovereign Standard Endpoints
echo ==========================================
echo.

echo 🔍 Public Endpoints
echo -------------------
echo.

echo Testing Health Check...
curl -s %BASE_URL%/health
echo.
echo.

echo Testing Google OAuth Config...
curl -s %BASE_URL%/auth/google/config
echo.
echo.

echo Testing Manifesto Signatures...
curl -s %BASE_URL%/manifesto
echo.
echo.

echo Testing Intel Feed...
curl -s %BASE_URL%/intel
echo.
echo.

echo Testing Briefings...
curl -s %BASE_URL%/briefings
echo.
echo.

echo Testing Archives...
curl -s %BASE_URL%/archives
echo.
echo.

echo ==========================================
echo   Test Summary
echo ==========================================
echo.
echo If all endpoints returned JSON data, your Edge Function is working!
echo.
echo Next steps:
echo 1. Open https://sovray.com in your browser
echo 2. Test the login functionality
echo 3. Try signing the manifesto
echo 4. Check that Google OAuth uses sovray.com domain
echo.
echo Monitor logs with:
echo   supabase functions logs make-server-4240c378 --follow
echo.

pause
