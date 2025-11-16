import { NextRequest } from 'next/server'
import { requireAuth, apiError, apiSuccess } from '@/lib/api-utils'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const updateSupplierSchema = z.object({
  name: z.string().min(1).optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  website: z.string().url().optional().or(z.literal('')),
  address: z.string().optional(),
  contactPerson: z.string().optional(),
  rating: z.number().min(0).max(5).optional(),
  notes: z.string().optional(),
})

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth()
    const body = await req.json()
    const data = updateSupplierSchema.parse(body)

    const supplier = await prisma.supplier.findFirst({
      where: {
        id: params.id,
        organizationId: user.organizationId,
      },
    })

    if (!supplier) {
      return apiError('Supplier not found', 404)
    }

    const updatedSupplier = await prisma.supplier.update({
      where: { id: params.id },
      data,
    })

    // Log activity
    await prisma.activity.create({
      data: {
        type: 'SUPPLIER_UPDATED',
        description: `Supplier ${updatedSupplier.name} updated`,
        organizationId: user.organizationId,
        userId: user.id,
      },
    })

    return apiSuccess(updatedSupplier)
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return apiError(error.errors[0].message, 400)
    }
    return apiError(error.message, 500)
  }
}

