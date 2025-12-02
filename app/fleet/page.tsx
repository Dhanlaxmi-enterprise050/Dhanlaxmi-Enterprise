import { Metadata } from 'next'
import FleetPage from '@/components/pages/FleetPage'

export const metadata: Metadata = {
  title: 'Our Forklift Fleet - Dhanlaxmi Enterprise',
  description: 'Browse our diesel and electric forklift fleet. Check specifications, lifting capacity, and availability.',
}

export default function Fleet() {
  return <FleetPage />
}

