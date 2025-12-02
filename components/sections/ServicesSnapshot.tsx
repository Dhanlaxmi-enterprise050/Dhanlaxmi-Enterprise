'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Fuel, Zap, UserCheck, Calendar } from 'lucide-react'

const services = [
  {
    icon: Fuel,
    title: 'Diesel Forklifts',
    description: 'Powerful and reliable for outdoor construction and heavy-duty operations',
    href: '/services#diesel',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Zap,
    title: 'Electric Forklifts',
    description: 'Eco-friendly and quiet, perfect for indoor warehouses and clean environments',
    href: '/services#electric',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    icon: UserCheck,
    title: 'Operators Included',
    description: 'Certified, trained operators with safety gear included in every rental',
    href: '/services#operators',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    icon: Calendar,
    title: 'Flexible Rentals',
    description: '8-hour shifts, full day, weekly, or monthly options to fit your needs',
    href: '/services#long-term',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
]

export default function ServicesSnapshot() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Complete forklift rental solutions tailored to your business needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card-hover"
              >
                <Link href={service.href}>
                  <div className={`${service.bgColor} p-6 rounded-xl h-full`}>
                    <div className={`${service.color} mb-4`}>
                      <Icon className="w-10 h-10" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-gray-600">{service.description}</p>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link href="/services" className="btn-outline">
            View All Services
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

