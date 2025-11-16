import { NextRequest } from 'next/server'
import { requireAuth, apiError, apiSuccess } from '@/lib/api-utils'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const createTripSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  destination: z.string().min(1),
  startDate: z.string().transform((str) => new Date(str)),
  endDate: z.string().transform((str) => new Date(str)),
  budget: z.number().optional(),
  leadId: z.string().optional(),
  departmentId: z.string().optional(),
})

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth()
    const searchParams = req.nextUrl.searchParams
    const status = searchParams.get('status')
    const departmentId = searchParams.get('departmentId')

    const trips = await prisma.trip.findMany({
      where: {
        organizationId: user.organizationId,
        ...(status && { status: status as any }),
        ...(departmentId && { departmentId }),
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
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return apiSuccess(trips)
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth()
    const body = await req.json()
    const data = createTripSchema.parse(body)

    const trip = await prisma.trip.create({
      data: {
        ...data,
        organizationId: user.organizationId,
        createdById: user.id,
      },
      include: {
        lead: true,
        createdBy: {
          select: { id: true, name: true, email: true },
        },
        department: true,
      },
    })

    // Log activity
    await prisma.activity.create({
      data: {
        type: 'TRIP_CREATED',
        description: `Trip ${trip.name} created`,
        organizationId: user.organizationId,
        userId: user.id,
        tripId: trip.id,
      },
    })

    return apiSuccess(trip, 201)
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return apiError(error.errors[0].message, 400)
    }
    return apiError(error.message, 500)
  }
}

