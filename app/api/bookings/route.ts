import { NextRequest, NextResponse } from 'next/server'
import { addBooking, getAllBookings } from '@/lib/storage'
import { Booking } from '@/lib/types'

// POST /api/bookings - Create a new booking
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validation
    const requiredFields = ['customerName', 'phone', 'pickupAddress', 'jobSiteAddress', 'date', 'shift', 'forkliftType']
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        )
      }
    }

    // Phone validation
    const phoneRegex = /^[0-9+\s-]{10,}$/
    if (!phoneRegex.test(body.phone)) {
      return NextResponse.json(
        { error: 'Invalid phone number format' },
        { status: 400 }
      )
    }

    // Date validation
    const bookingDate = new Date(body.date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (bookingDate < today) {
      return NextResponse.json(
        { error: 'Booking date cannot be in the past' },
        { status: 400 }
      )
    }

    // Create booking
    const booking = addBooking({
      customerName: body.customerName,
      company: body.company || undefined,
      phone: body.phone,
      email: body.email || undefined,
      pickupAddress: body.pickupAddress,
      jobSiteAddress: body.jobSiteAddress,
      date: body.date,
      shift: body.shift as Booking['shift'],
      forkliftType: body.forkliftType as Booking['forkliftType'],
      operatorRequired: body.operatorRequired !== false,
      notes: body.notes || undefined,
    })

    // TODO: Send email notification
    // Example integration:
    // await sendEmail({
    //   to: process.env.ADMIN_EMAIL,
    //   subject: `New Booking: ${booking.bookingId}`,
    //   body: `New booking received from ${booking.customerName}...`
    // })

    console.log('New booking created:', booking.bookingId)

    return NextResponse.json({ booking }, { status: 201 })
  } catch (error) {
    console.error('Error creating booking:', error)
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    )
  }
}

// GET /api/bookings - Get all bookings (for admin)
export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization')
    const password = request.nextUrl.searchParams.get('password')

    // Simple password check (in production, use proper authentication)
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123'
    if (authHeader !== `Bearer ${adminPassword}` && password !== adminPassword) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const bookings = getAllBookings()
    return NextResponse.json({ bookings }, { status: 200 })
  } catch (error) {
    console.error('Error fetching bookings:', error)
    return NextResponse.json(
      { error: 'Failed to fetch bookings' },
      { status: 500 }
    )
  }
}

