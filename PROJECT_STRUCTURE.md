# Project Structure

```
dhanlaxmi-enterprise/
│
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   └── bookings/
│   │       ├── route.ts         # GET/POST bookings
│   │       └── [id]/
│   │           └── route.ts    # GET/PATCH specific booking
│   │
│   ├── admin/
│   │   └── page.tsx             # Admin dashboard
│   │
│   ├── about/
│   │   └── page.tsx             # About page
│   │
│   ├── booking/
│   │   ├── page.tsx             # Booking form page
│   │   └── confirmation/
│   │       └── page.tsx         # Booking confirmation
│   │
│   ├── contact/
│   │   └── page.tsx             # Contact page
│   │
│   ├── fleet/
│   │   └── page.tsx             # Fleet page
│   │
│   ├── pricing/
│   │   └── page.tsx             # Pricing page
│   │
│   ├── services/
│   │   └── page.tsx             # Services page
│   │
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout (SEO, structured data)
│   └── page.tsx                 # Homepage
│
├── components/
│   ├── forms/
│   │   ├── BookingFormFields.tsx    # Booking form fields
│   │   └── BookingFormModal.tsx     # Booking modal
│   │
│   ├── layout/
│   │   ├── Header.tsx               # Navigation header
│   │   └── Footer.tsx               # Footer
│   │
│   ├── pages/
│   │   ├── AboutPage.tsx            # About page component
│   │   ├── AdminPage.tsx            # Admin dashboard component
│   │   ├── BookingConfirmation.tsx  # Confirmation page component
│   │   ├── BookingPage.tsx          # Booking page component
│   │   ├── ContactPage.tsx          # Contact page component
│   │   ├── FleetPage.tsx            # Fleet page component
│   │   ├── PricingPage.tsx          # Pricing page component
│   │   └── ServicesPage.tsx         # Services page component
│   │
│   ├── sections/                    # Homepage sections
│   │   ├── BookingForm.tsx          # Booking CTA section
│   │   ├── Hero.tsx                 # Hero section
│   │   ├── HowItWorks.tsx           # How it works section
│   │   ├── ServicesSnapshot.tsx     # Services overview
│   │   ├── StatsStrip.tsx           # Stats bar
│   │   ├── Testimonials.tsx         # Testimonials section
│   │   └── TrustStrip.tsx           # Trust indicators
│   │
│   └── ui/
│       └── FloatingCTA.tsx          # Floating call-to-action
│
├── lib/
│   ├── data.ts                  # Static data (pricing, fleet, testimonials)
│   ├── storage.ts               # Booking storage (file-based)
│   └── types.ts                 # TypeScript type definitions
│
├── data/                        # Runtime data (created automatically)
│   ├── .gitkeep
│   └── bookings.json            # Booking data (created at runtime)
│
├── public/                      # Static assets
│   └── (add images here)
│
├── .gitignore                   # Git ignore rules
├── CONTRIBUTING.md              # Contribution guidelines
├── DEPLOYMENT.md                # Deployment guide
├── MARKETING_COPY.md            # Marketing copy and templates
├── next.config.js               # Next.js configuration
├── package.json                 # Dependencies
├── postcss.config.js            # PostCSS configuration
├── PROJECT_STRUCTURE.md         # This file
├── README.md                    # Main documentation
├── tailwind.config.ts           # Tailwind CSS configuration
└── tsconfig.json                # TypeScript configuration
```

## Key Files to Edit

### Content Updates
- **Pricing**: `lib/data.ts` → `pricing` object
- **Fleet**: `lib/data.ts` → `fleet` array
- **Testimonials**: `lib/data.ts` → `testimonials` array
- **Business Info**: Environment variables (`.env.local`)

### Styling
- **Colors**: `tailwind.config.ts` → `theme.extend.colors`
- **Global Styles**: `app/globals.css`
- **Component Styles**: Individual component files

### Functionality
- **Booking Logic**: `app/api/bookings/route.ts`
- **Storage**: `lib/storage.ts`
- **Types**: `lib/types.ts`

### Pages
- **Homepage Sections**: `components/sections/`
- **Page Components**: `components/pages/`
- **Page Routes**: `app/[page]/page.tsx`

## Data Flow

1. **User submits booking** → `components/forms/BookingFormModal.tsx`
2. **Form calls API** → `app/api/bookings/route.ts`
3. **API saves booking** → `lib/storage.ts` → `data/bookings.json`
4. **Admin views bookings** → `app/admin/page.tsx` → API → Storage
5. **Admin updates status** → API → Storage → Updated JSON

## Environment Variables

All environment variables should be prefixed with `NEXT_PUBLIC_` if they need to be accessible in client components.

- `ADMIN_PASSWORD` - Server-side only
- `NEXT_PUBLIC_BUSINESS_PHONE` - Client accessible
- `NEXT_PUBLIC_BUSINESS_EMAIL` - Client accessible
- `NEXT_PUBLIC_BUSINESS_WHATSAPP` - Client accessible
- `NEXT_PUBLIC_SITE_URL` - Client accessible (for SEO)

