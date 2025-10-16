'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Upload, Download, Play, Pause, FileText, Users, Clock } from 'lucide-react'

interface TranscriptionJob {
  id: string
  filename: string
  status: 'processing' | 'completed' | 'failed'
  duration: number
  language: string
  createdAt: string
  transcript?: string
  speakers?: number
}

export default function SpeechToText() {
  const { data: session, status } = useSession()
  const router = useRouter()
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [selectedLanguage, setSelectedLanguage] = useState('auto')
  const [enableDiarization, setEnableDiarization] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [transcriptionJobs, setTranscriptionJobs] = useState<TranscriptionJob[]>([
    {
      id: '1',
      filename: 'meeting-recording.mp3',
      status: 'completed',
      duration: 1800,
      language: 'en',
      createdAt: '2024-01-15',
      transcript: 'Hello everyone, welcome to today\'s meeting. We\'ll be discussing the quarterly results and upcoming projects...',
      speakers: 3
    },
    {
      id: '2',
      filename: 'interview.wav',
      status: 'processing',
      duration: 2400,
      language: 'en',
      createdAt: '2024-01-15'
    }
  ])

  useEffect(() => {
    if (status === 'loading') return
    if (!session) router.push('/auth/signin')
  }, [session, status, router])

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedFile(file)
    }
  }

  const handleTranscribe = async () => {
    if (!selectedFile) return

    setIsProcessing(true)
    try {
      // Mock API call for transcription
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      const newJob: TranscriptionJob = {
        id: Date.now().toString(),
        filename: selectedFile.name,
        status: 'processing',
        duration: 300, // Mock duration
        language: selectedLanguage === 'auto' ? 'en' : selectedLanguage,
        createdAt: new Date().toISOString().split('T')[0]
      }
      
      setTranscriptionJobs(prev => [newJob, ...prev])
      setSelectedFile(null)
      
      // Simulate completion after 10 seconds
      setTimeout(() => {
        setTranscriptionJobs(prev => 
          prev.map(job => 
            job.id === newJob.id 
              ? { 
                  ...job, 
                  status: 'completed' as const,
                  transcript: 'This is a sample transcription of the uploaded audio file. The actual transcription would contain the spoken content with proper punctuation and formatting.',
                  speakers: enableDiarization ? 2 : undefined
                }
              : job
          )
        )
      }, 10000)
      
      alert('Transcription started!')
    } catch (error) {
      alert('Failed to start transcription')
    } finally {
      setIsProcessing(false)
    }
  }

  const downloadTranscript = (job: TranscriptionJob) => {
    if (!job.transcript) return
    
    const blob = new Blob([job.transcript], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${job.filename}-transcript.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`
  }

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
              <h1 className="text-2xl font-bold text-gray-900">Speech-to-Text</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6">
        <Tabs defaultValue="upload" className="space-y-6">
          <TabsList>
            <TabsTrigger value="upload">New Transcription</TabsTrigger>
            <TabsTrigger value="history">Transcription History</TabsTrigger>
          </TabsList>

          <TabsContent value="upload" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Upload Section */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="h-5 w-5 mr-2 text-indigo-600" />
                    Upload Audio File
                  </CardTitle>
                  <CardDescription>
                    Upload your audio file to get an accurate transcription with timestamps
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    {selectedFile ? (
                      <div className="space-y-4">
                        <FileText className="h-12 w-12 mx-auto text-indigo-600" />
                        <div>
                          <p className="font-medium">{selectedFile.name}</p>
                          <p className="text-sm text-gray-600">
                            {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                          </p>
                        </div>
                        <Button variant="outline" onClick={() => setSelectedFile(null)}>
                          Remove File
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <Upload className="h-12 w-12 mx-auto text-gray-400" />
                        <div>
                          <p className="text-lg font-medium">Drop your audio file here</p>
                          <p className="text-sm text-gray-600">
                            Supports MP3, WAV, M4A, FLAC (max 500MB)
                          </p>
                        </div>
                        <input
                          type="file"
                          accept="audio/*"
                          onChange={handleFileUpload}
                          className="hidden"
                          id="audio-upload"
                        />
                        <Button asChild>
                          <label htmlFor="audio-upload" className="cursor-pointer">
                            Choose File
                          </label>
                        </Button>
                      </div>
                    )}
                  </div>

                  {selectedFile && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium mb-2 block">Language</label>
                          <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="auto">Auto-detect</SelectItem>
                              <SelectItem value="en">English</SelectItem>
                              <SelectItem value="es">Spanish</SelectItem>
                              <SelectItem value="fr">French</SelectItem>
                              <SelectItem value="de">German</SelectItem>
                              <SelectItem value="it">Italian</SelectItem>
                              <SelectItem value="pt">Portuguese</SelectItem>
                              <SelectItem value="ja">Japanese</SelectItem>
                              <SelectItem value="ko">Korean</SelectItem>
                              <SelectItem value="zh">Chinese</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex items-end">
                          <label className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              checked={enableDiarization}
                              onChange={(e) => setEnableDiarization(e.target.checked)}
                              className="rounded"
                            />
                            <span className="text-sm">Speaker Diarization</span>
                          </label>
                        </div>
                      </div>

                      <Button
                        onClick={handleTranscribe}
                        disabled={isProcessing}
                        className="w-full"
                        size="lg"
                      >
                        {isProcessing ? 'Starting Transcription...' : 'Start Transcription'}
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Features */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Features</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Clock className="h-5 w-5 text-indigo-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium">Timestamps</h4>
                      <p className="text-sm text-gray-600">
                        Precise word-level timestamps for easy navigation
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Users className="h-5 w-5 text-indigo-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium">Speaker Diarization</h4>
                      <p className="text-sm text-gray-600">
                        Identify and separate different speakers
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <FileText className="h-5 w-5 text-indigo-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium">Smart Formatting</h4>
                      <p className="text-sm text-gray-600">
                        Automatic punctuation and capitalization
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <h4 className="font-medium mb-2">Supported Formats</h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>• MP3, WAV, M4A, FLAC</p>
                      <p>• Up to 500MB file size</p>
                      <p>• 32+ languages supported</p>
                      <p>• 99%+ accuracy rate</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle>Transcription History</CardTitle>
                <CardDescription>
                  View and manage your previous transcriptions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transcriptionJobs.map((job) => (
                    <div key={job.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className={`w-3 h-3 rounded-full ${
                          job.status === 'completed' ? 'bg-green-500' :
                          job.status === 'processing' ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`} />
                        <div>
                          <h3 className="font-medium">{job.filename}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span>{formatDuration(job.duration)}</span>
                            <span>{job.language.toUpperCase()}</span>
                            {job.speakers && <span>{job.speakers} speakers</span>}
                            <span>Created {job.createdAt}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {job.status === 'completed' && (
                          <>
                            <Button variant="outline" size="sm">
                              <Play className="h-4 w-4 mr-2" />
                              View
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => downloadTranscript(job)}
                            >
                              <Download className="h-4 w-4 mr-2" />
                              Download
                            </Button>
                          </>
                        )}
                        {job.status === 'processing' && (
                          <span className="text-sm text-yellow-600">Processing...</span>
                        )}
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