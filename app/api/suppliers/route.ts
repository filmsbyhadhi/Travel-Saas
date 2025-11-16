import { NextRequest } from 'next/server'
import { requireAuth, apiError, apiSuccess } from '@/lib/api-utils'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const createSupplierSchema = z.object({
  name: z.string().min(1),
  type: z.enum(['AIRLINE', 'HOTEL', 'CAR_RENTAL', 'ACTIVITY_PROVIDER', 'RESTAURANT', 'TOUR_OPERATOR', 'OTHER']),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  website: z.string().url().optional().or(z.literal('')),
  address: z.string().optional(),
  contactPerson: z.string().optional(),
  rating: z.number().min(0).max(5).optional(),
  notes: z.string().optional(),
})

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth()
    const searchParams = req.nextUrl.searchParams
    const type = searchParams.get('type')

    const suppliers = await prisma.supplier.findMany({
      where: {
        organizationId: user.organizationId,
        ...(type && { type: type as any }),
      },
      include: {
        bookings: {
          select: {
            id: true,
            status: true,
            amount: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return apiSuccess(suppliers)
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth()
    const body = await req.json()
    const data = createSupplierSchema.parse(body)

    const supplier = await prisma.supplier.create({
      data: {
        ...data,
        organizationId: user.organizationId,
      },
    })

    // Log activity
    await prisma.activity.create({
      data: {
        type: 'SUPPLIER_CREATED',
        description: `Supplier ${supplier.name} created`,
        organizationId: user.organizationId,
        userId: user.id,
      },
    })

    return apiSuccess(supplier, 201)
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return apiError(error.errors[0].message, 400)
    }
    return apiError(error.message, 500)
  }
}

