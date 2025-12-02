'use client'

import { motion } from 'framer-motion'
import { Shield, Users, Award, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default function AboutPage() {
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Dhanlaxmi Enterprise</h1>
            <p className="text-xl text-gray-100">
              Restarting with renewed focus on reliability, safety, and exceptional customer
              service.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="prose prose-lg max-w-none"
            >
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-gray-700 mb-4">
                Dhanlaxmi Enterprise is restarting with a renewed commitment to providing reliable,
                safe, and efficient forklift rental services. We understand that your business
                depends on equipment that works when you need it, and operators you can trust.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Our mission is simple: deliver forklifts and operators to your site quickly,
                maintain the highest safety standards, and provide exceptional customer support
                throughout your rental period.
              </p>
              <p className="text-lg text-gray-700">
                Whether you're a construction contractor needing heavy-duty diesel forklifts, a
                warehouse requiring quiet electric models, or a logistics company looking for
                long-term solutions, we're here to help.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">What drives us every day</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: 'Safety First',
                description: 'Regular maintenance, safety checks, and certified operators ensure safe operations.',
              },
              {
                icon: TrendingUp,
                title: 'Reliability',
                description: 'Equipment that works when you need it, with fast response times and dependable service.',
              },
              {
                icon: Users,
                title: 'Customer Focus',
                description: 'Your success is our success. We go the extra mile to meet your needs.',
              },
              {
                icon: Award,
                title: 'Quality',
                description: 'Well-maintained fleet and trained operators you can trust.',
              },
            ].map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-6 rounded-xl text-center"
                >
                  <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Team</h2>
            <div className="bg-gray-50 rounded-xl p-8 mb-6">
              <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="w-16 h-16 text-gray-500" />
              </div>
              <h3 className="text-xl font-bold mb-2">Management Team</h3>
              <p className="text-gray-600">
                Our experienced team brings years of industry knowledge and a commitment to
                excellence. We're dedicated to building lasting relationships with our clients.
              </p>
            </div>
            <p className="text-gray-600">
              <em>Team photo placeholder - Replace with actual team photos</em>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Safety & Maintenance */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Safety & Maintenance
            </h2>
            <div className="bg-white rounded-xl p-8 space-y-6">
              <div>
                <h3 className="text-xl font-bold mb-3">Regular Maintenance</h3>
                <p className="text-gray-700">
                  All our forklifts undergo regular maintenance checks, safety inspections, and
                  servicing to ensure optimal performance and safety.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3">Operator Certification</h3>
                <p className="text-gray-700">
                  Our operators are fully certified, trained in safety protocols, and equipped with
                  proper Personal Protective Equipment (PPE).
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3">Insurance Coverage</h3>
                <p className="text-gray-700">
                  Comprehensive insurance coverage provides peace of mind for both you and us.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Work Together?</h2>
            <p className="text-xl mb-8 text-gray-100">
              Get in touch and let's discuss how we can help with your forklift rental needs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/booking" className="btn-secondary">
                Book Now
              </Link>
              <Link href="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-primary">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

