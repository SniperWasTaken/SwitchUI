import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_dummy_key', {
  apiVersion: '2024-06-20',
})

export const PRICING_PLANS = {
  starter: {
    priceId: 'price_starter_monthly',
    name: 'Starter',
    price: 500, // $5.00 in cents
    credits: 30000,
    features: [
      'Commercial license',
      'Instant voice cloning',
      'Dubbing Studio',
      '20 Studio projects',
      'Music for social/ads'
    ]
  },
  creator: {
    priceId: 'price_creator_monthly',
    name: 'Creator',
    price: 1100, // $11.00 in cents
    credits: 100000,
    features: [
      'Everything in Starter',
      'Professional voice cloning',
      'Usage-based billing',
      'Higher-quality audio (192 kbps)',
      'Priority support'
    ]
  },
  pro: {
    priceId: 'price_pro_monthly',
    name: 'Pro',
    price: 9900, // $99.00 in cents
    credits: 500000,
    features: [
      'Everything in Creator',
      '44.1kHz PCM API output',
      'Higher concurrency',
      'Advanced export options',
      'Priority email support'
    ]
  },
  scale: {
    priceId: 'price_scale_monthly',
    name: 'Scale',
    price: 33000, // $330.00 in cents
    credits: 2000000,
    seats: 3,
    features: [
      'Everything in Pro',
      '3 seats included',
      'Multi-seat workspace',
      'Team admin controls',
      'Elevated concurrency'
    ]
  },
  business: {
    priceId: 'price_business_monthly',
    name: 'Business',
    price: 132000, // $1320.00 in cents
    credits: 11000000,
    seats: 5,
    features: [
      'Everything in Scale',
      '5 seats included',
      'Low-latency TTS pricing',
      '3 professional voice clones',
      'Dedicated support SLA'
    ]
  }
}

export const OVERAGE_PRICING = {
  credits_per_dollar: 1000, // 1000 credits per $1
  minimum_charge: 100 // Minimum $1.00 charge
}