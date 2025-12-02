import { Metadata } from 'next'
import AdminPage from '@/components/pages/AdminPage'

export const metadata: Metadata = {
  title: 'Admin Dashboard - Dhanlaxmi Enterpris',
  robots: {
    index: false,
    follow: false,
  },
}

export default function Admin() {
  return <AdminPage />
}

