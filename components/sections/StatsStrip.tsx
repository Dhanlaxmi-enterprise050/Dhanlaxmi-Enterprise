'use client'

import { motion } from 'framer-motion'
import { Clock, Truck, Users, Shield } from 'lucide-react'

const stats = [
  { icon: Clock, label: 'Fast Response', value: '< 2 Hours' },
  { icon: Truck, label: 'Fleet Size', value: '15+ Units' },
  { icon: Users, label: 'Operators', value: 'Certified' },
  { icon: Shield, label: 'Trusted', value: 'Reliable' },
]

export default function StatsStrip() {
  return (
    <section className="bg-gray-50 py-12">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="flex justify-center mb-3">
                  <div className="bg-primary/10 p-4 rounded-full">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

