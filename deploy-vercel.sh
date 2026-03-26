#!/bin/bash

# Quick Deployment Script for Vercel
# Military Patrol Tracking System

set -e

echo "=========================================="
echo "  Military Patrol Tracking System"
echo "  Quick Deployment Script"
echo "=========================================="
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if Git is initialized
if [ ! -d ".git" ]; then
    echo -e "${YELLOW}Git not initialized. Initializing...${NC}"
    git init
    git add .
    git commit -m "Initial commit - Military Patrol Tracking System"
    echo -e "${GREEN}✓ Git initialized${NC}"
else
    echo -e "${GREEN}✓ Git already initialized${NC}"
fi

# Check for uncommitted changes
if [ -n "$(git status --porcelain)" ]; then
    echo -e "${YELLOW}Uncommitted changes detected. Committing...${NC}"
    git add .
    git commit -m "Update - $(date +'%Y-%m-%d %H:%M:%S')"
    echo -e "${GREEN}✓ Changes committed${NC}"
else
    echo -e "${GREEN}✓ No uncommitted changes${NC}"
fi

# Check if remote exists
if ! git remote get-url origin &>/dev/null; then
    echo -e "${YELLOW}No Git remote configured.${NC}"
    echo ""
    echo "To deploy, you need to:"
    echo "1. Create a repository on GitHub (https://github.com/new)"
    echo "2. Copy the repository URL"
    echo "3. Run: git remote add origin <your-repo-url>"
    echo "4. Run: git push -u origin main"
    echo ""
    echo "Then run this script again."
    exit 1
else
    echo -e "${GREEN}✓ Git remote configured${NC}"
fi

# Check if Vercel CLI is installed
if ! command -v vercel &>/dev/null; then
    echo -e "${YELLOW}Vercel CLI not installed. Installing...${NC}"
    npm install -g vercel
    echo -e "${GREEN}✓ Vercel CLI installed${NC}"
else
    echo -e "${GREEN}✓ Vercel CLI already installed${NC}"
fi

# Check if logged in to Vercel
if ! vercel whoami &>/dev/null; then
    echo -e "${YELLOW}Not logged in to Vercel. Login required...${NC}"
    vercel login
    echo -e "${GREEN}✓ Logged in to Vercel${NC}"
else
    USERNAME=$(vercel whoami)
    echo -e "${GREEN}✓ Logged in to Vercel as ${USERNAME}${NC}"
fi

# Check current branch
CURRENT_BRANCH=$(git branch --show-current)
echo -e "${BLUE}Current branch: ${CURRENT_BRANCH}${NC}"

# Push to GitHub
echo ""
echo -e "${YELLOW}Pushing code to GitHub...${NC}"
git push -u origin ${CURRENT_BRANCH}
echo -e "${GREEN}✓ Code pushed to GitHub${NC}"

# Deploy to Vercel
echo ""
echo -e "${YELLOW}Deploying to Vercel...${NC}"
vercel --prod

echo ""
echo "=========================================="
echo -e "${GREEN}✅ Deployment Complete!${NC}"
echo "=========================================="
echo ""
echo "Your app is now live!"
echo ""
echo "App URL will be shown above."
echo ""
echo "Next steps:"
echo "1. Visit your app URL"
echo "2. Test all features"
echo "3. Set environment variables in Vercel dashboard:"
echo "   DATABASE_URL=file:./db/custom.db"
echo "4. Note: WebSocket service needs separate deployment"
echo ""
echo "For full documentation, see:"
echo "  - OPERATING-MANUAL.md (operations)"
echo "  - FREE-PUBLISHING-GUIDE.md (publishing details)"
echo "  - QUICK-DEPLOYMENT-GUIDE.md (deployment steps)"
echo ""
