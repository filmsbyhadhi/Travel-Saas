import { NextRequest } from 'next/server'
import { requireAuth, apiError, apiSuccess } from '@/lib/api-utils'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth()
    const searchParams = req.nextUrl.searchParams
    const departmentId = searchParams.get('departmentId')

    const where = {
      organizationId: user.organizationId,
      ...(departmentId && { departmentId }),
    }

    // Get counts
    const [
      totalLeads,
      activeLeads,
      totalTrips,
      activeTrips,
      totalBookings,
      confirmedBookings,
      totalSuppliers,
      totalRevenue,
    ] = await Promise.all([
      prisma.lead.count({ where }),
      prisma.lead.count({ where: { ...where, status: { not: 'LOST' } } }),
      prisma.trip.count({ where }),
      prisma.trip.count({
        where: {
          ...where,
          status: { in: ['PLANNING', 'CONFIRMED', 'IN_PROGRESS'] },
        },
      }),
      prisma.booking.count({ where }),
      prisma.booking.count({ where: { ...where, status: 'CONFIRMED' } }),
      prisma.supplier.count({ where: { organizationId: user.organizationId } }),
      prisma.booking.aggregate({
        where: { ...where, status: 'CONFIRMED' },
        _sum: { amount: true },
      }),
    ])

    // Get recent activities (for transparency)
    const recentActivities = await prisma.activity.findMany({
      where: {
        organizationId: user.organizationId,
        ...(departmentId && {
          OR: [
            { userId: { in: await prisma.user.findMany({ where: { departmentId }, select: { id: true } }).then(users => users.map(u => u.id)) } },
            { departmentId },
          ],
        }),
      },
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
      take: 20,
    })

    // Get leads by status
    const leadsByStatus = await prisma.lead.groupBy({
      by: ['status'],
      where,
      _count: true,
    })

    // Get trips by status
    const tripsByStatus = await prisma.trip.groupBy({
      by: ['status'],
      where,
      _count: true,
    })

    // Get bookings by type
    const bookingsByType = await prisma.booking.groupBy({
      by: ['bookingType'],
      where,
      _count: true,
      _sum: {
        amount: true,
      },
    })

    return apiSuccess({
      stats: {
        leads: {
          total: totalLeads,
          active: activeLeads,
          byStatus: leadsByStatus,
        },
        trips: {
          total: totalTrips,
          active: activeTrips,
          byStatus: tripsByStatus,
        },
        bookings: {
          total: totalBookings,
          confirmed: confirmedBookings,
          byType: bookingsByType,
        },
        suppliers: {
          total: totalSuppliers,
        },
        revenue: {
          total: totalRevenue._sum.amount || 0,
        },
      },
      recentActivities,
    })
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

