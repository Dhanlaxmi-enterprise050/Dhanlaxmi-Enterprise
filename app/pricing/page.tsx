import { Metadata } from 'next'
import PricingPage from '@/components/pages/PricingPage'

export const metadata: Metadata = {
  title: 'Pricing & Offers - Dhanlaxmi Enterprise',
  description: 'Transparent pricing for forklift rentals. Launch offer: 10% off first booking. Free operator for first day.',
}

export default function Pricing() {
  return <PricingPage />
}

