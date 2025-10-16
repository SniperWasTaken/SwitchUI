'use client'

import { useState, useRef } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import DashboardLayout from '@/components/DashboardLayout'
import { Mic2, Play, Download, Loader2, Volume2 } from 'lucide-react'
import { toast } from 'sonner'

export default function TTSPage() {
  const { status } = useSession()
  const router = useRouter()
  const [text, setText] = useState('')
  const [voice, setVoice] = useState('alloy')
  const [language, setLanguage] = useState('en')
  const [speed, setSpeed] = useState(1.0)
  const [pitch, setPitch] = useState(1.0)
  const [isGenerating, setIsGenerating] = useState(false)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement>(null)

  if (status === 'unauthenticated') {
    router.push('/login')
    return null
  }

  const voices = [
    { id: 'alloy', name: 'Alloy', description: 'Neutral, balanced voice' },
    { id: 'echo', name: 'Echo', description: 'Male, authoritative' },
    { id: 'fable', name: 'Fable', name: 'Female, warm and friendly' },
    { id: 'onyx', name: 'Onyx', description: 'Male, deep and resonant' },
    { id: 'nova', name: 'Nova', description: 'Female, energetic' },
    { id: 'shimmer', name: 'Shimmer', description: 'Female, soft and gentle' },
  ]

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'it', name: 'Italian' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'ja', name: 'Japanese' },
    { code: 'ko', name: 'Korean' },
    { code: 'zh', name: 'Chinese' },
    { code: 'ar', name: 'Arabic' },
    { code: 'hi', name: 'Hindi' },
    { code: 'ru', name: 'Russian' },
  ]

  const handleGenerate = async () => {
    if (!text.trim()) {
      toast.error('Please enter some text')
      return
    }

    setIsGenerating(true)

    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          voice,
          language,
          speed,
          pitch,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setAudioUrl(data.audioUrl)
        toast.success(`Audio generated! ${data.creditsUsed} credits used`)
      } else {
        toast.error(data.error || 'Failed to generate audio')
      }
    } catch (error) {
      toast.error('An error occurred')
    } finally {
      setIsGenerating(false)
    }
  }

  const handlePlay = () => {
    if (audioRef.current) {
      audioRef.current.play()
    }
  }

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center">
            <Mic2 className="mr-3 h-8 w-8 text-blue-600" />
            Text-to-Speech
          </h1>
          <p className="text-gray-600 mt-2">
            Generate natural-sounding speech from text in 32+ languages
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main editor */}
          <div className="lg:col-span-2 space-y-6">
            {/* Text input */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Text to convert
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter the text you want to convert to speech..."
                rows={10}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
              />
              <div className="flex items-center justify-between mt-2">
                <span className="text-sm text-gray-500">
                  {text.length} characters
                </span>
                <span className="text-sm text-gray-500">
                  ~{Math.ceil((text.length / 1000) * 100)} credits
                </span>
              </div>
            </div>

            {/* Generate button */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !text.trim()}
              className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="animate-spin mr-2 h-5 w-5" />
                  Generating...
                </>
              ) : (
                <>
                  <Volume2 className="mr-2 h-5 w-5" />
                  Generate Speech
                </>
              )}
            </button>

            {/* Audio player */}
            {audioUrl && (
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4">Generated Audio</h3>
                <audio ref={audioRef} src={audioUrl} controls className="w-full mb-4" />
                <div className="flex space-x-3">
                  <button
                    onClick={handlePlay}
                    className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-100 transition flex items-center justify-center"
                  >
                    <Play className="h-5 w-5 mr-2" />
                    Play
                  </button>
                  <button
                    onClick={() => window.open(audioUrl, '_blank')}
                    className="flex-1 bg-gray-50 text-gray-700 py-2 rounded-lg hover:bg-gray-100 transition flex items-center justify-center"
                  >
                    <Download className="h-5 w-5 mr-2" />
                    Download
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Settings sidebar */}
          <div className="space-y-6">
            {/* Voice selection */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Voice
              </label>
              <div className="space-y-2">
                {voices.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setVoice(v.id)}
                    className={`w-full text-left p-3 rounded-lg border transition ${
                      voice === v.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-medium text-gray-900">{v.name}</div>
                    <div className="text-xs text-gray-500 mt-1">{v.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Language */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Speed */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Speed: {speed.toFixed(1)}x
              </label>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={speed}
                onChange={(e) => setSpeed(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0.5x</span>
                <span>2.0x</span>
              </div>
            </div>

            {/* Pitch */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Pitch: {pitch.toFixed(1)}x
              </label>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={pitch}
                onChange={(e) => setPitch(parseFloat(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0.5x</span>
                <span>2.0x</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
