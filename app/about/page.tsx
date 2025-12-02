import { Metadata } from 'next'
import AboutPage from '@/components/pages/AboutPage'

export const metadata: Metadata = {
  title: 'About Us - Dhanlaxmi Enterpris',
  description: 'Learn about Dhanlaxmi Enterpris - restarting with renewed focus on reliability, safety, and customer service.',
}

export default function About() {
  return <AboutPage />
}

