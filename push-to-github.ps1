# Git Push Script - PayTM Integration Fixes
# Run this script to push all changes to GitHub

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "  PayTM Integration - Push to GitHub" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

# Step 1: Check Git status
Write-Host "1. Checking Git status..." -ForegroundColor Yellow
git status

# Step 2: Check if .env is protected
Write-Host "`n2. Verifying .env is in .gitignore..." -ForegroundColor Yellow
$gitignoreContent = Get-Content .gitignore -Raw
if ($gitignoreContent -match "\.env") {
    Write-Host "   ✅ .env is protected in .gitignore" -ForegroundColor Green
} else {
    Write-Host "   ❌ WARNING: .env not in .gitignore!" -ForegroundColor Red
    Write-Host "   Adding .env to .gitignore..." -ForegroundColor Yellow
    Add-Content .gitignore "`nbackend/.env`n.env"
}

# Step 3: Add files
Write-Host "`n3. Adding new files and documentation..." -ForegroundColor Yellow
git add backend/test-paytm-config.js
git add backend/test-payment-flow.js
git add backend/PAYTM_INTEGRATION_FIX.md
git add PAYTM_FIX_README.md
git add PAYTM_COMPLETE_SOLUTION.md
git add QUICK_REFERENCE.txt
git add GIT_PUSH_INSTRUCTIONS.md
git add push-to-github.ps1
git add .gitignore

Write-Host "   ✅ Files staged for commit" -ForegroundColor Green

# Step 4: Show what will be committed
Write-Host "`n4. Files to be committed:" -ForegroundColor Yellow
git status --short

# Step 5: Check for .env in staged files
Write-Host "`n5. Security check - verifying .env is NOT staged..." -ForegroundColor Yellow
$stagedFiles = git diff --cached --name-only
if ($stagedFiles -match "\.env$") {
    Write-Host "   ❌ ERROR: .env file is staged! Unstaging it..." -ForegroundColor Red
    git reset backend/.env
    git reset .env
    Write-Host "   ✅ .env has been unstaged" -ForegroundColor Green
} else {
    Write-Host "   ✅ No .env files in commit - Safe to proceed" -ForegroundColor Green
}

# Step 6: Commit
Write-Host "`n6. Committing changes..." -ForegroundColor Yellow
$commitMessage = @"
Fix PayTM integration and add comprehensive testing tools

- Fixed: Removed quotes from PAYTM_MERCHANT_KEY configuration
- Added: Automated configuration test script (test-paytm-config.js)
- Added: Payment flow test script (test-payment-flow.js)
- Added: Complete documentation and troubleshooting guides
- Added: Git push instructions and automation script
- Security: Verified .env files are properly ignored

All PayTM integration issues resolved. Ready for testing.
"@

git commit -m $commitMessage

if ($LASTEXITCODE -eq 0) {
    Write-Host "   ✅ Changes committed successfully" -ForegroundColor Green
} else {
    Write-Host "   ⚠️  Commit failed or nothing to commit" -ForegroundColor Yellow
}

# Step 7: Ask before pushing
Write-Host "`n7. Ready to push to GitHub" -ForegroundColor Yellow
$response = Read-Host "   Do you want to push now? (y/n)"

if ($response -eq 'y' -or $response -eq 'Y') {
    Write-Host "`n   Pushing to GitHub..." -ForegroundColor Yellow
    
    # Detect current branch
    $currentBranch = git branch --show-current
    Write-Host "   Current branch: $currentBranch" -ForegroundColor Cyan
    
    # Push
    git push origin $currentBranch
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "`n   ✅ Successfully pushed to GitHub!" -ForegroundColor Green
        Write-Host "`n   View your changes at:" -ForegroundColor Cyan
        Write-Host "   https://github.com/AdilameerAdi/Web-based-ludo-betting-game`n" -ForegroundColor Blue
    } else {
        Write-Host "`n   ❌ Push failed. Check your GitHub credentials." -ForegroundColor Red
        Write-Host "   You may need to authenticate or pull first.`n" -ForegroundColor Yellow
    }
} else {
    Write-Host "`n   Skipped push. You can push manually later with:" -ForegroundColor Yellow
    Write-Host "   git push origin $currentBranch`n" -ForegroundColor Cyan
}

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "           Process Complete" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan
