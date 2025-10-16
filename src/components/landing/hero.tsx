'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { 
  Play, 
  Mic, 
  Headphones, 
  Video, 
  MessageSquare, 
  FileText,
  Zap,
  Globe,
  Users,
  CheckCircle,
  ArrowRight,
  Volume2,
  Music,
  Sparkles
} from 'lucide-react'

export function Hero() {
  const [email, setEmail] = useState('')

  const features = [
    { icon: Mic, text: 'Ultra-realistic AI voices' },
    { icon: Video, text: 'Professional dubbing' },
    { icon: FileText, text: 'Speech-to-text transcription' },
    { icon: MessageSquare, text: 'Conversational AI' },
  ]

  const stats = [
    { number: '32+', label: 'Languages' },
    { number: '100+', label: 'Voice options' },
    { number: '99.9%', label: 'Uptime' },
    { number: '1M+', label: 'Users' },
  ]

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-pink-400/20 to-blue-400/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Audio Studio</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            Create{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Ultra-Realistic
            </span>
            <br />
            AI Voices
          </h1>

          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Professional text-to-speech, voice cloning, dubbing, and conversational AI. 
            Generate studio-quality audio in 32+ languages with our advanced AI technology.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="text-lg px-8 py-4 h-auto" asChild>
              <Link href="/studio">
                <Play className="w-5 h-5 mr-2" />
                Start Creating
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-4 h-auto" asChild>
              <Link href="/demo">
                <Volume2 className="w-5 h-5 mr-2" />
                Listen to Demo
              </Link>
            </Button>
          </div>

          {/* Email signup */}
          <div className="max-w-md mx-auto mb-16">
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
              />
              <Button className="px-6">
                Get Started
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Free 10,000 credits to start • No credit card required
            </p>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-2 text-gray-700">
                <feature.icon className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium">{feature.text}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Demo audio player */}
          <Card className="max-w-2xl mx-auto p-8 bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Listen to Our AI Voices
              </h3>
              <p className="text-gray-600">
                Experience the quality of our ultra-realistic voice generation
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <Headphones className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Professional Male Voice</div>
                    <div className="text-sm text-gray-500">English • Natural</div>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  <Play className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center">
                    <Mic className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Friendly Female Voice</div>
                    <div className="text-sm text-gray-500">Spanish • Warm</div>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  <Play className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center">
                    <Music className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Character Voice</div>
                    <div className="text-sm text-gray-500">French • Energetic</div>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  <Play className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}