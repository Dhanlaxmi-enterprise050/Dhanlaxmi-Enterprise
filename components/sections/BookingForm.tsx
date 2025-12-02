'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import BookingFormModal from '@/components/forms/BookingFormModal'

export default function BookingForm() {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()

  const handleSuccess = (bookingId: string) => {
    setIsOpen(false)
    router.push(`/booking/confirmation?id=${bookingId}`)
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-8 md:p-12 text-white text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8 text-gray-100">
              Book your forklift rental now and get a quick response within 2 hours
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => setIsOpen(true)}
                className="bg-accent text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:bg-accent-dark hover:shadow-xl hover:-translate-y-0.5"
              >
                Book Online Now
              </button>
              <a
                href={`tel:${process.env.NEXT_PUBLIC_BUSINESS_PHONE || '+91-9876543210'}`}
                className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:bg-white/30"
              >
                Call for Instant Quote
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <BookingFormModal isOpen={isOpen} onClose={() => setIsOpen(false)} onSuccess={handleSuccess} />
    </section>
  )
}

