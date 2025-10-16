import Link from 'next/link'
import { 
  Mic2, 
  Sparkles, 
  Languages, 
  Video, 
  MessageSquare, 
  Music,
  Zap,
  Shield,
  TrendingUp,
  CheckCircle2
} from 'lucide-react'

export default function HomePage() {
  const features = [
    {
      icon: Mic2,
      title: 'Ultra-Realistic TTS',
      description: 'Generate natural-sounding speech in 32+ languages with adjustable prosody',
    },
    {
      icon: Sparkles,
      title: 'Voice Cloning',
      description: 'Instant and professional voice cloning from short audio samples',
    },
    {
      icon: Video,
      title: 'Dubbing Studio',
      description: 'Automated lip-sync dubbing with subtitle import and voice assignment',
    },
    {
      icon: Languages,
      title: 'Speech-to-Text',
      description: 'High-accuracy transcription with speaker diarization and timestamps',
    },
    {
      icon: MessageSquare,
      title: 'Conversational AI',
      description: 'Voice-based chatbots with persistent context and webchat widgets',
    },
    {
      icon: Music,
      title: 'Music & SFX',
      description: 'Royalty-free music generation for social media and advertisements',
    },
  ]

  const pricingTiers = [
    {
      name: 'Free',
      price: '$0',
      credits: '10K credits/month',
      features: [
        'TTS & STT',
        'Studio access',
        'API access',
        'Basic support',
      ],
    },
    {
      name: 'Starter',
      price: '$5',
      credits: '30K credits/month',
      features: [
        'Everything in Free',
        'Commercial license',
        'Instant voice cloning',
        'Dubbing Studio',
        '20 Studio projects',
      ],
      popular: true,
    },
    {
      name: 'Creator',
      price: '$11',
      credits: '100K credits/month',
      features: [
        'Everything in Starter',
        'Professional voice cloning',
        'Usage-based billing',
        '192 kbps audio',
      ],
    },
    {
      name: 'Pro',
      price: '$99',
      credits: '500K credits/month',
      features: [
        'Everything in Creator',
        '44.1kHz PCM output',
        'Higher concurrency',
        'Priority support',
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Mic2 className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Audio Studio
              </span>
            </div>
            <nav className="flex items-center space-x-8">
              <Link href="/pricing" className="text-gray-700 hover:text-blue-600">
                Pricing
              </Link>
              <Link href="/docs" className="text-gray-700 hover:text-blue-600">
                Docs
              </Link>
              <Link 
                href="/login" 
                className="text-gray-700 hover:text-blue-600"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Start Free
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Professional AI Audio Studio
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Ultra-realistic voice generation, cloning, dubbing, and transcription
            powered by advanced AI. 32+ languages. Enterprise-grade quality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-lg"
            >
              Get Started Free
            </Link>
            <Link
              href="/demo"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition border-2 border-blue-600"
            >
              View Demo
            </Link>
          </div>
          <div className="mt-8 flex items-center justify-center space-x-6 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <span>10K free credits</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            Everything you need for professional audio
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-xl border-2 border-gray-100 hover:border-blue-300 transition"
              >
                <feature.icon className="h-12 w-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            Start free and scale as you grow
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`p-6 rounded-xl border-2 ${
                  tier.popular
                    ? 'border-blue-500 shadow-xl scale-105'
                    : 'border-gray-200'
                } bg-white relative`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-gray-600">/month</span>
                </div>
                <p className="text-blue-600 font-semibold mb-6">{tier.credits}</p>
                <ul className="space-y-3 mb-6">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/register"
                  className={`block text-center py-3 rounded-lg font-semibold transition ${
                    tier.popular
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            Ready to transform your audio workflow?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of creators and businesses using Audio Studio
          </p>
          <Link
            href="/register"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition shadow-lg"
          >
            Start Creating Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Mic2 className="h-6 w-6 text-blue-400" />
              <span className="text-xl font-bold text-white">Audio Studio</span>
            </div>
            <p className="text-sm">
              Professional AI audio platform for creators and businesses.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Product</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/features">Features</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
              <li><Link href="/api">API</Link></li>
              <li><Link href="/docs">Documentation</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about">About</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy">Privacy</Link></li>
              <li><Link href="/terms">Terms</Link></li>
              <li><Link href="/security">Security</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-gray-800 text-center text-sm">
          © 2024 Audio Studio. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
