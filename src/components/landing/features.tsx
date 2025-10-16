'use client'

import { 
  Mic, 
  Video, 
  FileText, 
  MessageSquare, 
  Music, 
  Zap, 
  Globe, 
  Users, 
  Shield, 
  Code, 
  BarChart3,
  Headphones,
  Volume2,
  Play,
  Download,
  Upload,
  Settings,
  Clock,
  CheckCircle
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export function Features() {
  const mainFeatures = [
    {
      icon: Mic,
      title: 'Text-to-Speech',
      description: 'Generate ultra-realistic AI voices with natural intonation, emotion, and pronunciation.',
      features: [
        '32+ languages supported',
        '100+ voice options',
        'SSML support for fine control',
        'Adjustable speed, pitch, and tone',
        'Real-time generation',
        'High-quality audio output'
      ]
    },
    {
      icon: Video,
      title: 'Voice Cloning',
      description: 'Create custom voices from short samples or professional training data.',
      features: [
        'Instant voice cloning',
        'Professional multi-sample cloning',
        'Voice quality scoring',
        'Custom voice training',
        'Voice library management',
        'Commercial usage rights'
      ]
    },
    {
      icon: Video,
      title: 'Dubbing Studio',
      description: 'Automated video dubbing with lip-sync and subtitle integration.',
      features: [
        'Video upload and processing',
        'Automated lip-sync dubbing',
        'Subtitle import (SRT/VTT)',
        'Per-segment voice assignment',
        'Export with embedded audio',
        'Batch processing support'
      ]
    },
    {
      icon: FileText,
      title: 'Speech-to-Text',
      description: 'High-accuracy transcription with speaker diarization and timestamps.',
      features: [
        '99%+ accuracy rate',
        'Speaker diarization',
        'Punctuation and formatting',
        'Timestamp generation',
        'Multiple export formats',
        'Real-time processing'
      ]
    },
    {
      icon: MessageSquare,
      title: 'Conversational AI',
      description: 'Build voice-based chatbots with persistent context and natural conversations.',
      features: [
        'Voice-based interactions',
        'Persistent conversation context',
        'Webchat widget integration',
        'Custom personality training',
        'Multi-language support',
        'API and SDK access'
      ]
    },
    {
      icon: Music,
      title: 'Music & SFX',
      description: 'Generate royalty-free music and sound effects for your projects.',
      features: [
        'AI-generated music',
        'Royalty-free licensing',
        'Background music mixing',
        'Sound effect generation',
        'Social media optimization',
        'Commercial usage rights'
      ]
    }
  ]

  const technicalFeatures = [
    {
      icon: Code,
      title: 'Developer-First',
      description: 'Comprehensive APIs and SDKs for seamless integration.',
      items: ['REST API', 'WebSocket support', 'Webhooks', 'SDKs (JS, Python)', 'Rate limiting', 'Documentation']
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-grade security with compliance and audit capabilities.',
      items: ['End-to-end encryption', 'SOC 2 compliance', 'GDPR ready', 'HIPAA BAA', 'SSO/SCIM', 'Audit logs']
    },
    {
      icon: BarChart3,
      title: 'Analytics & Insights',
      description: 'Detailed usage analytics and performance monitoring.',
      items: ['Usage tracking', 'Performance metrics', 'Cost analysis', 'Team analytics', 'Custom reports', 'Real-time monitoring']
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Multi-seat workspaces with role-based access control.',
      items: ['Team workspaces', 'Role management', 'Usage quotas', 'Project sharing', 'Version control', 'Comment system']
    }
  ]

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Everything You Need for
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Audio AI</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From voice generation to video dubbing, our comprehensive platform provides all the tools you need to create professional audio content.
          </p>
        </div>

        {/* Main Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {mainFeatures.map((feature, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription className="text-gray-600">
                  {feature.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {feature.features.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Technical Features */}
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Built for Scale & Security
            </h3>
            <p className="text-lg text-gray-600">
              Enterprise-grade infrastructure with developer-friendly tools
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {technicalFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <feature.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{feature.title}</h4>
                <p className="text-sm text-gray-600 mb-4">{feature.description}</p>
                <ul className="space-y-1 text-xs text-gray-500">
                  {feature.items.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Integration showcase */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            Integrate with Your Favorite Tools
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-2xl font-bold text-gray-400">React</div>
            <div className="text-2xl font-bold text-gray-400">Vue</div>
            <div className="text-2xl font-bold text-gray-400">Angular</div>
            <div className="text-2xl font-bold text-gray-400">Node.js</div>
            <div className="text-2xl font-bold text-gray-400">Python</div>
            <div className="text-2xl font-bold text-gray-400">PHP</div>
            <div className="text-2xl font-bold text-gray-400">WordPress</div>
            <div className="text-2xl font-bold text-gray-400">Shopify</div>
          </div>
        </div>
      </div>
    </div>
  )
}