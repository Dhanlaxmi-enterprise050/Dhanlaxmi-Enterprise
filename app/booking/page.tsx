import { Metadata } from 'next'
import BookingPage from '@/components/pages/BookingPage'

export const metadata: Metadata = {
  title: 'Book a Forklift - Dhanlaxmi Enterpris',
  description: 'Book your forklift rental online. Fast and easy booking process with instant confirmation.',
}

export default function Booking() {
  return <BookingPage />
}

