@echo off
setlocal enabledelayedexpansion
cd /d "%~dp0"

echo ========================================
echo   ISpage - Sync Latest from GitHub
echo ========================================

git rev-parse --is-inside-work-tree >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Current directory is not a Git repository.
    pause
    exit /b 1
)

for /f "delims=" %%i in ('git rev-parse HEAD') do set "OLD_HEAD=%%i"

echo [1/3] Fetching latest changes from origin...
git fetch origin
if errorlevel 1 (
    echo [ERROR] git fetch failed. Please check your network or GitHub credentials.
    pause
    exit /b 1
)

echo [2/3] Syncing local main branch with origin/main...
git pull --rebase --autostash origin main
if errorlevel 1 (
    echo [ERROR] Auto-sync encountered conflicts or failed.
    echo Run "git status" to inspect or "git rebase --abort" to cancel.
    pause
    exit /b 1
)

for /f "delims=" %%i in ('git rev-parse HEAD') do set "NEW_HEAD=%%i"

set "NEED_INSTALL=0"
if not exist "node_modules" set "NEED_INSTALL=1"
if not "%OLD_HEAD%"=="%NEW_HEAD%" (
    git diff --name-only "%OLD_HEAD%" "%NEW_HEAD%" | findstr /I /X "package.json package-lock.json" >nul
    if not errorlevel 1 set "NEED_INSTALL=1"
)

if "!NEED_INSTALL!"=="1" (
    echo [3/3] Dependencies changed, running npm install...
    call npm install
    if errorlevel 1 (
        echo [WARNING] npm install failed. Please run "npm install" manually.
        pause
        exit /b 1
    )
) else (
    echo [3/3] Dependencies are up to date.
)

echo.
echo [SUCCESS] Synced to latest commit:
git log -1 --oneline
echo.
pause
