import Link from 'next/link'
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react'

const phoneNumber = process.env.NEXT_PUBLIC_BUSINESS_PHONE || '+91-9876543210'
const whatsappNumber = process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP || '+919876543210'
const email = process.env.NEXT_PUBLIC_BUSINESS_EMAIL || 'info@dhanlaxmi.com'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">Dhanlaxmi Enterprise</h3>
            <p className="mb-4">
              Reliable forklift rental services with operators included. Diesel & Electric options
              for all your material handling needs.
            </p>
            <div className="flex space-x-4">
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent-dark transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services" className="hover:text-accent transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/fleet" className="hover:text-accent transition-colors">
                  Our Fleet
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-accent transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services#diesel" className="hover:text-accent transition-colors">
                  Diesel Forklifts
                </Link>
              </li>
              <li>
                <Link href="/services#electric" className="hover:text-accent transition-colors">
                  Electric Forklifts
                </Link>
              </li>
              <li>
                <Link href="/services#operators" className="hover:text-accent transition-colors">
                  Operators Included
                </Link>
              </li>
              <li>
                <Link href="/services#long-term" className="hover:text-accent transition-colors">
                  Long-term Rentals
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <a href={`tel:${phoneNumber}`} className="hover:text-accent transition-colors">
                  {phoneNumber}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MessageCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <a href={`mailto:${email}`} className="hover:text-accent transition-colors">
                  {email}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span>Mon-Sat: 8:00 AM - 8:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p>&copy; {new Date().getFullYear()} Dhanlaxmi Enterprise. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

