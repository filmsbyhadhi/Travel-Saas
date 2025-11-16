import { NextRequest } from 'next/server'
import { requireAuth, apiError, apiSuccess } from '@/lib/api-utils'
import { stripe, PLANS } from '@/lib/stripe'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const user = await requireAuth()
    const { plan } = await req.json()

    if (!plan || !PLANS[plan as keyof typeof PLANS]) {
      return apiError('Invalid plan', 400)
    }

    const selectedPlan = PLANS[plan as keyof typeof PLANS]

    // Get or create Stripe customer
    let subscription = await prisma.subscription.findUnique({
      where: { organizationId: user.organizationId },
    })

    let customerId = subscription?.stripeCustomerId

    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        metadata: {
          organizationId: user.organizationId,
        },
      })
      customerId = customer.id
    }

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `${selectedPlan.name} Plan`,
            },
            unit_amount: selectedPlan.price * 100,
            recurring: {
              interval: 'month',
            },
          },
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.NEXTAUTH_URL}/dashboard?success=true`,
      cancel_url: `${process.env.NEXTAUTH_URL}/dashboard?canceled=true`,
      metadata: {
        organizationId: user.organizationId,
        plan,
      },
    })

    return apiSuccess({ url: session.url })
  } catch (error: any) {
    return apiError(error.message, 500)
  }
}

