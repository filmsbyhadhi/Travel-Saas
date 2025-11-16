import { NextRequest } from 'next/server'
import { requireAuth, apiError, apiSuccess } from '@/lib/api-utils'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const createDepartmentSchema = z.object({
  name: z.string().min(1),
})

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth()

    const departments = await prisma.department.findMany({
      where: {
        organizationId: user.organizationId,
      },
      include: {
        _count: {
          select: {
            users: true,
            leads: true,
            trips: true,
            bookings: true,
          },
        },
      },
      orderBy: { name: 'asc' },
    })

    return apiSuccess(departments)
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth()
    const body = await req.json()
    const data = createDepartmentSchema.parse(body)

    const department = await prisma.department.create({
      data: {
        ...data,
        organizationId: user.organizationId,
      },
    })

    return apiSuccess(department, 201)
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return apiError(error.errors[0].message, 400)
    }
    return apiError(error.message, 500)
  }
}

