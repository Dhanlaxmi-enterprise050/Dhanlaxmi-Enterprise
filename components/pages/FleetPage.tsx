'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Fuel, Zap, CheckCircle, X } from 'lucide-react'
import { fleet } from '@/lib/data'

export default function FleetPage() {
  const [filter, setFilter] = useState<'all' | 'diesel' | 'electric'>('all')
  const [capacityFilter, setCapacityFilter] = useState<string>('all')

  const filteredFleet = fleet.filter((item) => {
    if (filter !== 'all' && item.type !== filter) return false
    if (capacityFilter !== 'all' && item.capacity !== capacityFilter) return false
    return true
  })

  const capacities = Array.from(new Set(fleet.map((item) => item.capacity)))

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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Fleet</h1>
            <p className="text-xl text-gray-100">
              Well-maintained forklifts ready for your project. Browse our diesel and electric
              options.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <span className="font-semibold text-gray-700">Filter by:</span>
            <div className="flex flex-wrap gap-2">
              {(['all', 'diesel', 'electric'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    filter === type
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {type === 'all' ? 'All' : type === 'diesel' ? 'Diesel' : 'Electric'}
                </button>
              ))}
            </div>
            <select
              value={capacityFilter}
              onChange={(e) => setCapacityFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Capacities</option>
              {capacities.map((cap) => (
                <option key={cap} value={cap}>
                  {cap}
                </option>
              ))}
            </select>
          </div>

          {/* Fleet Grid */}
          {filteredFleet.length === 0 ? (
            <div className="text-center py-12">
              <X className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No forklifts found matching your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredFleet.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden card-hover"
                >
                  <div className="relative h-48 bg-gray-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      {item.type === 'diesel' ? (
                        <Fuel className="w-6 h-6 text-blue-600" />
                      ) : (
                        <Zap className="w-6 h-6 text-green-600" />
                      )}
                    </div>
                    {!item.available && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold">
                          Unavailable
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                    <div className="flex items-center space-x-2 mb-4">
                      <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                        {item.capacity}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          item.type === 'diesel'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-green-100 text-green-700'
                        }`}
                      >
                        {item.type === 'diesel' ? 'Diesel' : 'Electric'}
                      </span>
                    </div>
                    <div className="mb-4">
                      <div className="text-sm font-semibold text-gray-700 mb-2">Ideal for:</div>
                      <div className="flex flex-wrap gap-2">
                        {item.idealUse.map((use) => (
                          <span
                            key={use}
                            className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                          >
                            {use}
                          </span>
                        ))}
                      </div>
                    </div>
                    {item.specifications.maxLiftHeight && (
                      <div className="text-sm text-gray-600 mb-2">
                        Max Lift: {item.specifications.maxLiftHeight}
                      </div>
                    )}
                    {item.specifications.enginePower && (
                      <div className="text-sm text-gray-600 mb-2">
                        Power: {item.specifications.enginePower}
                      </div>
                    )}
                    {item.specifications.batteryCapacity && (
                      <div className="text-sm text-gray-600 mb-2">
                        Battery: {item.specifications.batteryCapacity}
                      </div>
                    )}
                    <div className="mt-4 flex items-center space-x-2">
                      {item.available ? (
                        <>
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span className="text-sm text-green-600 font-semibold">Available</span>
                        </>
                      ) : (
                        <>
                          <X className="w-5 h-5 text-red-600" />
                          <span className="text-sm text-red-600 font-semibold">Unavailable</span>
                        </>
                      )}
                    </div>
                    <Link
                      href="/booking"
                      className="btn-primary w-full mt-4 text-center block"
                      onClick={(e) => {
                        if (!item.available) {
                          e.preventDefault()
                          alert('This forklift is currently unavailable. Please contact us for alternatives.')
                        }
                      }}
                    >
                      Check Availability
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

