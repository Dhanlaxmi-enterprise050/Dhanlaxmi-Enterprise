import { Metadata } from 'next'
import ServicesPage from '@/components/pages/ServicesPage'

export const metadata: Metadata = {
  title: 'Forklift Rental Services - Dhanlaxmi Enterprise',
  description: 'Choose from 8-hour shifts, full day, weekly, or monthly forklift rentals. Diesel and Electric options with certified operators included.',
}

export default function Services() {
  return <ServicesPage />
}

