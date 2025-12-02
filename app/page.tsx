import Hero from '@/components/sections/Hero'
import StatsStrip from '@/components/sections/StatsStrip'
import ServicesSnapshot from '@/components/sections/ServicesSnapshot'
import HowItWorks from '@/components/sections/HowItWorks'
import BookingForm from '@/components/sections/BookingForm'
import TrustStrip from '@/components/sections/TrustStrip'
import Testimonials from '@/components/sections/Testimonials'

export default function Home() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <ServicesSnapshot />
      <HowItWorks />
      <BookingForm />
      <TrustStrip />
      <Testimonials />
    </>
  )
}

