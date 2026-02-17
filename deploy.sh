#!/bin/bash

# Splitwise Deployment Script
# Usage: ./deploy.sh [platform] [environment]

set -e

PLATFORM=${1:-"vercel"}
ENVIRONMENT=${2:-"production"}

echo "🚀 Deploying Splitwise to $PLATFORM ($ENVIRONMENT)..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    print_error "package.json not found. Please run from project root."
    exit 1
fi

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    print_status "Installing dependencies..."
    npm install
fi

# Run tests
print_status "Running tests..."
npm test -- --coverage --watchAll=false

# Build the application
print_status "Building application..."
npm run build

# Check if build was successful
if [ ! -d "build" ]; then
    print_error "Build failed. build directory not found."
    exit 1
fi

print_status "Build completed successfully!"

# Deploy based on platform
case $PLATFORM in
    "vercel")
        print_status "Deploying to Vercel..."
        if command -v vercel &> /dev/null; then
            vercel --prod
        else
            print_warning "Vercel CLI not found. Installing..."
            npm install -g vercel
            vercel --prod
        fi
        ;;
    "netlify")
        print_status "Deploying to Netlify..."
        if command -v netlify &> /dev/null; then
            netlify deploy --prod --dir=build
        else
            print_warning "Netlify CLI not found. Installing..."
            npm install -g netlify-cli
            netlify deploy --prod --dir=build
        fi
        ;;
    "firebase")
        print_status "Deploying to Firebase..."
        if command -v firebase &> /dev/null; then
            firebase deploy --only hosting
        else
            print_warning "Firebase CLI not found. Installing..."
            npm install -g firebase-tools
            firebase deploy --only hosting
        fi
        ;;
    "github-pages")
        print_status "Deploying to GitHub Pages..."
        if [ ! -f "deploy/github-actions.yml" ]; then
            print_warning "GitHub Actions workflow not found. Creating..."
            mkdir -p deploy
            # Workflow file should already exist from our setup
        fi
        print_status "Push to main branch to trigger GitHub Pages deployment..."
        git add .
        git commit -m "Deploy to GitHub Pages"
        git push origin main
        ;;
    "docker")
        print_status "Building Docker image..."
        docker build -t splitwise -f deploy/docker/Dockerfile .
        
        print_status "Running Docker container locally for testing..."
        docker run -d -p 8080:80 --name splitwise-test splitwise
        
        print_status "Docker container running on http://localhost:8080"
        print_warning "Remember to push to registry for production deployment!"
        ;;
    "local")
        print_status "Starting local production server..."
        if command -v serve &> /dev/null; then
            serve -s build -l 3000
        else
            print_warning "Serve not found. Installing..."
            npm install -g serve
            serve -s build -l 3000
        fi
        ;;
    *)
        print_error "Unknown platform: $PLATFORM"
        echo "Available platforms: vercel, netlify, firebase, github-pages, docker, local"
        exit 1
        ;;
esac

print_status "Deployment completed! 🎉"
print_status "Don't forget to:"
echo "  1. Test the deployed application"
echo "  2. Set up monitoring and analytics"
echo "  3. Configure custom domain if needed"
echo "  4. Update environment variables"
