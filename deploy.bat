@echo off
REM Splitwise Deployment Script for Windows
REM Usage: deploy.bat [platform] [environment]

set PLATFORM=%1
set ENVIRONMENT=%2

if "%PLATFORM%"=="" set PLATFORM=vercel
if "%ENVIRONMENT%"=="" set ENVIRONMENT=production

echo 🚀 Deploying Splitwise to %PLATFORM% (%ENVIRONMENT%)...

REM Check if we're in right directory
if not exist "package.json" (
    echo [ERROR] package.json not found. Please run from project root.
    exit /b 1
)

REM Install dependencies if needed
if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    npm install
)

REM Run tests
echo [INFO] Running tests...
npm test -- --coverage --watchAll=false

REM Build application
echo [INFO] Building application...
npm run build

REM Check if build was successful
if not exist "build" (
    echo [ERROR] Build failed. build directory not found.
    exit /b 1
)

echo [INFO] Build completed successfully!

REM Deploy based on platform
if "%PLATFORM%"=="vercel" (
    echo [INFO] Deploying to Vercel...
    vercel --prod
    if errorlevel 1 (
        echo [WARN] Vercel CLI not found. Installing...
        npm install -g vercel
        vercel --prod
    )
) else if "%PLATFORM%"=="netlify" (
    echo [INFO] Deploying to Netlify...
    netlify deploy --prod --dir=build
    if errorlevel 1 (
        echo [WARN] Netlify CLI not found. Installing...
        npm install -g netlify-cli
        netlify deploy --prod --dir=build
    )
) else if "%PLATFORM%"=="firebase" (
    echo [INFO] Deploying to Firebase...
    firebase deploy --only hosting
    if errorlevel 1 (
        echo [WARN] Firebase CLI not found. Installing...
        npm install -g firebase-tools
        firebase deploy --only hosting
    )
) else if "%PLATFORM%"=="local" (
    echo [INFO] Starting local production server...
    serve -s build -l 3000
    if errorlevel 1 (
        echo [WARN] Serve not found. Installing...
        npm install -g serve
        serve -s build -l 3000
    )
) else if "%PLATFORM%"=="docker" (
    echo [INFO] Building Docker image...
    docker build -t splitwise -f deploy/docker/Dockerfile .
    
    echo [INFO] Running Docker container locally for testing...
    docker run -d -p 8080:80 --name splitwise-test splitwise
    
    echo [INFO] Docker container running on http://localhost:8080
    echo [WARN] Remember to push to registry for production deployment!
) else (
    echo [ERROR] Unknown platform: %PLATFORM%
    echo Available platforms: vercel, netlify, firebase, docker, local
    exit /b 1
)

echo [INFO] Deployment completed! 🎉
echo [INFO] Don't forget to:
echo   1. Test deployed application
echo   2. Set up monitoring and analytics
echo   3. Configure custom domain if needed
echo   4. Update environment variables

pause
