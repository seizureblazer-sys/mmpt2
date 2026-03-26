#!/bin/bash

# Military Patrol Tracking System - Deployment Script
# This script helps deploy the application to various platforms

set -e

echo "================================================"
echo "  Military Patrol Tracking System - Deployment Script"
echo "================================================"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored messages
print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

# Check prerequisites
check_prerequisites() {
    print_info "Checking prerequisites..."
    
    # Check if git is installed
    if ! command -v git &> /dev/null; then
        print_error "Git is not installed. Installing..."
        npm install -g git
    else
        print_success "Git is installed"
    fi
    
    # Check if bun is installed
    if ! command -v bun &> /dev/null; then
        print_error "Bun is not installed. Please install Bun first."
        exit 1
    else
        print_success "Bun is installed"
    fi
    
    # Check if project exists
    if [ ! -d "/home/z/my-project" ]; then
        print_error "Project directory not found at /home/z/my-project"
        exit 1
    else
        print_success "Project directory found"
    fi
    
    echo ""
}

# Initialize Git repository
init_git() {
    print_info "Initializing Git repository..."
    
    cd /home/z/my-project
    
    # Check if already initialized
    if [ -d ".git" ]; then
        print_warning "Git repository already initialized"
        return
    fi
    
    # Initialize
    git init
    git add .
    git commit -m "Initial commit - Military Patrol Tracking System v1.0"
    print_success "Git repository initialized"
    echo ""
}

# Deploy to Vercel
deploy_vercel() {
    print_info "Deploying to Vercel..."
    
    cd /home/z/my-project
    
    # Check if Vercel CLI is installed
    if ! command -v vercel &> /dev/null; then
        print_info "Installing Vercel CLI..."
        npm install -g vercel
    fi
    
    # Login to Vercel (if not already logged in)
    if ! vercel whoami &> /dev/null; then
        print_warning "Please login to Vercel when prompted"
    fi
    
    # Deploy
    vercel --prod --yes
    
    print_success "Deployment to Vercel started!"
    print_info "Your app will be available at the URL shown above"
    echo ""
}

# Deploy to Netlify
deploy_netlify() {
    print_info "Deploying to Netlify..."
    
    cd /home/z/my-project
    
    # Check if Netlify CLI is installed
    if ! command -v netlify &> /dev/null; then
        print_info "Installing Netlify CLI..."
        npm install -g netlify-cli
    fi
    
    # Login to Netlify (if not already logged in)
    if ! netlify status &> /dev/null; then
        print_warning "Please login to Netlify when prompted"
    fi
    
    # Initialize if needed
    if [ ! -f "netlify.toml" ]; then
        print_info "Initializing Netlify..."
        netlify init
    fi
    
    # Deploy
    netlify deploy --prod
    
    print_success "Deployment to Netlify started!"
    print_info "Your app will be available at the URL shown above"
    echo ""
}

# Deploy to GitHub only (for manual deployment to other platforms)
deploy_github() {
    print_info "Deploying to GitHub..."
    
    cd /home/z/my-project
    
    # Check if git remote exists
    if git remote get-url origin &> /dev/null; then
        print_info "Git remote already configured"
        git push -u origin main
    else
        print_error "No Git remote configured"
        print_info "To set up Git remote:"
        echo "  1. Create a repository on GitHub"
        echo "  2. Run: git remote add origin <your-repository-url>"
        echo "  3. Run: git push -u origin main"
        echo ""
        return 1
    fi
    
    print_success "Code pushed to GitHub successfully!"
    print_info "Now deploy from platform dashboard using these instructions:"
    echo "  1. Go to your platform (Vercel/Netlify/Render/Railway)"
    echo "  2. Click 'New Project' or 'Import from GitHub'"
    echo "  3. Select your repository"
    echo "  4. Configure build settings:"
    echo "     - Build Command: bun run build"
    echo "     - Start Command: bun start"
    echo "     - Environment: DATABASE_URL=file:./db/custom.db"
    echo "  5. Deploy!"
    echo ""
}

# Show menu
show_menu() {
    echo "Select deployment platform:"
    echo ""
    echo "  1) Vercel (Recommended - Free, Fast, Best for Next.js)"
    echo "  2) Netlify (Free, Good for full-stack, WebSocket support)"
    echo " 3) GitHub Push Only (For manual deployment to other platforms)"
    echo "  4) Show Deployment Guides"
    echo "  5) Exit"
    echo ""
}

# Main menu loop
main() {
    check_prerequisites
    
    while true; do
        show_menu
        read -p "Enter your choice [1-5]: " choice
        
        case $choice in
            1)
                deploy_vercel
                ;;
            2)
                deploy_netlify
                ;;
            3)
                deploy_github
                ;;
            4)
                echo ""
                print_info "Opening deployment guides..."
                if command -v xdg-open &> /dev/null; then
                    xdg-open FREE-PUBLISHING-GUIDE.md 2>/dev/null || \
                    open FREE-PUBLISHING-GUIDE.md 2>/dev/null || \
                    start FREE-PUBLISHING-GUIDE.md
                else
                    print_info "Please open FREE-PUBLISHING-GUIDE.md manually"
                fi
                echo ""
                ;;
            5)
                print_info "Exiting deployment script..."
                echo ""
                exit 0
                ;;
            *)
                print_error "Invalid choice. Please enter 1-5."
                ;;
        esac
        
        if [ "$choice" != "4" ] && [ "$choice" != "5" ]; then
            read -p "Press Enter to continue..."
        fi
    done
}

# Run main function
main
