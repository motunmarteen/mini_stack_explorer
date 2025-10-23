# Deployment Guide

This guide covers how to deploy your Stacks Blockchain Explorer to various platforms.

## 🚀 Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit - Stacks Blockchain Explorer"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Deploy with zero configuration

3. **Environment Variables** (if needed)
   - No environment variables required for basic functionality
   - Hiro API is public and doesn't require authentication

## 🌐 Other Platforms

### Netlify
1. Connect your GitHub repository
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Deploy!

### Railway
1. Connect your GitHub repository
2. Railway will auto-detect Next.js
3. Deploy with one click

### AWS Amplify
1. Connect your repository
2. Build settings:
   - Build command: `npm run build`
   - Output directory: `.next`
3. Deploy

## 🔧 Build Commands

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Start production server
npm start

# Development server
npm run dev
```

## 📝 Notes

- The app works entirely client-side for wallet connections
- No server-side environment variables needed
- Hiro API is public and free to use
- All wallet data is stored locally in the browser

## 🎯 Live Demo

Once deployed, your app will be available at your platform's provided URL. Share it with the LearnWeb3 community!

---

**Built for LearnWeb3 Stacks Developer Degree - October 2025**
