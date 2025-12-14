@echo off
REM Setup Images for The Sovereign Standard (Windows)
REM This script downloads placeholder images if the real Figma assets are missing

echo.
echo ==================================================
echo   Setting up image assets for The Sovereign Standard
echo ==================================================
echo.

REM Create assets directory if it doesn't exist
if not exist "src\assets" mkdir src\assets

REM Check if images already exist
set MISSING_COUNT=0

if not exist "src\assets\6559e7c59a1f22e1d408c8064b2f30252176d549.png" (
    echo [WARNING] Missing: Logo image
    set /a MISSING_COUNT+=1
)

if not exist "src\assets\6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png" (
    echo [WARNING] Missing: Hero banner image
    set /a MISSING_COUNT+=1
)

if not exist "src\assets\c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png" (
    echo [WARNING] Missing: Chess/strategy image
    set /a MISSING_COUNT+=1
)

if not exist "src\assets\ff4669d30ae964c8788be401fc655feeb88f0093.png" (
    echo [WARNING] Missing: Champion image
    set /a MISSING_COUNT+=1
)

if %MISSING_COUNT%==0 (
    echo.
    echo [SUCCESS] All images already exist! Skipping download.
    echo.
    pause
    exit /b 0
)

echo.
echo Found %MISSING_COUNT% missing image^(s^).
echo.
echo Would you like to:
echo   1^) Download placeholder images from Unsplash ^(temporary^)
echo   2^) Skip - I'll add my own images manually
echo.
set /p choice="Enter choice (1 or 2): "

if not "%choice%"=="1" (
    echo.
    echo [INFO] Skipping automatic download.
    echo.
    echo To add images manually:
    echo   1. Place your 4 PNG files in src\assets\
    echo   2. Use these exact filenames:
    echo      - 6559e7c59a1f22e1d408c8064b2f30252176d549.png
    echo      - 6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png
    echo      - c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png
    echo      - ff4669d30ae964c8788be401fc655feeb88f0093.png
    echo.
    echo   3. Then run: npm run build
    echo.
    pause
    exit /b 0
)

echo.
echo Downloading placeholder images from Unsplash...
echo.

REM Check if curl is available
where curl >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] curl is not installed. Please download images manually.
    echo.
    echo Visit these URLs in your browser and save as:
    echo.
    echo 1. Logo: https://images.unsplash.com/photo-1739460677746-7aec1b70a3f6?w=512
    echo    Save as: src\assets\6559e7c59a1f22e1d408c8064b2f30252176d549.png
    echo.
    echo 2. Banner: https://images.unsplash.com/photo-1636654302178-da23e21243dd?w=1920
    echo    Save as: src\assets\6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png
    echo.
    echo 3. Chess: https://images.unsplash.com/photo-1764105720608-2dc0dfbaeeb3?w=1920
    echo    Save as: src\assets\c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png
    echo.
    echo 4. Champion: https://images.unsplash.com/photo-1742189415527-9149c0c546c8?w=1080
    echo    Save as: src\assets\ff4669d30ae964c8788be401fc655feeb88f0093.png
    echo.
    pause
    exit /b 1
)

cd src\assets

REM Logo
if not exist "6559e7c59a1f22e1d408c8064b2f30252176d549.png" (
    echo    [*] Logo image...
    curl -sL "https://images.unsplash.com/photo-1739460677746-7aec1b70a3f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=512" -o 6559e7c59a1f22e1d408c8064b2f30252176d549.png
)

REM Hero banner
if not exist "6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png" (
    echo    [*] Hero banner...
    curl -sL "https://images.unsplash.com/photo-1636654302178-da23e21243dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920" -o 6bed8ac74077ce7f3dfe4c1582e41eaf5dab7c3a.png
)

REM Chess image
if not exist "c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png" (
    echo    [*] Chess/strategy image...
    curl -sL "https://images.unsplash.com/photo-1764105720608-2dc0dfbaeeb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920" -o c075fd2b4f6b33919b2a5c55cc2af4c367c461b3.png
)

REM Champion image
if not exist "ff4669d30ae964c8788be401fc655feeb88f0093.png" (
    echo    [*] Champion image...
    curl -sL "https://images.unsplash.com/photo-1742189415527-9149c0c546c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080" -o ff4669d30ae964c8788be401fc655feeb88f0093.png
)

cd ..\..

echo.
echo [SUCCESS] Placeholder images downloaded successfully!
echo.
echo [WARNING] IMPORTANT: These are temporary placeholders from Unsplash.
echo    Replace them with your actual Figma-exported images for production.
echo.
echo Next steps:
echo    1. npm install
echo    2. npm run build
echo    3. Test locally: npm run dev
echo.
pause
