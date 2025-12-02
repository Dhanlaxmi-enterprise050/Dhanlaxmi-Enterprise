# Dhanlaxmi Enterpris - Forklift Rental Website

A production-ready, conversion-focused website for a forklift rental business built with Next.js, TypeScript, TailwindCSS, and Framer Motion.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Git

### Installation

1. **Clone or download the project**

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:
   ```env
   # Admin Password (change in production!)
   ADMIN_PASSWORD=admin123

   # Business Contact Info
   NEXT_PUBLIC_BUSINESS_PHONE=+91-9876543210
   NEXT_PUBLIC_BUSINESS_EMAIL=info@dhanlaxmi.com
   NEXT_PUBLIC_BUSINESS_WHATSAPP=+919876543210

   # Optional: Site URL (for production)
   NEXT_PUBLIC_SITE_URL=https://yourdomain.com
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── admin/             # Admin dashboard
│   ├── booking/           # Booking pages
│   └── [pages]/           # Other pages
├── components/
│   ├── forms/             # Form components
│   ├── layout/            # Header, Footer
│   ├── pages/             # Page components
│   ├── sections/          # Homepage sections
│   └── ui/                # Reusable UI components
├── lib/
│   ├── data.ts            # Static data (pricing, fleet, testimonials)
│   ├── storage.ts         # Booking storage (file-based, mock)
│   └── types.ts           # TypeScript types
├── data/                  # JSON data files (created at runtime)
└── public/                # Static assets
```

## 🎨 Customization Guide

### Update Prices

Edit `lib/data.ts`:
```typescript
export const pricing: Pricing = {
  shift: {
    '8-hour': 1499,    // Change these values
    'full-day': 2499,
    // ...
  },
  // ...
}
```

### Update Fleet Information

Edit `lib/data.ts` - `fleet` array:
```typescript
export const fleet: FleetItem[] = [
  {
    id: '1',
    name: 'Diesel Forklift 2.5 Ton',
    // Update specifications, images, etc.
  },
  // ...
]
```

### Replace Images

1. **Forklift Images**: Replace URLs in `lib/data.ts` (fleet array) with your actual images
2. **Hero/Background Images**: Update image URLs in component files
3. **Team Photos**: Replace placeholder in `components/pages/AboutPage.tsx`

**Recommended**: Upload images to a CDN or use Next.js Image Optimization with images in `/public/images/`

### Update Business Information

1. **Contact Details**: Update environment variables (`.env.local`)
2. **Business Hours**: Edit `components/layout/Footer.tsx` and `components/pages/ContactPage.tsx`
3. **Address**: Update in Footer, Contact page, and structured data (`app/layout.tsx`)

### Update Content/Text

- **Homepage**: Edit components in `components/sections/`
- **Service Descriptions**: `components/pages/ServicesPage.tsx`
- **About Page**: `components/pages/AboutPage.tsx`
- **Testimonials**: `lib/data.ts` - `testimonials` array

## 🔧 Configuration

### Email Integration

Currently, emails are logged to console. To integrate real email:

1. **Option 1: SMTP (NodeMailer)**
   ```bash
   npm install nodemailer
   ```
   Update `app/api/bookings/route.ts`:
   ```typescript
   import nodemailer from 'nodemailer'
   
   const transporter = nodemailer.createTransport({
     host: process.env.SMTP_HOST,
     port: parseInt(process.env.SMTP_PORT || '587'),
     auth: {
       user: process.env.SMTP_USER,
       pass: process.env.SMTP_PASS,
     },
   })
   ```

2. **Option 2: SendGrid/Resend**
   ```bash
   npm install @sendgrid/mail
   # or
   npm install resend
   ```

### Database Integration

Replace file-based storage with a real database:

1. **MongoDB Example**:
   ```bash
   npm install mongodb
   ```
   Create `lib/db.ts` and update `lib/storage.ts` to use MongoDB

2. **PostgreSQL Example**:
   ```bash
   npm install pg
   ```
   Or use Prisma: `npm install prisma @prisma/client`

3. **Update `lib/storage.ts`** to use your database instead of file system

### Authentication Upgrade

Current admin uses simple password. To upgrade:

1. **NextAuth.js**:
   ```bash
   npm install next-auth
   ```
   Follow NextAuth.js documentation

2. **Clerk/Auth0**: Use a managed auth service

### Analytics

Add Google Analytics:

1. Add to `.env.local`:
   ```env
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```

2. Create `components/analytics/GoogleAnalytics.tsx`:
   ```typescript
   // Add Google Analytics script
   ```

3. Include in `app/layout.tsx`

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables in Vercel dashboard
   - Deploy!

3. **Custom Domain**
   - In Vercel dashboard, go to Settings → Domains
   - Add your custom domain
   - Update DNS records as instructed

### Deploy to Other Platforms

- **Netlify**: Similar process, use Netlify CLI or GitHub integration
- **AWS/Google Cloud**: Use Docker or serverless functions
- **Traditional Hosting**: Build with `npm run build` and serve with `npm start`

## 📊 Admin Dashboard

Access at `/admin` (default password: `admin123`)

**Features**:
- View all bookings
- Update booking status (pending → confirmed → completed)
- Cancel bookings

**Change Admin Password**:
Update `ADMIN_PASSWORD` in `.env.local`

## 🧪 Testing

Basic API route test:
```bash
# Test booking creation
curl -X POST http://localhost:3000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "Test User",
    "phone": "+91-9876543210",
    "pickupAddress": "Test Address",
    "jobSiteAddress": "Test Site",
    "date": "2024-12-31",
    "shift": "8-hour",
    "forkliftType": "diesel",
    "operatorRequired": true
  }'
```

## 📝 Notes

- **Data Persistence**: Bookings are stored in `data/bookings.json` (created automatically)
- **Images**: Currently using placeholder URLs. Replace with actual images.
- **Email**: Currently console.log. Integrate SMTP for production.
- **Admin Auth**: Simple password-based. Upgrade for production.
- **Mobile Responsive**: Fully responsive from 360px to 2560px+

## 🐛 Troubleshooting

**Port already in use**:
```bash
# Kill process on port 3000
npx kill-port 3000
```

**Module not found errors**:
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
```

**Build errors**:
- Check TypeScript errors: `npm run build`
- Ensure all environment variables are set

## 📄 License

This project is proprietary. All rights reserved.

## 🤝 Support

For issues or questions, contact: info@dhanlaxmi.com

---

**Built with ❤️ for Dhanlaxmi Enterpris**

