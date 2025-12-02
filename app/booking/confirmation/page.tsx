import { Metadata } from 'next'
import { Suspense } from 'react'
import BookingConfirmation from '@/components/pages/BookingConfirmation'

export const metadata: Metadata = {
  title: 'Booking Confirmation - Dhanlaxmi Enterprise',
  description: 'Your forklift rental booking has been confirmed.',
}

export default function Confirmation() {
  return (
    <Suspense fallback={
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <BookingConfirmation />
    </Suspense>
  )
}

