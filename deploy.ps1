# ================================================================
#  IPG Revamp — Deploy to GitHub Pages
#  Run in your own PowerShell terminal (not through Claude).
# ================================================================

$env:PATH += ";C:\Program Files\Git\cmd;C:\Program Files\GitHub CLI"
$repoName   = "ipg-revamp"
$projectDir = "c:\Users\VedantRai\IPG Revamp"

Write-Host ""
Write-Host "===  IPG Revamp — Publish to GitHub Pages  ===" -ForegroundColor Yellow
Write-Host ""

# ── Step 1: Check / complete GitHub auth ────────────────────────
Write-Host "[1/4] Checking GitHub authentication..." -ForegroundColor Cyan

$authStatus = gh auth status 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "     Not logged in. Opening browser for GitHub login..." -ForegroundColor Yellow
    gh auth login --hostname github.com --git-protocol https --web
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Authentication failed. Please run 'gh auth login' manually and retry."
        exit 1
    }
}

# Get username via JSON (no jq dependency)
$userJson = gh api user | ConvertFrom-Json
$username = $userJson.login

if (-not $username) {
    Write-Error "Could not retrieve GitHub username. Run 'gh auth login' and retry."
    exit 1
}
Write-Host "     Logged in as: $username" -ForegroundColor Green

# ── Step 2: Create public GitHub repository ──────────────────────
Write-Host ""
Write-Host "[2/4] Creating GitHub repository '$repoName'..." -ForegroundColor Cyan

$existing = gh api "repos/$username/$repoName" 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "     Repository already exists — skipping creation." -ForegroundColor Yellow
} else {
    gh repo create $repoName --public --description "IPG Industrial Pump Group — website redesign"
    if ($LASTEXITCODE -ne 0) { Write-Error "Failed to create repo."; exit 1 }
    Write-Host "     Created: https://github.com/$username/$repoName" -ForegroundColor Green
}

# ── Step 3: Push code to GitHub ──────────────────────────────────
Write-Host ""
Write-Host "[3/4] Pushing code to GitHub..." -ForegroundColor Cyan

Set-Location $projectDir
git remote remove origin 2>$null
git remote add origin "https://github.com/$username/$repoName.git"
git branch -M main
git push -u origin main

if ($LASTEXITCODE -ne 0) { Write-Error "Push failed."; exit 1 }
Write-Host "     Push complete." -ForegroundColor Green

# ── Step 4: Enable GitHub Pages ──────────────────────────────────
Write-Host ""
Write-Host "[4/4] Enabling GitHub Pages..." -ForegroundColor Cyan

gh api "repos/$username/$repoName/pages" `
    -X POST `
    -f "source[branch]=main" `
    -f "source[path]=/" 2>$null

$liveUrl = "https://$username.github.io/$repoName"

Write-Host ""
Write-Host "===============================================" -ForegroundColor Yellow
Write-Host "  DONE!  Your site will be live at:"          -ForegroundColor Green
Write-Host ""
Write-Host "  $liveUrl"                                    -ForegroundColor Cyan
Write-Host ""
Write-Host "  GitHub Pages takes ~1-2 min to publish."    -ForegroundColor Gray
Write-Host "===============================================" -ForegroundColor Yellow
Write-Host ""

Start-Sleep -Seconds 90
Start-Process $liveUrl
