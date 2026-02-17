# Deployment Guide

This directory contains deployment configurations for various platforms.

## 🚀 Quick Deployment Options

### 1. **Vercel** (Recommended for React apps)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### 2. **Netlify** (Easy drag-and-drop)
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=build
```

### 3. **GitHub Pages** (Free hosting)
```bash
# Add to package.json:
"homepage": "https://[username].github.io/[repo-name]"

# Deploy using GitHub Actions (see github-actions.yml)
```

### 4. **Firebase Hosting** (Google's hosting)
```bash
# Install Firebase CLI
npm i -g firebase-tools

# Deploy
firebase deploy --only hosting
```

### 5. **Docker** (For containerized deployment)
```bash
# Build image
docker build -t splitwise -f deploy/docker/Dockerfile .

# Run container
docker run -p 80:80 splitwise
```

## 📋 Deployment Checklist

### Pre-deployment:
- [ ] Run `npm test` to ensure all tests pass
- [ ] Run `npm run build` to create production build
- [ ] Test the build locally with `serve -s build`
- [ ] Update environment variables if needed
- [ ] Check bundle size with `npm run build -- --analyze`

### Post-deployment:
- [ ] Verify the app loads correctly
- [ ] Test all major features (login, expenses, groups)
- [ ] Check responsive design on mobile
- [ ] Monitor console for errors
- [ ] Set up monitoring/analytics

## 🔧 Platform-Specific Instructions

### Vercel Deployment:
1. Push code to GitHub
2. Connect Vercel account to GitHub
3. Import repository
4. Vercel will auto-detect React app and deploy

### Netlify Deployment:
1. Push code to GitHub
2. Connect Netlify account to GitHub
3. Set build command: `npm run build`
4. Set publish directory: `build`
5. Deploy automatically on push

### GitHub Pages:
1. Enable GitHub Pages in repository settings
2. Set source to `gh-pages` branch
3. GitHub Actions will build and deploy automatically

### Firebase Hosting:
1. Create Firebase project
2. Install Firebase CLI: `firebase login`
3. Initialize: `firebase init hosting`
4. Deploy: `firebase deploy`

### Docker Deployment:
1. Build image: `docker build -t splitwise .`
2. Run locally: `docker run -p 80:80 splitwise`
3. Push to registry: `docker push username/splitwise`
4. Deploy to cloud provider (AWS, GCP, Azure)

## 🌍 Environment Variables

Create `.env.production` file:
```env
REACT_APP_API_URL=https://api.yourapp.com
REACT_APP_ENVIRONMENT=production
REACT_APP_VERSION=1.0.0
```

## 📊 Performance Optimization

### Bundle Analysis:
```bash
# Analyze bundle size
npm run build -- --analyze

# Or use webpack-bundle-analyzer
npm install --save-dev webpack-bundle-analyzer
npx webpack-bundle-analyzer build/static/js/*.js
```

### Lighthouse Testing:
```bash
# Install Lighthouse CLI
npm install -g lighthouse

# Test performance
lighthouse http://your-app-url.com --output html --output-path ./lighthouse-report
```

## 🔒 Security Considerations

### HTTPS:
- All platforms provide free SSL certificates
- Redirect HTTP to HTTPS

### Headers:
- Security headers are included in nginx.conf
- CSP headers prevent XSS attacks

### Environment Variables:
- Never commit sensitive data to repository
- Use platform-specific environment variable management

## 📈 Monitoring

### Recommended Tools:
- **Vercel Analytics**: Built-in performance monitoring
- **Netlify Analytics**: Visitor analytics and performance
- **Google Analytics**: User behavior tracking
- **Sentry**: Error tracking and performance
- **LogRocket**: Session replay for debugging

### Custom Monitoring:
```javascript
// Add to App.tsx for production monitoring
if (process.env.NODE_ENV === 'production') {
  // Initialize monitoring
  Sentry.init({ dsn: process.env.REACT_APP_SENTRY_DSN });
  
  // Track performance
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      // Send metrics to your analytics
    }
  });
  observer.observe({ entryTypes: ['measure', 'navigation'] });
}
```

## 🚨 Troubleshooting

### Common Issues:

**Blank page after deployment:**
- Check console for 404 errors
- Verify routing configuration
- Ensure build directory is correct

**Assets not loading:**
- Check public folder structure
- Verify asset paths in index.html
- Clear browser cache

**API calls failing:**
- Update environment variables
- Check CORS configuration
- Verify API endpoints

**Slow performance:**
- Analyze bundle size
- Enable gzip compression
- Optimize images and assets

### Debug Commands:
```bash
# Check build output
ls -la build/

# Test build locally
serve -s build -p 3000

# Check network requests
curl -I https://your-app-url.com

# Analyze bundle
npx webpack-bundle-analyzer build/static/js/*.js
```

## 📞 Support

For deployment issues:
1. Check platform-specific documentation
2. Review build logs
3. Test with minimal reproduction
4. Check community forums
5. Contact platform support if needed

## 🎯 Next Steps

After successful deployment:
1. Set up custom domain
2. Configure SSL certificate
3. Set up monitoring and analytics
4. Create backup and recovery plan
5. Plan for scaling and performance optimization
