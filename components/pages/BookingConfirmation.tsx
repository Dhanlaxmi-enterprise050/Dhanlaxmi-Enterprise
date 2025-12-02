'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { CheckCircle, Phone, MessageCircle, Calendar, Truck } from 'lucide-react'
import Link from 'next/link'
import { Booking } from '@/lib/types'

const phoneNumber = process.env.NEXT_PUBLIC_BUSINESS_PHONE || '+91-9876543210'
const whatsappNumber = process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP || '+919876543210'

function BookingConfirmationContent() {
  const searchParams = useSearchParams()
  const bookingId = searchParams.get('id')
  const [booking, setBooking] = useState<Booking | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (bookingId) {
      fetch(`/api/bookings/${bookingId}`)
        .then((res) => res.json())
        .then((data) => {
          setBooking(data.booking)
          setLoading(false)
        })
        .catch(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [bookingId])

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading booking details...</p>
        </div>
      </div>
    )
  }

  if (!booking) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Booking Not Found</h1>
          <Link href="/booking" className="btn-primary">
            Create New Booking
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center"
            >
              <div className="mb-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Booking Confirmed!</h1>
                <p className="text-gray-600">Your booking request has been received successfully.</p>
              </div>

              <div className="bg-gray-50 rounded-xl p-6 mb-6 text-left">
                <div className="flex items-center justify-between mb-4 pb-4 border-b">
                  <div>
                    <div className="text-sm text-gray-600">Booking ID</div>
                    <div className="text-xl font-bold text-primary">{booking.bookingId}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Status</div>
                    <div className="text-lg font-semibold text-blue-600 capitalize">{booking.status}</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Calendar className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm text-gray-600">Rental Date</div>
                      <div className="font-semibold">{new Date(booking.date).toLocaleDateString('en-IN', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Truck className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm text-gray-600">Forklift Type</div>
                      <div className="font-semibold capitalize">{booking.forkliftType}</div>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm text-gray-600 mb-1">Duration</div>
                    <div className="font-semibold capitalize">{booking.shift}</div>
                  </div>

                  {booking.operatorRequired && (
                    <div className="flex items-center space-x-2 text-green-600">
                      <CheckCircle className="w-5 h-5" />
                      <span className="font-semibold">Operator Included</span>
                    </div>
                  )}

                  <div>
                    <div className="text-sm text-gray-600 mb-1">Customer</div>
                    <div className="font-semibold">{booking.customerName}</div>
                    {booking.company && <div className="text-gray-600">{booking.company}</div>}
                    <div className="text-gray-600">{booking.phone}</div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-blue-800">
                  <strong>Next Steps:</strong> We'll review your booking and contact you within 2
                  hours to confirm availability and finalize details. Please keep your phone handy!
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={`tel:${phoneNumber}`}
                  className="btn-primary flex items-center justify-center space-x-2"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call Now</span>
                </a>
                <a
                  href={`https://wa.me/${whatsappNumber}?text=Hi, I just booked a forklift (Booking ID: ${booking.bookingId}). Please confirm.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="mt-6 pt-6 border-t">
                <Link href="/" className="text-primary hover:underline">
                  Return to Home
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default function BookingConfirmation() {
  return (
    <Suspense fallback={
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <BookingConfirmationContent />
    </Suspense>
  )
}

