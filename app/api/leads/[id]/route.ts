import { NextRequest } from 'next/server'
import { requireAuth, apiError, apiSuccess } from '@/lib/api-utils'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const updateLeadSchema = z.object({
  firstName: z.string().min(1).optional(),
  lastName: z.string().min(1).optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  status: z.enum(['NEW', 'CONTACTED', 'QUALIFIED', 'CONVERTED', 'LOST']).optional(),
  source: z.string().optional(),
  notes: z.string().optional(),
  ownerId: z.string().optional(),
  departmentId: z.string().optional(),
})

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth()
    const lead = await prisma.lead.findFirst({
      where: {
        id: params.id,
        organizationId: user.organizationId,
      },
      include: {
        owner: {
          select: { id: true, name: true, email: true },
        },
        department: true,
        trips: true,
      },
    })

    if (!lead) {
      return apiError('Lead not found', 404)
    }

    return apiSuccess(lead)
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
    const data = updateLeadSchema.parse(body)

    const lead = await prisma.lead.findFirst({
      where: {
        id: params.id,
        organizationId: user.organizationId,
      },
    })

    if (!lead) {
      return apiError('Lead not found', 404)
    }

    const updatedLead = await prisma.lead.update({
      where: { id: params.id },
      data,
      include: {
        owner: {
          select: { id: true, name: true, email: true },
        },
        department: true,
      },
    })

    // Log activity
    await prisma.activity.create({
      data: {
        type: 'LEAD_UPDATED',
        description: `Lead ${updatedLead.firstName} ${updatedLead.lastName} updated`,
        organizationId: user.organizationId,
        userId: user.id,
      },
    })

    return apiSuccess(updatedLead)
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return apiError(error.errors[0].message, 400)
    }
    return apiError(error.message, 500)
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await requireAuth()
    const lead = await prisma.lead.findFirst({
      where: {
        id: params.id,
        organizationId: user.organizationId,
      },
    })

    if (!lead) {
      return apiError('Lead not found', 404)
    }

    await prisma.lead.delete({
      where: { id: params.id },
    })

    return apiSuccess({ message: 'Lead deleted' })
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

