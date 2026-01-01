# Deployment Guide

## Quick Deployment Options

### Option 1: Netlify (Recommended)

#### Via Netlify CLI
1. Install Netlify CLI globally:
   ```bash
   npm install -g netlify-cli
   ```

2. Build the project:
   ```bash
   npm run build
   ```

3. Deploy to Netlify:
   ```bash
   netlify deploy --prod
   ```

#### Via Netlify Website
1. Push your code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Click "New site from Git"
4. Connect your GitHub repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `build`
6. Click "Deploy site"

### Option 2: Vercel

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel --prod
   ```

Or use the Vercel website:
1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Create React App settings
5. Click "Deploy"

### Option 3: GitHub Pages

1. Add to `package.json`:
   ```json
   "homepage": "https://yourusername.github.io/assessment"
   ```

2. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

3. Add deployment scripts to `package.json`:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

## Pre-Deployment Checklist

- [ ] All tests passing (`npm test`)
- [ ] No linting errors
- [ ] Build succeeds locally (`npm run build`)
- [ ] Update README with actual deployment URL
- [ ] Update author information in README
- [ ] Test on multiple devices/browsers
- [ ] Check responsive design on different screen sizes
- [ ] Verify all animations are smooth
- [ ] Test all interactive elements (buttons, links)

## Post-Deployment

1. Test the live URL on multiple devices
2. Check browser console for any errors
3. Verify all animations work correctly
4. Test responsive breakpoints
5. Update README.md with the live URL
6. Share the URL in your submission email

## Troubleshooting

### Build Fails
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear cache: `npm cache clean --force`

### Blank Page After Deployment
- Check browser console for errors
- Verify `homepage` field in package.json is correct
- Check that all imports are correct (case-sensitive)

### Animations Not Working
- Ensure framer-motion is installed
- Check browser compatibility
- Verify no CSS conflicts

## Support

If you encounter any issues during deployment, refer to the platform's documentation:
- [Netlify Docs](https://docs.netlify.com/)
- [Vercel Docs](https://vercel.com/docs)
- [GitHub Pages Docs](https://docs.github.com/en/pages)

