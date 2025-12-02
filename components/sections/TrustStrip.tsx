'use client'

import { motion } from 'framer-motion'
import { Shield, CheckCircle, Headphones, Clock } from 'lucide-react'

const trustPoints = [
  {
    icon: Shield,
    title: 'Safety First',
    description: 'All equipment undergoes regular safety checks and maintenance',
  },
  {
    icon: CheckCircle,
    title: 'Fully Insured',
    description: 'Comprehensive insurance coverage for peace of mind',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Round-the-clock customer support for emergencies',
  },
  {
    icon: Clock,
    title: 'Fast Response',
    description: 'Quick turnaround time — equipment delivered within hours',
  },
]

export default function TrustStrip() {
  return (
    <section className="section-padding bg-gray-900 text-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose Us?
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Reliability, safety, and speed — that's our promise
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustPoints.map((point, index) => {
            const Icon = point.icon
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="flex justify-center mb-4">
                  <div className="bg-accent/20 p-4 rounded-full">
                    <Icon className="w-8 h-8 text-accent" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">{point.title}</h3>
                <p className="text-gray-300">{point.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

