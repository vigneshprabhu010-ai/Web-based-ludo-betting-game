# Push to GitHub - Step by Step

## Issue: Git Not Found

Git is not installed or not accessible from PowerShell.

## Solution 1: Install Git

1. Download Git from: https://git-scm.com/download/win
2. Install it
3. Restart PowerShell
4. Run the commands below

## Solution 2: Use Git Bash (If Git is already installed)

1. Open Git Bash (search for it in Start menu)
2. Navigate to your project:
   ```bash
   cd "/c/Users/L E N O V O/Desktop/New folder (2)/Web-based-ludo-betting-game-main"
   ```
3. Run these commands:
   ```bash
   # Check status
   git status
   
   # Add files
   git add backend/test-paytm-config.js
   git add backend/test-payment-flow.js
   git add backend/PAYTM_INTEGRATION_FIX.md
   git add PAYTM_FIX_README.md
   git add PAYTM_COMPLETE_SOLUTION.md
   git add QUICK_REFERENCE.txt
   git add GIT_PUSH_INSTRUCTIONS.md
   git add HOW_TO_PUSH.md
   git add push-to-github.ps1
   git add push-to-github.bat
   git add .gitignore
   
   # Verify .env is NOT staged
   git status
   
   # Commit
   git commit -m "Fix PayTM integration - removed quotes from merchant key and added test scripts"
   
   # Push
   git push origin main
   ```

## Solution 3: Use GitHub Desktop

1. Download GitHub Desktop: https://desktop.github.com/
2. Open your repository in GitHub Desktop
3. It will show all changed files
4. Uncheck `backend/.env` if it appears
5. Write commit message: "Fix PayTM integration"
6. Click "Commit to main"
7. Click "Push origin"

## Solution 4: Use VS Code

If you have VS Code:
1. Open your project folder in VS Code
2. Click Source Control icon (left sidebar)
3. Stage the new files (+ icon)
4. Uncheck `.env` if it appears
5. Write commit message
6. Click ✓ Commit
7. Click "..." → Push

## Quick Check: Is Git Installed?

Open Command Prompt (not PowerShell) and type:
```
git --version
```

If you see a version number, Git is installed but not in PowerShell PATH.

---

**Recommended**: Use Git Bash or GitHub Desktop for easiest experience!
