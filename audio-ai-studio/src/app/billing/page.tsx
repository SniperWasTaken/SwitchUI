'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Check, CreditCard, Download, Calendar, TrendingUp } from 'lucide-react'
import { PRICING_PLANS } from '@/lib/stripe'

interface UsageData {
  creditsUsed: number
  creditsTotal: number
  currentTier: string
  billingCycle: string
  nextBillingDate: string
}

export default function Billing() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [usageData, setUsageData] = useState<UsageData>({
    creditsUsed: 1550,
    creditsTotal: 10000,
    currentTier: 'free',
    billingCycle: 'monthly',
    nextBillingDate: '2024-02-15'
  })

  useEffect(() => {
    if (status === 'loading') return
    if (!session) router.push('/auth/signin')
  }, [session, status, router])

  const handleUpgrade = async (planId: string) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ planId }),
      })

      if (response.ok) {
        const { url } = await response.json()
        window.location.href = url
      } else {
        alert('Failed to create checkout session')
      }
    } catch (error) {
      console.error('Upgrade error:', error)
      alert('Failed to upgrade plan')
    } finally {
      setIsLoading(false)
    }
  }

  const creditsUsedPercentage = (usageData.creditsUsed / usageData.creditsTotal) * 100

  if (status === 'loading') {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={() => router.push('/dashboard')}>
                ← Back to Dashboard
              </Button>
              <h1 className="text-2xl font-bold text-gray-900">Billing & Usage</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6">
        <Tabs defaultValue="usage" className="space-y-6">
          <TabsList>
            <TabsTrigger value="usage">Current Usage</TabsTrigger>
            <TabsTrigger value="plans">Upgrade Plan</TabsTrigger>
            <TabsTrigger value="history">Billing History</TabsTrigger>
          </TabsList>

          <TabsContent value="usage" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Current Plan */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    Current Plan
                    <Badge variant="secondary" className="capitalize">
                      {usageData.currentTier}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-2xl font-bold">
                        ${usageData.currentTier === 'free' ? '0' : '5'}
                        <span className="text-sm font-normal text-gray-600">/month</span>
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Credits Usage</p>
                      <Progress value={creditsUsedPercentage} className="mb-2" />
                      <p className="text-sm text-gray-600">
                        {usageData.creditsUsed.toLocaleString()} / {usageData.creditsTotal.toLocaleString()} credits used
                      </p>
                    </div>
                    {usageData.currentTier !== 'free' && (
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-2" />
                        Next billing: {usageData.nextBillingDate}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Usage Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    This Month
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">TTS Generation</span>
                      <span className="font-medium">1,200 credits</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">STT Transcription</span>
                      <span className="font-medium">250 credits</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Voice Cloning</span>
                      <span className="font-medium">100 credits</span>
                    </div>
                    <div className="border-t pt-2">
                      <div className="flex justify-between font-medium">
                        <span>Total Used</span>
                        <span>{usageData.creditsUsed.toLocaleString()} credits</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full" onClick={() => handleUpgrade('starter')}>
                    <CreditCard className="h-4 w-4 mr-2" />
                    Upgrade Plan
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Download Invoice
                  </Button>
                  <Button variant="outline" className="w-full">
                    Update Payment Method
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Usage Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Usage Breakdown</CardTitle>
                <CardDescription>
                  Detailed breakdown of your API usage this month
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { operation: 'Text-to-Speech', requests: 45, credits: 1200, avgCredits: 26.7 },
                    { operation: 'Speech-to-Text', requests: 12, credits: 250, avgCredits: 20.8 },
                    { operation: 'Voice Cloning', requests: 2, credits: 100, avgCredits: 50.0 },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{item.operation}</h4>
                        <p className="text-sm text-gray-600">{item.requests} requests</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{item.credits} credits</p>
                        <p className="text-sm text-gray-600">{item.avgCredits} avg/request</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="plans" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(PRICING_PLANS).map(([planId, plan]) => (
                <Card key={planId} className={`relative ${planId === 'creator' ? 'border-2 border-indigo-500' : ''}`}>
                  {planId === 'creator' && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-indigo-500 text-white px-3 py-1 rounded-full text-sm">
                      Most Popular
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {plan.name}
                      {usageData.currentTier === planId && (
                        <Badge variant="secondary">Current</Badge>
                      )}
                    </CardTitle>
                    <CardDescription>
                      <span className="text-3xl font-bold">${(plan.price / 100).toFixed(0)}</span>
                      <span className="text-gray-600">/month</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="font-medium mb-2">{plan.credits.toLocaleString()} credits/month</p>
                      {plan.seats && (
                        <p className="text-sm text-gray-600 mb-2">{plan.seats} seats included</p>
                      )}
                    </div>
                    <ul className="space-y-2">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm">
                          <Check className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button
                      className="w-full"
                      variant={usageData.currentTier === planId ? 'secondary' : 'default'}
                      disabled={usageData.currentTier === planId || isLoading}
                      onClick={() => handleUpgrade(planId)}
                    >
                      {usageData.currentTier === planId ? 'Current Plan' : 'Upgrade'}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Enterprise</CardTitle>
                <CardDescription>
                  Custom pricing for large organizations with specific requirements
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-medium mb-4">Enterprise Features</h4>
                    <ul className="space-y-2">
                      {[
                        'Custom credits & seats',
                        'Custom DPA/SLAs',
                        'BAAs for HIPAA compliance',
                        'Custom SSO integration',
                        'Elevated concurrency',
                        'Managed dubbing services',
                        'Priority support',
                        'Dedicated account manager'
                      ].map((feature, index) => (
                        <li key={index} className="flex items-center text-sm">
                          <Check className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col justify-center">
                    <Button size="lg">
                      Contact Sales
                    </Button>
                    <p className="text-sm text-gray-600 mt-2 text-center">
                      Get a custom quote tailored to your needs
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle>Billing History</CardTitle>
                <CardDescription>
                  View your past invoices and payment history
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { date: '2024-01-15', amount: '$5.00', status: 'Paid', invoice: 'INV-001' },
                    { date: '2023-12-15', amount: '$5.00', status: 'Paid', invoice: 'INV-002' },
                    { date: '2023-11-15', amount: '$5.00', status: 'Paid', invoice: 'INV-003' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">{item.invoice}</p>
                        <p className="text-sm text-gray-600">{item.date}</p>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className="font-medium">{item.amount}</span>
                        <Badge variant="secondary">{item.status}</Badge>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}