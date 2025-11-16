import Stripe from 'stripe'

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not set')
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-11-20.acacia',
  typescript: true,
})

export const PLANS = {
  BASIC: {
    name: 'Basic',
    price: 29,
    features: ['Up to 10 users', 'Basic lead management', 'Trip planning'],
  },
  PROFESSIONAL: {
    name: 'Professional',
    price: 99,
    features: ['Up to 50 users', 'Advanced features', 'Priority support'],
  },
  ENTERPRISE: {
    name: 'Enterprise',
    price: 299,
    features: ['Unlimited users', 'All features', 'Dedicated support'],
  },
}

