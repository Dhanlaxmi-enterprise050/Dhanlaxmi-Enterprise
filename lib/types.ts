export interface Booking {
  id: string
  customerName: string
  company?: string
  phone: string
  email?: string
  pickupAddress: string
  jobSiteAddress: string
  date: string
  shift: '8-hour' | 'full-day' | 'weekly' | 'monthly'
  forkliftType: 'diesel' | 'electric' | 'both'
  operatorRequired: boolean
  notes?: string
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  createdAt: string
  bookingId: string // Human-readable booking ID
}

export interface FleetItem {
  id: string
  name: string
  type: 'diesel' | 'electric'
  capacity: string // e.g., "2.5 Ton"
  idealUse: string[]
  image: string
  available: boolean
  specifications: {
    maxLiftHeight?: string
    fuelType?: string
    batteryCapacity?: string
    enginePower?: string
  }
}

export interface Pricing {
  shift: {
    '8-hour': number
    'full-day': number
    weekly: number
    monthly: number
  }
  operator: {
    included: boolean
    additionalCost?: number
  }
  forkliftType: {
    diesel: {
      '8-hour': number
      'full-day': number
      weekly: number
      monthly: number
    }
    electric: {
      '8-hour': number
      'full-day': number
      weekly: number
      monthly: number
    }
  }
}

