# Quick Start Guide

## 🚀 Get Running in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Create Environment File
Create `.env.local`:
```env
ADMIN_PASSWORD=admin123
NEXT_PUBLIC_BUSINESS_PHONE=+91-9876543210
NEXT_PUBLIC_BUSINESS_EMAIL=info@dhanlaxmi.com
NEXT_PUBLIC_BUSINESS_WHATSAPP=+919876543210
```

### 3. Start Development Server
```bash
npm run dev
```

### 4. Open Browser
Visit: http://localhost:3000

## ✅ Test These Features

1. **Homepage**: Scroll through all sections
2. **Booking Form**: Click "Book Now" → Fill form → Submit
3. **Admin Dashboard**: Go to `/admin` → Login with `admin123`
4. **Mobile View**: Resize browser or use mobile device

## 📝 First Customizations

### Update Contact Info
Edit `.env.local` with your actual phone/email

### Update Prices
Edit `lib/data.ts` → `pricing` object

### Replace Images
- Update image URLs in `lib/data.ts` (fleet)
- Replace hero images in `components/sections/Hero.tsx`

### Update Business Address
- `components/layout/Footer.tsx`
- `components/pages/ContactPage.tsx`
- `app/layout.tsx` (structured data)

## 🎯 Next Steps

1. **Replace Placeholder Images**: Add real forklift photos
2. **Update Content**: Customize text on all pages
3. **Set Up Email**: Configure SMTP (see README.md)
4. **Deploy**: Follow DEPLOYMENT.md guide
5. **Marketing**: Use MARKETING_COPY.md templates

## 📚 Documentation

- **Full Guide**: See `README.md`
- **Deployment**: See `DEPLOYMENT.md`
- **Marketing**: See `MARKETING_COPY.md`
- **Structure**: See `PROJECT_STRUCTURE.md`

## 🆘 Common Issues

**Port 3000 in use?**
```bash
npx kill-port 3000
```

**Build errors?**
```bash
rm -rf .next node_modules
npm install
npm run dev
```

**Admin not working?**
- Check `.env.local` has `ADMIN_PASSWORD`
- Restart dev server after adding env vars

---

**Ready to go!** 🎉

