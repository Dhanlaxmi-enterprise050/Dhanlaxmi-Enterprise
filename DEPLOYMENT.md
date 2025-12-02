# Deployment Guide

## Pre-Deployment Checklist

- [ ] Update all environment variables
- [ ] Replace placeholder images with actual photos
- [ ] Update business contact information
- [ ] Change admin password from default
- [ ] Test booking flow end-to-end
- [ ] Verify all links work correctly
- [ ] Test on mobile devices
- [ ] Check SEO metadata

## Environment Variables for Production

Create these in your hosting platform's environment variables section:

```env
ADMIN_PASSWORD=your-secure-password-here
NEXT_PUBLIC_BUSINESS_PHONE=+91-9876543210
NEXT_PUBLIC_BUSINESS_EMAIL=info@dhanlaxmi.com
NEXT_PUBLIC_BUSINESS_WHATSAPP=+919876543210
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

## Vercel Deployment (Recommended)

### Step 1: Prepare Repository
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure:
   - Framework Preset: Next.js
   - Root Directory: `./`
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)
5. Add Environment Variables (from checklist above)
6. Click "Deploy"

### Step 3: Custom Domain

1. In Vercel dashboard, go to your project
2. Navigate to Settings → Domains
3. Add your custom domain
4. Follow DNS configuration instructions:
   - Add A record pointing to Vercel's IP
   - Or add CNAME record pointing to your Vercel URL
5. Wait for DNS propagation (can take up to 48 hours)

## Netlify Deployment

### Step 1: Build Settings
- Build command: `npm run build`
- Publish directory: `.next`
- Node version: 18.x or higher

### Step 2: Environment Variables
Add all environment variables in Netlify dashboard → Site settings → Environment variables

### Step 3: Deploy
- Connect GitHub repository
- Configure build settings
- Deploy

## Traditional Hosting (VPS/Shared Hosting)

### Option 1: Static Export (Simpler)

1. Update `next.config.js`:
```javascript
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
}
```

2. Build:
```bash
npm run build
```

3. Upload `out/` directory to your hosting

**Note**: This won't work for API routes. Use Option 2 for full functionality.

### Option 2: Node.js Server

1. Build the project:
```bash
npm run build
```

2. Start production server:
```bash
npm start
```

3. Use PM2 for process management:
```bash
npm install -g pm2
pm2 start npm --name "dhanlaxmi" -- start
pm2 save
pm2 startup
```

4. Configure reverse proxy (Nginx):
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Post-Deployment

1. **Test the website**:
   - Visit all pages
   - Test booking form
   - Test admin login
   - Check mobile responsiveness

2. **Set up monitoring**:
   - Google Analytics
   - Error tracking (Sentry, etc.)
   - Uptime monitoring

3. **SEO**:
   - Submit sitemap to Google Search Console
   - Submit to Bing Webmaster Tools
   - Verify structured data with Google Rich Results Test

4. **Security**:
   - Enable HTTPS (automatic on Vercel/Netlify)
   - Change admin password
   - Review API security

5. **Backup**:
   - Set up automated backups for booking data
   - Export bookings regularly

## Troubleshooting

### Build Fails
- Check Node.js version (need 18+)
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`

### API Routes Not Working
- Ensure you're not using static export
- Check environment variables are set
- Verify API routes are in `app/api/` directory

### Images Not Loading
- Check image domains in `next.config.js`
- Verify image URLs are correct
- Use Next.js Image component for optimization

### Admin Dashboard Not Accessible
- Verify `ADMIN_PASSWORD` environment variable is set
- Check API route authentication logic
- Test with correct password

## Performance Optimization

1. **Enable Image Optimization**: Already configured in `next.config.js`
2. **Enable Compression**: Automatic on Vercel/Netlify
3. **CDN**: Automatic on Vercel/Netlify
4. **Caching**: Configure in hosting platform

## Monitoring & Analytics

### Google Analytics Setup

1. Get GA4 tracking ID
2. Create `components/analytics/GoogleAnalytics.tsx`:
```typescript
'use client'
import Script from 'next/script'

export default function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID

  if (!gaId) return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  )
}
```

3. Add to `app/layout.tsx`:
```typescript
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics'

// In RootLayout:
<GoogleAnalytics />
```

---

**Need Help?** Contact: info@dhanlaxmi.com

