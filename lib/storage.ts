import { Booking } from './types'
import fs from 'fs'
import path from 'path'

const DATA_DIR = path.join(process.cwd(), 'data')
const BOOKINGS_FILE = path.join(DATA_DIR, 'bookings.json')

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true })
}

// In-memory store as fallback
let inMemoryBookings: Booking[] = []

// Load bookings from file or return in-memory
export function loadBookings(): Booking[] {
  try {
    if (fs.existsSync(BOOKINGS_FILE)) {
      const data = fs.readFileSync(BOOKINGS_FILE, 'utf-8')
      return JSON.parse(data)
    }
  } catch (error) {
    console.error('Error loading bookings:', error)
  }
  return inMemoryBookings
}

// Save bookings to file and in-memory
export function saveBookings(bookings: Booking[]): void {
  try {
    fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2))
    inMemoryBookings = bookings
  } catch (error) {
    console.error('Error saving bookings:', error)
    // Fallback to in-memory only
    inMemoryBookings = bookings
  }
}

// Generate booking ID
export function generateBookingId(): string {
  const prefix = 'DL'
  const timestamp = Date.now().toString().slice(-6)
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
  return `${prefix}-${timestamp}-${random}`
}

// Add a new booking
export function addBooking(booking: Omit<Booking, 'id' | 'createdAt' | 'bookingId' | 'status'>): Booking {
  const bookings = loadBookings()
  const newBooking: Booking = {
    ...booking,
    id: `booking-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    bookingId: generateBookingId(),
    status: 'pending',
    createdAt: new Date().toISOString(),
  }
  bookings.push(newBooking)
  saveBookings(bookings)
  return newBooking
}

// Get booking by ID
export function getBookingById(id: string): Booking | undefined {
  const bookings = loadBookings()
  return bookings.find((b) => b.id === id || b.bookingId === id)
}

// Update booking status
export function updateBookingStatus(id: string, status: Booking['status']): Booking | null {
  const bookings = loadBookings()
  const index = bookings.findIndex((b) => b.id === id || b.bookingId === id)
  if (index === -1) return null
  bookings[index].status = status
  saveBookings(bookings)
  return bookings[index]
}

// Get all bookings
export function getAllBookings(): Booking[] {
  return loadBookings()
}

