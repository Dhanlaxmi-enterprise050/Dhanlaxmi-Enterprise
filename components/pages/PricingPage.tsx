'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { CheckCircle, Gift } from 'lucide-react'
import { pricing } from '@/lib/data'

export default function PricingPage() {
  const formatPrice = (amount: number) => `₹${amount.toLocaleString('en-IN')}`

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white py-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Pricing & Offers</h1>
            <p className="text-xl text-gray-100">
              Transparent pricing with no hidden costs. Operators included in all rentals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Launch Offer */}
      <section className="section-padding bg-accent/10">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto bg-gradient-to-br from-accent to-accent-dark rounded-2xl p-8 md:p-12 text-center text-white"
          >
            <Gift className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Launch Offer</h2>
            <p className="text-xl mb-6 text-gray-900">
              <strong>10% off</strong> your first booking + <strong>Free operator</strong> for the
              first day!
            </p>
            <p className="text-lg mb-8 text-gray-800">
              Use code: <span className="font-mono font-bold bg-white/20 px-3 py-1 rounded">LAUNCH10</span>
            </p>
            <Link href="/booking" className="btn-primary bg-white text-gray-900 hover:bg-gray-100">
              Claim Offer Now
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Rental Pricing</h2>

          {/* Diesel Forklifts */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h3 className="text-2xl font-bold mb-6 text-center">Diesel Forklifts</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { duration: '8-hour', label: '8-Hour Shift' },
                { duration: 'full-day', label: 'Full Day' },
                { duration: 'weekly', label: 'Weekly' },
                { duration: 'monthly', label: 'Monthly' },
              ].map((option) => {
                const price = pricing.forkliftType.diesel[option.duration as keyof typeof pricing.forkliftType.diesel]
                return (
                  <div key={option.duration} className="bg-gray-50 p-6 rounded-xl border-2 border-gray-200">
                    <div className="text-center mb-4">
                      <div className="text-3xl font-bold text-primary mb-2">{formatPrice(price)}</div>
                      <div className="text-gray-600 font-medium">{option.label}</div>
                    </div>
                    <ul className="space-y-2 mb-6 text-sm">
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>Operator Included</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>Safety Equipment</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>On-site Delivery</span>
                      </li>
                    </ul>
                    <Link href="/booking" className="btn-primary w-full text-center block">
                      Book Now
                    </Link>
                  </div>
                )
              })}
            </div>
          </motion.div>

          {/* Electric Forklifts */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h3 className="text-2xl font-bold mb-6 text-center">Electric Forklifts</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { duration: '8-hour', label: '8-Hour Shift' },
                { duration: 'full-day', label: 'Full Day' },
                { duration: 'weekly', label: 'Weekly' },
                { duration: 'monthly', label: 'Monthly' },
              ].map((option) => {
                const price = pricing.forkliftType.electric[option.duration as keyof typeof pricing.forkliftType.electric]
                return (
                  <div key={option.duration} className="bg-gray-50 p-6 rounded-xl border-2 border-gray-200">
                    <div className="text-center mb-4">
                      <div className="text-3xl font-bold text-green-600 mb-2">{formatPrice(price)}</div>
                      <div className="text-gray-600 font-medium">{option.label}</div>
                    </div>
                    <ul className="space-y-2 mb-6 text-sm">
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>Operator Included</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>Safety Equipment</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                        <span>On-site Delivery</span>
                      </li>
                    </ul>
                    <Link href="/booking" className="btn-primary w-full text-center block">
                      Book Now
                    </Link>
                  </div>
                )
              })}
            </div>
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-xl p-8 max-w-3xl mx-auto"
          >
            <h3 className="text-2xl font-bold mb-4 text-center">What's Included</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Certified Operator',
                'Safety Equipment (PPE)',
                'On-site Delivery & Pickup',
                'Basic Maintenance Support',
                'Insurance Coverage',
                '24/7 Emergency Support',
              ].map((item) => (
                <div key={item} className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Note */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center text-gray-600"
          >
            <p className="mb-4">
              <strong>Note:</strong> Prices may vary based on specific requirements, location, and
              duration. Contact us for custom quotes for long-term rentals or special projects.
            </p>
            <Link href="/contact" className="btn-outline">
              Request Custom Quote
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

