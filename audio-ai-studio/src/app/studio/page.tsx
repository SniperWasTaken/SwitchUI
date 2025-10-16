'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Play, Pause, Download, Save, Volume2, Mic, Settings } from 'lucide-react'

const PRESET_VOICES = [
  { id: 'sarah', name: 'Sarah', gender: 'female', accent: 'American', description: 'Warm, professional female voice' },
  { id: 'david', name: 'David', gender: 'male', accent: 'British', description: 'Clear, authoritative male voice' },
  { id: 'maria', name: 'Maria', gender: 'female', accent: 'Spanish', description: 'Friendly, energetic female voice' },
  { id: 'james', name: 'James', gender: 'male', accent: 'Australian', description: 'Casual, friendly male voice' },
  { id: 'yuki', name: 'Yuki', gender: 'female', accent: 'Japanese', description: 'Gentle, precise female voice' },
]

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'zh', name: 'Chinese' },
]

export default function Studio() {
  const { data: session, status } = useSession()
  const router = useRouter()
  
  const [text, setText] = useState('')
  const [selectedVoice, setSelectedVoice] = useState('sarah')
  const [selectedLanguage, setSelectedLanguage] = useState('en')
  const [speed, setSpeed] = useState([1.0])
  const [pitch, setPitch] = useState([1.0])
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedAudio, setGeneratedAudio] = useState<string | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [credits, setCredits] = useState(10000)

  useEffect(() => {
    if (status === 'loading') return
    if (!session) router.push('/auth/signin')
  }, [session, status, router])

  const handleGenerate = async () => {
    if (!text.trim()) return

    setIsGenerating(true)
    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          voiceId: selectedVoice,
          settings: {
            language: selectedLanguage,
            speed: speed[0],
            pitch: pitch[0]
          }
        }),
      })

      if (response.ok) {
        const result = await response.json()
        setGeneratedAudio(result.audioUrl)
        setCredits(result.remainingCredits)
      } else {
        const error = await response.json()
        alert(error.error || 'Failed to generate audio')
      }
    } catch (error) {
      console.error('Generation error:', error)
      alert('Failed to generate audio')
    } finally {
      setIsGenerating(false)
    }
  }

  const creditsNeeded = Math.ceil(text.length / 10)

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
              <h1 className="text-2xl font-bold text-gray-900">TTS Studio</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Credits: {credits.toLocaleString()}
              </span>
              <Button variant="outline">
                <Save className="h-4 w-4 mr-2" />
                Save Project
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Main Content */}
        <div className="flex-1 p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
            {/* Text Input */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Volume2 className="h-5 w-5 mr-2" />
                  Text Input
                </CardTitle>
                <CardDescription>
                  Enter the text you want to convert to speech
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Enter your text here... You can use SSML tags for advanced control."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="min-h-[300px] resize-none"
                />
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>{text.length} characters</span>
                  <span>Credits needed: {creditsNeeded}</span>
                </div>
                <Button 
                  onClick={handleGenerate} 
                  disabled={!text.trim() || isGenerating || credits < creditsNeeded}
                  className="w-full"
                  size="lg"
                >
                  {isGenerating ? 'Generating...' : 'Generate Speech'}
                </Button>
              </CardContent>
            </Card>

            {/* Audio Output */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Mic className="h-5 w-5 mr-2" />
                  Generated Audio
                </CardTitle>
                <CardDescription>
                  Your generated speech will appear here
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {generatedAudio ? (
                  <div className="space-y-4">
                    <div className="bg-gray-100 p-4 rounded-lg">
                      <audio controls className="w-full">
                        <source src={generatedAudio} type="audio/mpeg" />
                        Your browser does not support the audio element.
                      </audio>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" className="flex-1">
                        <Play className="h-4 w-4 mr-2" />
                        Play
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-[300px] bg-gray-100 rounded-lg">
                    <div className="text-center text-gray-500">
                      <Volume2 className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No audio generated yet</p>
                      <p className="text-sm">Enter text and click "Generate Speech"</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-80 bg-white border-l p-6 space-y-6">
          {/* Voice Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Voice Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Voice</label>
                <Select value={selectedVoice} onValueChange={setSelectedVoice}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PRESET_VOICES.map((voice) => (
                      <SelectItem key={voice.id} value={voice.id}>
                        <div>
                          <div className="font-medium">{voice.name}</div>
                          <div className="text-xs text-gray-500">{voice.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Language</label>
                <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {LANGUAGES.map((lang) => (
                      <SelectItem key={lang.code} value={lang.code}>
                        {lang.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Speed: {speed[0].toFixed(1)}x
                </label>
                <Slider
                  value={speed}
                  onValueChange={setSpeed}
                  min={0.5}
                  max={2.0}
                  step={0.1}
                  className="w-full"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Pitch: {pitch[0].toFixed(1)}x
                </label>
                <Slider
                  value={pitch}
                  onValueChange={setPitch}
                  min={0.5}
                  max={2.0}
                  step={0.1}
                  className="w-full"
                />
              </div>
            </CardContent>
          </Card>

          {/* Advanced Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Settings className="h-4 w-4 mr-2" />
                Advanced
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Output Format</label>
                <Select defaultValue="mp3">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mp3">MP3 (128 kbps)</SelectItem>
                    <SelectItem value="wav">WAV (44.1 kHz)</SelectItem>
                    <SelectItem value="pcm">PCM (Uncompressed)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Sample Rate</label>
                <Select defaultValue="44100">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="22050">22.05 kHz</SelectItem>
                    <SelectItem value="44100">44.1 kHz</SelectItem>
                    <SelectItem value="48000">48 kHz</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}