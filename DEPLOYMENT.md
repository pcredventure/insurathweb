# 🚀 Insurath Website Deployment Guide

## Pre-Deployment Checklist

### ✅ Code Quality
- [x] All components are mobile responsive
- [x] Forms are working properly
- [x] All pages load correctly
- [x] Images are optimized
- [x] SEO meta tags are in place

### ✅ Features Ready
- [x] Multi-step insurance forms
- [x] Contact integration (WhatsApp, Phone)
- [x] Professional design with brand colors
- [x] Animated components
- [x] Mobile-first responsive design

## Deployment Steps

### 1. Local Setup
```bash
# Install Node.js (if not already installed)
# Visit https://nodejs.org and download LTS version

# Navigate to project directory
cd /Users/rohanyadav/Downloads/cbr16_insurath

# Install dependencies
npm install

# Test build locally
npm run build
npm run start
```

### 2. Deploy to Vercel

#### Option A: Vercel CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel
```

#### Option B: Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

### 3. Post-Deployment
- [ ] Test all pages on live site
- [ ] Verify mobile responsiveness
- [ ] Test form submissions
- [ ] Check contact links
- [ ] Set up custom domain (optional)
- [ ] Enable analytics (optional)

## Project Structure
```
cbr16_insurath/
├── src/
│   ├── app/                 # Next.js app directory
│   ├── components/          # React components
│   ├── data/               # Static data
│   ├── hooks/              # Custom hooks
│   └── lib/                # Utilities
├── public/                 # Static assets
├── package.json           # Dependencies
└── tailwind.config.js     # Styling config
```

## Environment Variables
No environment variables required for basic deployment.

## Custom Domain Setup
1. In Vercel dashboard, go to Project Settings
2. Click "Domains"
3. Add your custom domain
4. Update DNS settings as instructed

## Performance Optimization
- ✅ Next.js automatic optimization
- ✅ Image optimization
- ✅ Code splitting
- ✅ Static generation where possible
- ✅ CDN distribution via Vercel

## Support
- Vercel Documentation: https://vercel.com/docs
- Next.js Documentation: https://nextjs.org/docs
