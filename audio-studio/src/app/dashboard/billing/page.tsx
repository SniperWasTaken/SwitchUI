'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import DashboardLayout from '@/components/DashboardLayout'
import { CreditCard, Zap, CheckCircle2, TrendingUp } from 'lucide-react'
import { formatCredits } from '@/lib/utils'
import { TIER_PRICING, TIER_FEATURES } from '@/lib/credits'

export default function BillingPage() {
  const { status } = useSession()
  const router = useRouter()
  const [credits, setCredits] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'authenticated') {
      fetchCredits()
    }
  }, [status])

  if (status === 'unauthenticated') {
    router.push('/login')
    return null
  }

  const fetchCredits = async () => {
    try {
      const response = await fetch('/api/user/credits')
      if (response.ok) {
        const data = await response.json()
        setCredits(data)
      }
    } catch (error) {
      console.error('Failed to fetch credits:', error)
    } finally {
      setLoading(false)
    }
  }

  const pricingTiers = [
    {
      id: 'FREE',
      name: 'Free',
      price: '$0',
      credits: '10K credits/month',
      features: [
        'TTS & STT',
        'Studio access (limited)',
        'API access',
        'Basic support',
      ],
    },
    {
      id: 'STARTER',
      name: 'Starter',
      price: '$5',
      credits: '30K credits/month',
      popular: false,
      features: [
        'Everything in Free',
        'Commercial license',
        'Instant voice cloning',
        'Dubbing Studio',
        '20 Studio projects',
      ],
    },
    {
      id: 'CREATOR',
      name: 'Creator',
      price: '$11',
      credits: '100K credits/month',
      popular: true,
      features: [
        'Everything in Starter',
        'Professional voice cloning',
        'Usage-based billing',
        '192 kbps audio quality',
      ],
    },
    {
      id: 'PRO',
      name: 'Pro',
      price: '$99',
      credits: '500K credits/month',
      features: [
        'Everything in Creator',
        '44.1kHz PCM output',
        'Higher concurrency',
        'Priority email support',
      ],
    },
  ]

  const usagePercentage = credits
    ? (credits.usedCredits / credits.monthlyCredits) * 100
    : 0

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Billing & Usage</h1>
          <p className="text-gray-600 mt-2">
            Manage your subscription and track your usage
          </p>
        </div>

        {/* Current plan & usage */}
        {loading ? (
          <div className="flex items-center justify-center h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
          </div>
        ) : (
          <>
            {/* Usage overview */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-600">Current Plan</span>
                  <CreditCard className="h-5 w-5 text-blue-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900">
                  {credits?.subscriptionTier || 'FREE'}
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-600">Credits Left</span>
                  <Zap className="h-5 w-5 text-yellow-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900">
                  {credits ? formatCredits(credits.credits) : '0'}
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-600">Used This Month</span>
                  <TrendingUp className="h-5 w-5 text-green-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900">
                  {credits ? formatCredits(credits.usedCredits) : '0'}
                </p>
              </div>
            </div>

            {/* Usage bar */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 mb-8">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">Monthly Usage</h3>
                <span className="text-sm text-gray-600">
                  {usagePercentage.toFixed(1)}% used
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300"
                  style={{ width: `${Math.min(usagePercentage, 100)}%` }}
                />
              </div>
              <div className="flex items-center justify-between mt-2 text-sm text-gray-600">
                <span>{credits ? formatCredits(credits.usedCredits) : '0'} used</span>
                <span>
                  {credits ? formatCredits(credits.monthlyCredits) : '0'} total
                </span>
              </div>
              {credits?.creditResetDate && (
                <p className="text-sm text-gray-500 mt-2">
                  Resets on {new Date(credits.creditResetDate).toLocaleDateString()}
                </p>
              )}
            </div>

            {/* Pricing tiers */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Upgrade Your Plan
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {pricingTiers.map((tier) => (
                  <div
                    key={tier.id}
                    className={`bg-white rounded-xl p-6 border-2 ${
                      tier.popular
                        ? 'border-blue-500 shadow-xl scale-105'
                        : credits?.subscriptionTier === tier.id
                        ? 'border-green-500'
                        : 'border-gray-200'
                    } relative`}
                  >
                    {tier.popular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                        Popular
                      </div>
                    )}
                    {credits?.subscriptionTier === tier.id && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-green-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                        Current
                      </div>
                    )}
                    <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                    <div className="mb-4">
                      <span className="text-3xl font-bold">{tier.price}</span>
                      <span className="text-gray-600">/month</span>
                    </div>
                    <p className="text-blue-600 font-semibold mb-6">{tier.credits}</p>
                    <ul className="space-y-3 mb-6">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start text-sm">
                          <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      disabled={credits?.subscriptionTier === tier.id}
                      className={`w-full py-3 rounded-lg font-semibold transition ${
                        credits?.subscriptionTier === tier.id
                          ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                          : tier.popular
                          ? 'bg-blue-600 text-white hover:bg-blue-700'
                          : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                      }`}
                    >
                      {credits?.subscriptionTier === tier.id
                        ? 'Current Plan'
                        : tier.id === 'FREE'
                        ? 'Downgrade'
                        : 'Upgrade'}
                    </button>
                  </div>
                ))}
              </div>

              {/* Enterprise */}
              <div className="mt-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-8 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Enterprise</h3>
                    <p className="text-blue-100 mb-4">
                      Custom credits, seats, SSO, HIPAA BAA, dedicated support, and more
                    </p>
                    <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition">
                      Contact Sales
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  )
}
