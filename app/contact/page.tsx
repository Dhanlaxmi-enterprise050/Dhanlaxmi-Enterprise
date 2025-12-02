import { Metadata } from 'next'
import ContactPage from '@/components/pages/ContactPage'

export const metadata: Metadata = {
  title: 'Contact Us - Dhanlaxmi Enterprise',
  description: 'Get in touch with Dhanlaxmi Enterprise for forklift rental inquiries. Call, WhatsApp, or fill out our contact form.',
}

export default function Contact() {
  return <ContactPage />
}

