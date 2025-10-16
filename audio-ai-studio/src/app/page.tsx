import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Mic, Volume2, Zap, Globe, Shield, Headphones } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Headphones className="h-8 w-8 text-indigo-600" />
            <span className="text-2xl font-bold text-gray-900">Audio AI Studio</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="#features" className="text-gray-600 hover:text-gray-900">Features</Link>
            <Link href="#pricing" className="text-gray-600 hover:text-gray-900">Pricing</Link>
            <Link href="#api" className="text-gray-600 hover:text-gray-900">API</Link>
          </nav>
          <div className="flex items-center space-x-4">
            <Link href="/auth/signin">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/auth/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Ultra-Realistic AI Voice
            <span className="text-indigo-600"> Generation</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Create professional-quality voiceovers, clone voices instantly, and build conversational AI 
            with our advanced audio AI platform. Supporting 32+ languages with human-like quality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/signup">
              <Button size="lg" className="text-lg px-8 py-4">
                Start Free Trial
              </Button>
            </Link>
            <Link href="/demo">
              <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                Try Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Powerful Audio AI Features
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
              <Volume2 className="h-12 w-12 text-indigo-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Text-to-Speech</h3>
              <p className="text-gray-600">
                Generate ultra-realistic speech in 32+ languages with adjustable prosody, speed, and pitch.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
              <Mic className="h-12 w-12 text-indigo-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Voice Cloning</h3>
              <p className="text-gray-600">
                Clone any voice instantly with short samples or create professional clones with multi-sample training.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
              <Zap className="h-12 w-12 text-indigo-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Studio Editor</h3>
              <p className="text-gray-600">
                Professional multi-track editor with timeline, version history, and batch processing capabilities.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
              <Globe className="h-12 w-12 text-indigo-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Dubbing Studio</h3>
              <p className="text-gray-600">
                Automated lip-sync dubbing with video upload, subtitle import, and per-segment voice assignment.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
              <Shield className="h-12 w-12 text-indigo-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Speech-to-Text</h3>
              <p className="text-gray-600">
                High-accuracy transcription with punctuation, speaker diarization, and downloadable transcripts.
              </p>
            </div>
            <div className="p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
              <Headphones className="h-12 w-12 text-indigo-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Conversational AI</h3>
              <p className="text-gray-600">
                Voice-based chatbots with persistent context and easy website integration via webchat widget.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Simple, Transparent Pricing
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="text-2xl font-bold mb-2">Free</h3>
              <p className="text-3xl font-bold text-indigo-600 mb-4">$0<span className="text-sm text-gray-500">/month</span></p>
              <ul className="space-y-2 mb-6">
                <li>✓ 10k credits/month</li>
                <li>✓ TTS & STT</li>
                <li>✓ Studio access</li>
                <li>✓ API access</li>
              </ul>
              <Button className="w-full">Get Started</Button>
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="text-2xl font-bold mb-2">Starter</h3>
              <p className="text-3xl font-bold text-indigo-600 mb-4">$5<span className="text-sm text-gray-500">/month</span></p>
              <ul className="space-y-2 mb-6">
                <li>✓ 30k credits/month</li>
                <li>✓ Commercial license</li>
                <li>✓ Instant voice cloning</li>
                <li>✓ Dubbing Studio</li>
              </ul>
              <Button className="w-full">Choose Plan</Button>
            </div>
            <div className="bg-white p-6 rounded-lg border-2 border-indigo-500 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-indigo-500 text-white px-3 py-1 rounded-full text-sm">
                Popular
              </div>
              <h3 className="text-2xl font-bold mb-2">Creator</h3>
              <p className="text-3xl font-bold text-indigo-600 mb-4">$11<span className="text-sm text-gray-500">/month</span></p>
              <ul className="space-y-2 mb-6">
                <li>✓ 100k credits/month</li>
                <li>✓ Professional cloning</li>
                <li>✓ Higher quality audio</li>
                <li>✓ Usage-based billing</li>
              </ul>
              <Button className="w-full">Choose Plan</Button>
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="text-2xl font-bold mb-2">Pro</h3>
              <p className="text-3xl font-bold text-indigo-600 mb-4">$99<span className="text-sm text-gray-500">/month</span></p>
              <ul className="space-y-2 mb-6">
                <li>✓ 500k credits/month</li>
                <li>✓ 44.1kHz PCM output</li>
                <li>✓ Higher concurrency</li>
                <li>✓ Priority support</li>
              </ul>
              <Button className="w-full">Choose Plan</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Headphones className="h-6 w-6" />
                <span className="text-xl font-bold">Audio AI Studio</span>
              </div>
              <p className="text-gray-400">
                Professional AI voice generation platform for creators and businesses.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-white">Features</Link></li>
                <li><Link href="#" className="hover:text-white">Pricing</Link></li>
                <li><Link href="#" className="hover:text-white">API</Link></li>
                <li><Link href="#" className="hover:text-white">Documentation</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-white">About</Link></li>
                <li><Link href="#" className="hover:text-white">Blog</Link></li>
                <li><Link href="#" className="hover:text-white">Careers</Link></li>
                <li><Link href="#" className="hover:text-white">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-white">Privacy</Link></li>
                <li><Link href="#" className="hover:text-white">Terms</Link></li>
                <li><Link href="#" className="hover:text-white">Security</Link></li>
                <li><Link href="#" className="hover:text-white">Compliance</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Audio AI Studio. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}