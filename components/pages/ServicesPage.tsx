'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Fuel, Zap, UserCheck, Calendar, CheckCircle } from 'lucide-react'
import { pricing } from '@/lib/data'

export default function ServicesPage() {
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-gray-100">
              Flexible rental options to meet your business needs. All rentals include certified
              operators and safety equipment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Rental Options */}
      <section className="section-padding bg-white" id="rental-options">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Rental Options</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { duration: '8-hour', label: '8-Hour Shift', icon: Calendar },
              { duration: 'full-day', label: 'Full Day', icon: Calendar },
              { duration: 'weekly', label: 'Weekly', icon: Calendar },
              { duration: 'monthly', label: 'Monthly', icon: Calendar },
            ].map((option, index) => {
              const Icon = option.icon
              const price = pricing.shift[option.duration as keyof typeof pricing.shift]
              return (
                <motion.div
                  key={option.duration}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-gray-50 p-6 rounded-xl card-hover"
                >
                  <Icon className="w-10 h-10 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-2">{option.label}</h3>
                  <div className="text-3xl font-bold text-primary mb-4">
                    {formatPrice(price)}
                  </div>
                  <p className="text-gray-600 mb-4 text-sm">Starting from</p>
                  <Link href="/booking" className="btn-primary w-full text-center block">
                    Book Now
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Forklift Types */}
      <section className="section-padding bg-gray-50" id="diesel">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Fuel className="w-16 h-16 text-primary mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Diesel Forklifts</h2>
              <p className="text-lg text-gray-700 mb-6">
                Powerful and reliable diesel forklifts perfect for outdoor construction sites,
                heavy-duty operations, and rough terrain. Ideal for:
              </p>
              <ul className="space-y-2 mb-6">
                {['Construction sites', 'Outdoor warehouses', 'Heavy lifting', 'Rough terrain'].map(
                  (item) => (
                    <li key={item} className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-accent" />
                      <span>{item}</span>
                    </li>
                  )
                )}
              </ul>
              <div className="text-2xl font-bold text-primary mb-4">
                Starting from {formatPrice(pricing.forkliftType.diesel['8-hour'])} per shift
              </div>
              <Link href="/booking" className="btn-primary">
                Request Quote
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-64 lg:h-96 rounded-xl overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop"
                alt="Diesel Forklift"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white" id="electric">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:order-2"
            >
              <Zap className="w-16 h-16 text-green-600 mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Electric Forklifts</h2>
              <p className="text-lg text-gray-700 mb-6">
                Eco-friendly and quiet electric forklifts perfect for indoor operations, food
                industry, and clean environments. Benefits include:
              </p>
              <ul className="space-y-2 mb-6">
                {['Zero emissions', 'Quiet operation', 'Lower operating costs', 'Indoor safe'].map(
                  (item) => (
                    <li key={item} className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span>{item}</span>
                    </li>
                  )
                )}
              </ul>
              <div className="text-2xl font-bold text-green-600 mb-4">
                Starting from {formatPrice(pricing.forkliftType.electric['8-hour'])} per shift
              </div>
              <Link href="/booking" className="btn-primary">
                Request Quote
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:order-1 relative h-64 lg:h-96 rounded-xl overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop"
                alt="Electric Forklift"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Operators */}
      <section className="section-padding bg-gray-50" id="operators">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <UserCheck className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Certified Operators Included</h2>
            <p className="text-lg text-gray-700 mb-8">
              Every rental includes a certified, trained operator with full safety gear. Our
              operators are:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {['Safety Certified', 'Fully Trained', 'PPE Equipped'].map((item) => (
                <div key={item} className="bg-white p-6 rounded-xl">
                  <CheckCircle className="w-8 h-8 text-accent mx-auto mb-3" />
                  <div className="font-semibold">{item}</div>
                </div>
              ))}
            </div>
            <Link href="/booking" className="btn-primary">
              Book with Operator
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Long-term Rentals */}
      <section className="section-padding bg-white" id="long-term">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <Calendar className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Long-term Rentals</h2>
            <p className="text-lg text-gray-700 mb-8">
              Need a forklift for weeks or months? We offer competitive rates for extended rentals
              with flexible terms.
            </p>
            <div className="bg-gray-50 rounded-xl p-8 mb-8">
              <div className="grid grid-cols-2 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">
                    {formatPrice(pricing.shift.weekly)}
                  </div>
                  <div className="text-gray-600">Per Week</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">
                    {formatPrice(pricing.shift.monthly)}
                  </div>
                  <div className="text-gray-600">Per Month</div>
                </div>
              </div>
            </div>
            <Link href="/contact" className="btn-primary">
              Contact for Custom Quote
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

