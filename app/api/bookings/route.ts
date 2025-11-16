import { NextRequest } from 'next/server'
import { requireAuth, apiError, apiSuccess } from '@/lib/api-utils'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const createBookingSchema = z.object({
  tripId: z.string(),
  supplierId: z.string(),
  bookingType: z.enum(['FLIGHT', 'HOTEL', 'CAR_RENTAL', 'ACTIVITY', 'RESTAURANT', 'OTHER']),
  amount: z.number().positive(),
  currency: z.string().default('USD'),
  bookingDate: z.string().transform((str) => new Date(str)),
  confirmationNumber: z.string().optional(),
  notes: z.string().optional(),
  departmentId: z.string().optional(),
})

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth()
    const searchParams = req.nextUrl.searchParams
    const tripId = searchParams.get('tripId')
    const status = searchParams.get('status')
    const departmentId = searchParams.get('departmentId')

    const bookings = await prisma.booking.findMany({
      where: {
        organizationId: user.organizationId,
        ...(tripId && { tripId }),
        ...(status && { status: status as any }),
        ...(departmentId && { departmentId }),
      },
      include: {
        trip: true,
        supplier: true,
        createdBy: {
          select: { id: true, name: true, email: true },
        },
        department: true,
      },
      orderBy: { createdAt: 'desc' },
    })

    return apiSuccess(bookings)
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth()
    const body = await req.json()
    const data = createBookingSchema.parse(body)

    const booking = await prisma.booking.create({
      data: {
        ...data,
        organizationId: user.organizationId,
        createdById: user.id,
      },
      include: {
        trip: true,
        supplier: true,
        createdBy: {
          select: { id: true, name: true, email: true },
        },
        department: true,
      },
    })

    // Log activity
    await prisma.activity.create({
      data: {
        type: 'BOOKING_CREATED',
        description: `Booking created for ${booking.bookingType}`,
        organizationId: user.organizationId,
        userId: user.id,
        tripId: booking.tripId,
        bookingId: booking.id,
      },
    })

    return apiSuccess(booking, 201)
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return apiError(error.errors[0].message, 400)
    }
    return apiError(error.message, 500)
  }
}

