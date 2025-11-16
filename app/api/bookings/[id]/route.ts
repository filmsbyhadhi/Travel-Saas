import { NextRequest } from 'next/server'
import { requireAuth, apiError, apiSuccess } from '@/lib/api-utils'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const updateBookingSchema = z.object({
  status: z.enum(['PENDING', 'CONFIRMED', 'CANCELLED', 'REFUNDED']).optional(),
  amount: z.number().positive().optional(),
  confirmationNumber: z.string().optional(),
  notes: z.string().optional(),
})

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth()
    const body = await req.json()
    const data = updateBookingSchema.parse(body)

    const booking = await prisma.booking.findFirst({
      where: {
        id: params.id,
        organizationId: user.organizationId,
      },
    })

    if (!booking) {
      return apiError('Booking not found', 404)
    }

    const updatedBooking = await prisma.booking.update({
      where: { id: params.id },
      data,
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
        type: 'BOOKING_UPDATED',
        description: `Booking ${updatedBooking.id} updated`,
        organizationId: user.organizationId,
        userId: user.id,
        tripId: updatedBooking.tripId,
        bookingId: updatedBooking.id,
      },
    })

    return apiSuccess(updatedBooking)
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return apiError(error.errors[0].message, 400)
    }
    return apiError(error.message, 500)
  }
}
