import { NextRequest } from 'next/server'
import { requireAuth, apiError, apiSuccess } from '@/lib/api-utils'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const createLeadSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  source: z.string().optional(),
  notes: z.string().optional(),
  departmentId: z.string().optional(),
})

export async function GET(req: NextRequest) {
  try {
    const user = await requireAuth()
    const searchParams = req.nextUrl.searchParams
    const status = searchParams.get('status')
    const departmentId = searchParams.get('departmentId')

    const leads = await prisma.lead.findMany({
      where: {
        organizationId: user.organizationId,
        ...(status && { status: status as any }),
        ...(departmentId && { departmentId }),
      },
      include: {
        owner: {
          select: { id: true, name: true, email: true },
        },
        department: true,
      },
      orderBy: { createdAt: 'desc' },
    })

    return apiSuccess(leads)
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth()
    const body = await req.json()
    const data = createLeadSchema.parse(body)

    const lead = await prisma.lead.create({
      data: {
        ...data,
        organizationId: user.organizationId,
        ownerId: user.id,
      },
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
        type: 'LEAD_CREATED',
        description: `Lead ${lead.firstName} ${lead.lastName} created`,
        organizationId: user.organizationId,
        userId: user.id,
      },
    })

    return apiSuccess(lead, 201)
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return apiError(error.errors[0].message, 400)
    }
    return apiError(error.message, 500)
  }
}

