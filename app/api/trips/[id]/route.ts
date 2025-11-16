import { NextRequest } from 'next/server'
import { requireAuth, apiError, apiSuccess } from '@/lib/api-utils'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const updateTripSchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().optional(),
  destination: z.string().min(1).optional(),
  startDate: z.string().transform((str) => new Date(str)).optional(),
  endDate: z.string().transform((str) => new Date(str)).optional(),
  budget: z.number().optional(),
  status: z.enum(['DRAFT', 'PLANNING', 'CONFIRMED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).optional(),
  departmentId: z.string().optional(),
})

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth()
    const trip = await prisma.trip.findFirst({
      where: {
        id: params.id,
        organizationId: user.organizationId,
      },
      include: {
        lead: true,
        createdBy: {
          select: { id: true, name: true, email: true },
        },
        department: true,
        bookings: {
          include: {
            supplier: true,
            createdBy: {
              select: { id: true, name: true, email: true },
            },
          },
        },
      },
    })

    if (!trip) {
      return apiError('Trip not found', 404)
    }

    return apiSuccess(trip)
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth()
    const body = await req.json()
    const data = updateTripSchema.parse(body)

    const trip = await prisma.trip.findFirst({
      where: {
        id: params.id,
        organizationId: user.organizationId,
      },
    })

    if (!trip) {
      return apiError('Trip not found', 404)
    }

    const updatedTrip = await prisma.trip.update({
      where: { id: params.id },
      data,
      include: {
        lead: true,
        createdBy: {
          select: { id: true, name: true, email: true },
        },
        department: true,
        bookings: {
          include: {
            supplier: true,
          },
        },
      },
    })

    // Log activity
    await prisma.activity.create({
      data: {
        type: 'TRIP_UPDATED',
        description: `Trip ${updatedTrip.name} updated`,
        organizationId: user.organizationId,
        userId: user.id,
        tripId: updatedTrip.id,
      },
    })

    return apiSuccess(updatedTrip)
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return apiError(error.errors[0].message, 400)
    }
    return apiError(error.message, 500)
  }
}

