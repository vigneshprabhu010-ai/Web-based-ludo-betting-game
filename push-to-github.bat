@echo off
echo.
echo ========================================
echo   PayTM Integration - Push to GitHub
echo ========================================
echo.

echo 1. Checking Git status...
git status
echo.

echo 2. Adding files to commit...
git add backend/test-paytm-config.js
git add backend/test-payment-flow.js
git add backend/PAYTM_INTEGRATION_FIX.md
git add PAYTM_FIX_README.md
git add PAYTM_COMPLETE_SOLUTION.md
git add QUICK_REFERENCE.txt
git add GIT_PUSH_INSTRUCTIONS.md
git add push-to-github.ps1
git add push-to-github.bat
git add .gitignore
echo    Done!
echo.

echo 3. Files to be committed:
git status --short
echo.

echo 4. Security check - verifying .env is NOT staged...
git diff --cached --name-only | findstr /C:".env" >nul
if %errorlevel% equ 0 (
    echo    WARNING: .env detected! Unstaging...
    git reset backend/.env
    git reset .env
    echo    Done - .env removed from commit
) else (
    echo    OK - No .env files in commit
)
echo.

echo 5. Committing changes...
git commit -m "Fix PayTM integration and add comprehensive testing tools - Removed quotes from merchant key - Added automated test scripts - Added complete documentation Security: .env files protected"
echo.

echo 6. Ready to push to GitHub
echo    Current files committed. Ready to push.
echo.

set /p CONFIRM="Do you want to push to GitHub now? (Y/N): "
if /i "%CONFIRM%"=="Y" (
    echo.
    echo Pushing to GitHub...
    for /f "tokens=*" %%i in ('git branch --show-current') do set BRANCH=%%i
    echo Current branch: %BRANCH%
    git push origin %BRANCH%
    echo.
    if %errorlevel% equ 0 (
        echo ========================================
        echo    SUCCESS! Pushed to GitHub
        echo ========================================
        echo.
        echo View your changes at:
        echo https://github.com/AdilameerAdi/Web-based-ludo-betting-game
        echo.
    ) else (
        echo ========================================
        echo    Push failed!
        echo ========================================
        echo.
        echo Check your GitHub credentials or try:
        echo git push origin %BRANCH%
        echo.
    )
) else (
    echo.
    echo Push cancelled. You can push manually later with:
    for /f "tokens=*" %%i in ('git branch --show-current') do set BRANCH=%%i
    echo git push origin %BRANCH%
    echo.
)

echo ========================================
echo         Process Complete
echo ========================================
echo.
pause
