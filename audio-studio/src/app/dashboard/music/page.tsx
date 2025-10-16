'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import DashboardLayout from '@/components/DashboardLayout'
import { Music, Sparkles, Loader2, Play, Download } from 'lucide-react'
import { toast } from 'sonner'

export default function MusicPage() {
  const { status } = useSession()
  const router = useRouter()
  const [prompt, setPrompt] = useState('')
  const [genre, setGenre] = useState('ambient')
  const [duration, setDuration] = useState(30)
  const [mood, setMood] = useState('upbeat')
  const [isGenerating, setIsGenerating] = useState(false)

  if (status === 'unauthenticated') {
    router.push('/login')
    return null
  }

  const genres = [
    'ambient',
    'cinematic',
    'electronic',
    'pop',
    'rock',
    'jazz',
    'classical',
    'hip-hop',
  ]

  const moods = [
    'upbeat',
    'calm',
    'energetic',
    'dramatic',
    'mysterious',
    'romantic',
    'suspenseful',
  ]

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please describe the music you want to generate')
      return
    }

    setIsGenerating(true)
    toast.info('Generating music. This may take a minute...')

    // Simulate generation
    setTimeout(() => {
      setIsGenerating(false)
      toast.success('Music generated successfully!')
    }, 5000)
  }

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center">
            <Music className="mr-3 h-8 w-8 text-orange-600" />
            Music & SFX
          </h1>
          <p className="text-gray-600 mt-2">
            Generate royalty-free music and sound effects for your projects
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Prompt */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Describe the music
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the music you want to generate... e.g., 'Upbeat electronic background music for a tech product demo'"
                rows={6}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none resize-none"
              />
            </div>

            {/* Generate button */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="w-full bg-orange-600 text-white py-4 rounded-lg font-semibold hover:bg-orange-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="animate-spin mr-2 h-5 w-5" />
                  Generating Music...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Generate Music
                </>
              )}
            </button>

            {/* Generated tracks */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-4">Generated Tracks</h3>
              <div className="space-y-3">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-medium text-gray-900">
                        Upbeat Electronic Background
                      </p>
                      <p className="text-sm text-gray-500">30 seconds • Electronic</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="flex-1 bg-orange-50 text-orange-600 py-2 rounded-lg hover:bg-orange-100 transition flex items-center justify-center text-sm">
                      <Play className="h-4 w-4 mr-2" />
                      Play
                    </button>
                    <button className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition flex items-center justify-center text-sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Settings sidebar */}
          <div className="space-y-6">
            {/* Genre */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Genre
              </label>
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none capitalize"
              >
                {genres.map((g) => (
                  <option key={g} value={g} className="capitalize">
                    {g}
                  </option>
                ))}
              </select>
            </div>

            {/* Mood */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Mood
              </label>
              <select
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none capitalize"
              >
                {moods.map((m) => (
                  <option key={m} value={m} className="capitalize">
                    {m}
                  </option>
                ))}
              </select>
            </div>

            {/* Duration */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Duration: {duration}s
              </label>
              <input
                type="range"
                min="10"
                max="120"
                step="10"
                value={duration}
                onChange={(e) => setDuration(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>10s</span>
                <span>120s</span>
              </div>
            </div>

            {/* Info */}
            <div className="bg-orange-50 rounded-xl p-6 border border-orange-200">
              <h4 className="font-semibold text-orange-900 mb-2">
                Royalty-Free License
              </h4>
              <p className="text-sm text-orange-800">
                Use generated music in your commercial projects, social media, and
                advertisements
              </p>
            </div>

            {/* Credit cost */}
            <div className="bg-orange-50 rounded-xl p-6 border border-orange-200">
              <h4 className="font-semibold text-orange-900 mb-2">Credit Usage</h4>
              <p className="text-sm text-orange-800">500 credits per generation</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
