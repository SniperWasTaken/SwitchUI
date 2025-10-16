'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Check, X, Zap, Crown, Building, Star, ArrowRight } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false)

  const plans = [
    {
      name: 'Free',
      price: { monthly: 0, annual: 0 },
      description: 'Perfect for getting started',
      icon: Zap,
      color: 'from-gray-500 to-gray-600',
      features: [
        '10,000 credits/month',
        'TTS & STT access',
        'Studio access (limited)',
        'Conversational AI trial',
        'API access (low concurrency)',
        'Basic onboarding',
        'Community support'
      ],
      limitations: [
        'No commercial license',
        'No voice cloning',
        'No dubbing studio',
        'Limited projects'
      ],
      cta: 'Get Started Free',
      popular: false
    },
    {
      name: 'Starter',
      price: { monthly: 5, annual: 4 },
      description: 'For individuals and small projects',
      icon: Star,
      color: 'from-blue-500 to-blue-600',
      features: [
        '30,000 credits/month',
        'Everything in Free',
        'Commercial license',
        'Instant voice cloning',
        'Dubbing Studio',
        '20 Studio projects',
        'Music for social/ads',
        'Email support'
      ],
      limitations: [],
      cta: 'Start Free Trial',
      popular: true
    },
    {
      name: 'Creator',
      price: { monthly: 11, annual: 9 },
      description: 'For content creators and professionals',
      icon: Crown,
      color: 'from-purple-500 to-purple-600',
      features: [
        '100,000 credits/month',
        'Everything in Starter',
        'Professional voice cloning',
        'Usage-based billing',
        'Higher quality audio (192 kbps)',
        'Priority email support',
        'Advanced export options'
      ],
      limitations: [],
      cta: 'Start Free Trial',
      popular: false
    },
    {
      name: 'Pro',
      price: { monthly: 99, annual: 79 },
      description: 'For professional studios',
      icon: Building,
      color: 'from-orange-500 to-red-500',
      features: [
        '500,000 credits/month',
        'Everything in Creator',
        '44.1kHz PCM API output',
        'Higher concurrency',
        'Advanced export options',
        'Priority email support',
        'Custom integrations'
      ],
      limitations: [],
      cta: 'Start Free Trial',
      popular: false
    }
  ]

  const enterprisePlan = {
    name: 'Enterprise',
    description: 'Custom solutions for large organizations',
    features: [
      'Custom credits & seats',
      'Custom DPA/SLAs',
      'BAAs for HIPAA',
      'Custom SSO/SCIM',
      'Elevated concurrency',
      'Managed dubbing services',
      'Priority support SLA',
      'Dedicated account manager'
    ]
  }

  const scalePlans = [
    {
      name: 'Scale',
      price: { monthly: 330, annual: 264 },
      description: 'For growing teams',
      features: ['2M credits/month', '3 seats included', 'Multi-seat workspace', 'Team admin controls', 'Elevated concurrency']
    },
    {
      name: 'Business',
      price: { monthly: 1320, annual: 1056 },
      description: 'For large organizations',
      features: ['11M credits/month', '5 seats included', 'Low-latency TTS', '3 professional clones', 'Dedicated support SLA']
    }
  ]

  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Choose the plan that fits your needs. All plans include our core features.
          </p>

          {/* Billing toggle */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            <span className={`text-sm font-medium ${!isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isAnnual ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-sm font-medium ${isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
              Annual
            </span>
            {isAnnual && (
              <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full">
                Save 20%
              </span>
            )}
          </div>
        </div>

        {/* Main Plans */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative ${
                plan.popular 
                  ? 'ring-2 ring-blue-500 shadow-xl scale-105' 
                  : 'shadow-md hover:shadow-lg'
              } transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              
              <CardHeader className="text-center pb-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${plan.color} rounded-lg flex items-center justify-center mx-auto mb-4`}>
                  <plan.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription className="text-gray-600">
                  {plan.description}
                </CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-gray-900">
                    {formatCurrency(plan.price[isAnnual ? 'annual' : 'monthly'] * 100)}
                  </span>
                  <span className="text-gray-500">/month</span>
                  {isAnnual && plan.price.annual < plan.price.monthly && (
                    <div className="text-sm text-green-600 font-medium">
                      Save {formatCurrency((plan.price.monthly - plan.price.annual) * 100)}/month
                    </div>
                  )}
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <Button 
                  className={`w-full mb-6 ${
                    plan.popular 
                      ? 'bg-blue-600 hover:bg-blue-700' 
                      : 'bg-gray-900 hover:bg-gray-800'
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>

                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start text-sm">
                      <Check className="w-4 h-4 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                  {plan.limitations.map((limitation, limitIndex) => (
                    <li key={limitIndex} className="flex items-start text-sm">
                      <X className="w-4 h-4 text-red-400 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-500">{limitation}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Scale Plans */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            For Teams & Organizations
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {scalePlans.map((plan, index) => (
              <Card key={index} className="shadow-md hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-3xl font-bold text-gray-900">
                      {formatCurrency(plan.price[isAnnual ? 'annual' : 'monthly'] * 100)}
                    </span>
                    <span className="text-gray-500">/month</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button className="w-full mb-4">
                    Contact Sales
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  <ul className="space-y-2">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <Check className="w-4 h-4 text-green-500 mr-2" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Enterprise */}
        <Card className="bg-gradient-to-r from-gray-900 to-gray-800 text-white border-0">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-white">{enterprisePlan.name}</CardTitle>
            <CardDescription className="text-gray-300 text-lg">
              {enterprisePlan.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button size="lg" variant="outline" className="bg-white text-gray-900 hover:bg-gray-100 mb-6">
              Contact Sales
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <div className="grid md:grid-cols-2 gap-4 text-left">
              {enterprisePlan.features.map((feature, index) => (
                <div key={index} className="flex items-center text-sm">
                  <Check className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" />
                  <span className="text-gray-300">{feature}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* FAQ */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            Frequently Asked Questions
          </h3>
          <div className="grid md:grid-cols-2 gap-8 text-left max-w-4xl mx-auto">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">What are credits?</h4>
              <p className="text-gray-600 text-sm">
                Credits are used to generate audio. TTS costs ~1 credit per character, STT costs ~1 credit per second of audio.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Can I change plans anytime?</h4>
              <p className="text-gray-600 text-sm">
                Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Is there a free trial?</h4>
              <p className="text-gray-600 text-sm">
                All paid plans come with a 14-day free trial. No credit card required to start.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">What about refunds?</h4>
              <p className="text-gray-600 text-sm">
                We offer a 30-day money-back guarantee for all paid plans. Contact support for assistance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}