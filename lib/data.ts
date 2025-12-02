import { FleetItem, Pricing } from './types'

export const pricing: Pricing = {
  shift: {
    '8-hour': 1499,
    'full-day': 2499,
    weekly: 15000,
    monthly: 55000,
  },
  operator: {
    included: true,
  },
  forkliftType: {
    diesel: {
      '8-hour': 1499,
      'full-day': 2499,
      weekly: 15000,
      monthly: 55000,
    },
    electric: {
      '8-hour': 1699,
      'full-day': 2799,
      weekly: 17000,
      monthly: 60000,
    },
  },
}

export const fleet: FleetItem[] = [
  {
    id: '1',
    name: 'Diesel Forklift 2.5 Ton',
    type: 'diesel',
    capacity: '2.5 Ton',
    idealUse: ['Warehouse', 'Construction', 'Heavy lifting'],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop',
    available: true,
    specifications: {
      maxLiftHeight: '6 meters',
      fuelType: 'Diesel',
      enginePower: '45 HP',
    },
  },
  {
    id: '2',
    name: 'Diesel Forklift 3 Ton',
    type: 'diesel',
    capacity: '3 Ton',
    idealUse: ['Construction', 'Heavy industrial', 'Outdoor work'],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop',
    available: true,
    specifications: {
      maxLiftHeight: '7 meters',
      fuelType: 'Diesel',
      enginePower: '52 HP',
    },
  },
  {
    id: '3',
    name: 'Electric Forklift 2 Ton',
    type: 'electric',
    capacity: '2 Ton',
    idealUse: ['Indoor warehouse', 'Food industry', 'Clean environments'],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop',
    available: true,
    specifications: {
      maxLiftHeight: '5.5 meters',
      batteryCapacity: '48V / 600Ah',
    },
  },
  {
    id: '4',
    name: 'Electric Forklift 2.5 Ton',
    type: 'electric',
    capacity: '2.5 Ton',
    idealUse: ['Warehouse', 'Indoor operations', 'Eco-friendly'],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop',
    available: true,
    specifications: {
      maxLiftHeight: '6 meters',
      batteryCapacity: '48V / 700Ah',
    },
  },
]

export const testimonials = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    company: 'ABC Construction',
    text: 'Excellent service! The forklift arrived on time and the operator was very professional. Highly recommended.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Priya Sharma',
    company: 'XYZ Warehousing',
    text: 'Great experience with Dhanlaxmi Enterpris. Fast response and reliable equipment. Will use again.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Amit Patel',
    company: 'Logistics Solutions',
    text: 'Professional team and well-maintained forklifts. The electric option was perfect for our indoor needs.',
    rating: 5,
  },
]

