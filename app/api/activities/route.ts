import { NextRequest } from 'next/server'
import { requireAuth, apiError, apiSuccess } from '@/lib/api-utils'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth()
    const searchParams = req.nextUrl.searchParams
    const tripId = searchParams.get('tripId')
    const bookingId = searchParams.get('bookingId')
    const departmentId = searchParams.get('departmentId')
    const limit = parseInt(searchParams.get('limit') || '50')

    let where: any = {
      organizationId: user.organizationId,
    }

    if (tripId) {
      where.tripId = tripId
    }

    if (bookingId) {
      where.bookingId = bookingId
    }

    if (departmentId) {
      const departmentUsers = await prisma.user.findMany({
        where: { departmentId },
        select: { id: true },
      })
      where.userId = { in: departmentUsers.map((u) => u.id) }
    }

    const activities = await prisma.activity.findMany({
      where,
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
        trip: {
          select: { id: true, name: true },
        },
        booking: {
          select: { id: true, bookingType: true },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
    })

    return apiSuccess(activities)
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

