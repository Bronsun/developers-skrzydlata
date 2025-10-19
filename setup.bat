@echo off
REM Developer Price Transparency App Setup Script for Windows
REM This script helps set up the development environment

echo 🏗️  Developer Price Transparency App Setup
echo ==========================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ from https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js found:
node --version

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm
    pause
    exit /b 1
)

echo ✅ npm found:
npm --version

REM Install dependencies
echo 📦 Installing dependencies...
echo.
echo ⚠️  If you see a PowerShell execution policy error, try one of these solutions:
echo    1. Run this command in PowerShell as Administrator:
echo       Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
echo    2. Or use this one-time bypass:
echo       powershell -ExecutionPolicy Bypass -Command "npm install"
echo    3. Or use cmd directly: npm install
echo.

REM Try npm install with execution policy bypass
powershell -ExecutionPolicy Bypass -Command "npm install"
if %errorlevel% neq 0 (
    echo ❌ npm install failed with PowerShell. Trying with cmd...
    cmd /c "npm install"
    if %errorlevel% neq 0 (
        echo ❌ npm install failed. Please run manually: npm install
        echo    Or fix PowerShell execution policy first.
        pause
        goto :continue
    )
)

:continue
REM Check if .env.local exists
if not exist .env.local (
    echo 📝 Creating .env.local from template...
    copy .env.example .env.local
    echo ⚠️  Please edit .env.local and add your Supabase credentials:
    echo    - NEXT_PUBLIC_SUPABASE_URL
    echo    - NEXT_PUBLIC_SUPABASE_ANON_KEY
) else (
    echo ✅ .env.local already exists
)

echo.
echo 🎉 Setup complete!
echo.
echo Next steps:
echo 1. Create a Supabase project at https://supabase.com
echo 2. Run the SQL in database/setup.sql in your Supabase SQL Editor
echo 3. Update .env.local with your Supabase credentials
echo 4. Run 'npm run dev' to start the development server
echo.
echo 📚 For more information, see README.md
pause
