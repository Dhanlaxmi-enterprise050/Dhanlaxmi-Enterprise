import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingCTA from '@/components/ui/FloatingCTA'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Dhanlaxmi Enterprise - Reliable Forklift Rentals | Diesel & Electric',
  description: 'Professional forklift rental services with operators included. Diesel & Electric forklifts available for 8-hour shifts, full day, weekly, and monthly rentals. Fast response, safety-certified.',
  keywords: 'forklift rental, diesel forklift, electric forklift, forklift operator, warehouse equipment, construction equipment, India',
  authors: [{ name: 'Dhanlaxmi Enterpris' }],
  openGraph: {
    title: 'Dhanlaxmi Enterprise - Reliable Forklift Rentals',
    description: 'Professional forklift rental services with operators included. Fast response, safety-certified.',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dhanlaxmi Enterprise - Reliable Forklift Rentals',
    description: 'Professional forklift rental services with operators included.',
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Dhanlaxmi Enterprise',
              description: 'Professional forklift rental services with operators included',
              url: process.env.NEXT_PUBLIC_SITE_URL || 'https://dhanlaxmi.com',
              telephone: process.env.BUSINESS_PHONE || '+91-9876543210',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Your City',
                addressRegion: 'Your State',
                addressCountry: 'IN',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: '28.6139',
                longitude: '77.2090',
              },
              openingHoursSpecification: {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                opens: '08:00',
                closes: '20:00',
              },
              priceRange: '₹₹',
              servesCuisine: false,
            }),
          }}
        />
      </head>
      <body>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  )
}

