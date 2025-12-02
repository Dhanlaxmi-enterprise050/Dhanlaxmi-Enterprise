'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, MessageCircle, X } from 'lucide-react'
import Link from 'next/link'

const phoneNumber = process.env.NEXT_PUBLIC_BUSINESS_PHONE || '+91-9876543210'
const whatsappNumber = process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP || '+919876543210'

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!isVisible) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-6 right-6 z-50"
      >
        {!isExpanded ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsExpanded(true)}
            className="bg-primary text-white p-4 rounded-full shadow-2xl"
            aria-label="Quick actions"
          >
            <Phone className="w-6 h-6" />
          </motion.button>
        ) : (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl shadow-2xl p-4 space-y-3 min-w-[200px]"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-gray-900">Quick Actions</span>
              <button
                onClick={() => setIsExpanded(false)}
                className="text-gray-500 hover:text-gray-700"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <a
              href={`tel:${phoneNumber}`}
              className="flex items-center space-x-3 w-full p-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>Call Now</span>
            </a>
            <a
              href={`https://wa.me/${whatsappNumber}?text=Hi, I'm interested in forklift rental services.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 w-full p-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp</span>
            </a>
            <Link
              href="/booking"
              className="flex items-center justify-center w-full p-3 bg-accent text-gray-900 rounded-lg hover:bg-accent-dark transition-colors font-semibold"
            >
              Book Online
            </Link>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  )
}

