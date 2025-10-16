'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Upload, Mic, Play, Trash2, Download, Clock, CheckCircle, AlertCircle } from 'lucide-react'

interface VoiceClone {
  id: string
  name: string
  type: 'instant' | 'professional'
  status: 'pending' | 'processing' | 'completed' | 'failed'
  sampleCount: number
  createdAt: string
}

export default function VoiceCloning() {
  const { data: session, status } = useSession()
  const router = useRouter()
  
  const [voiceName, setVoiceName] = useState('')
  const [description, setDescription] = useState('')
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [voiceClones, setVoiceClones] = useState<VoiceClone[]>([
    {
      id: '1',
      name: 'My Voice Clone',
      type: 'instant',
      status: 'completed',
      sampleCount: 1,
      createdAt: '2024-01-15'
    },
    {
      id: '2',
      name: 'Professional Narrator',
      type: 'professional',
      status: 'processing',
      sampleCount: 10,
      createdAt: '2024-01-14'
    }
  ])

  useEffect(() => {
    if (status === 'loading') return
    if (!session) router.push('/auth/signin')
  }, [session, status, router])

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setUploadedFiles(prev => [...prev, ...files])
  }

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const handleInstantClone = async () => {
    if (!voiceName.trim() || uploadedFiles.length === 0) return

    setIsUploading(true)
    try {
      // Mock API call for instant cloning
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      const newClone: VoiceClone = {
        id: Date.now().toString(),
        name: voiceName,
        type: 'instant',
        status: 'completed',
        sampleCount: uploadedFiles.length,
        createdAt: new Date().toISOString().split('T')[0]
      }
      
      setVoiceClones(prev => [newClone, ...prev])
      setVoiceName('')
      setDescription('')
      setUploadedFiles([])
      
      alert('Voice clone created successfully!')
    } catch (error) {
      alert('Failed to create voice clone')
    } finally {
      setIsUploading(false)
    }
  }

  const handleProfessionalClone = async () => {
    if (!voiceName.trim() || uploadedFiles.length < 5) return

    setIsUploading(true)
    try {
      // Mock API call for professional cloning
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const newClone: VoiceClone = {
        id: Date.now().toString(),
        name: voiceName,
        type: 'professional',
        status: 'processing',
        sampleCount: uploadedFiles.length,
        createdAt: new Date().toISOString().split('T')[0]
      }
      
      setVoiceClones(prev => [newClone, ...prev])
      setVoiceName('')
      setDescription('')
      setUploadedFiles([])
      
      alert('Professional voice clone training started!')
    } catch (error) {
      alert('Failed to start voice clone training')
    } finally {
      setIsUploading(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'processing':
        return <Clock className="h-5 w-5 text-yellow-500" />
      case 'failed':
        return <AlertCircle className="h-5 w-5 text-red-500" />
      default:
        return <Clock className="h-5 w-5 text-gray-500" />
    }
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
              <h1 className="text-2xl font-bold text-gray-900">Voice Cloning</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6">
        <Tabs defaultValue="create" className="space-y-6">
          <TabsList>
            <TabsTrigger value="create">Create Voice Clone</TabsTrigger>
            <TabsTrigger value="library">Voice Library</TabsTrigger>
          </TabsList>

          <TabsContent value="create" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Instant Voice Cloning */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Mic className="h-5 w-5 mr-2 text-indigo-600" />
                    Instant Voice Cloning
                  </CardTitle>
                  <CardDescription>
                    Clone a voice with just 1-3 audio samples. Quick and easy for basic use cases.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Voice Name</label>
                    <Input
                      placeholder="Enter voice name..."
                      value={voiceName}
                      onChange={(e) => setVoiceName(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Description (Optional)</label>
                    <Textarea
                      placeholder="Describe the voice characteristics..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="min-h-[80px]"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Audio Samples</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                      <p className="text-sm text-gray-600 mb-2">
                        Upload 1-3 high-quality audio samples (WAV, MP3)
                      </p>
                      <input
                        type="file"
                        accept="audio/*"
                        multiple
                        onChange={handleFileUpload}
                        className="hidden"
                        id="instant-upload"
                      />
                      <Button variant="outline" asChild>
                        <label htmlFor="instant-upload" className="cursor-pointer">
                          Choose Files
                        </label>
                      </Button>
                    </div>

                    {uploadedFiles.length > 0 && (
                      <div className="mt-4 space-y-2">
                        {uploadedFiles.map((file, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-gray-100 rounded">
                            <span className="text-sm">{file.name}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeFile(index)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <Button
                    onClick={handleInstantClone}
                    disabled={!voiceName.trim() || uploadedFiles.length === 0 || isUploading}
                    className="w-full"
                  >
                    {isUploading ? 'Creating Clone...' : 'Create Instant Clone'}
                  </Button>

                  <div className="text-xs text-gray-500">
                    <p>• Recommended: 10-30 seconds per sample</p>
                    <p>• Best quality: Clear speech, no background noise</p>
                    <p>• Processing time: ~30 seconds</p>
                  </div>
                </CardContent>
              </Card>

              {/* Professional Voice Cloning */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Mic className="h-5 w-5 mr-2 text-purple-600" />
                    Professional Voice Cloning
                  </CardTitle>
                  <CardDescription>
                    High-quality voice cloning with 5+ samples. Better accuracy and naturalness.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <h4 className="font-medium text-purple-900 mb-2">Creator Plan Required</h4>
                    <p className="text-sm text-purple-700">
                      Professional voice cloning requires a Creator plan or higher.
                    </p>
                    <Button variant="outline" size="sm" className="mt-2">
                      Upgrade Plan
                    </Button>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Voice Name</label>
                    <Input
                      placeholder="Enter voice name..."
                      disabled
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Audio Samples</label>
                    <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center opacity-50">
                      <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                      <p className="text-sm text-gray-600 mb-2">
                        Upload 5-20 diverse audio samples
                      </p>
                      <Button variant="outline" disabled>
                        Choose Files
                      </Button>
                    </div>
                  </div>

                  <Button disabled className="w-full">
                    Create Professional Clone
                  </Button>

                  <div className="text-xs text-gray-500">
                    <p>• Minimum: 5 samples of 30+ seconds each</p>
                    <p>• Recommended: 10-20 diverse samples</p>
                    <p>• Processing time: 2-4 hours</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="library">
            <Card>
              <CardHeader>
                <CardTitle>Your Voice Library</CardTitle>
                <CardDescription>
                  Manage your created voice clones
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {voiceClones.map((voice) => (
                    <div key={voice.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        {getStatusIcon(voice.status)}
                        <div>
                          <h3 className="font-medium">{voice.name}</h3>
                          <p className="text-sm text-gray-600">
                            {voice.type === 'instant' ? 'Instant Clone' : 'Professional Clone'} • 
                            {voice.sampleCount} samples • Created {voice.createdAt}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {voice.status === 'completed' && (
                          <>
                            <Button variant="outline" size="sm">
                              <Play className="h-4 w-4 mr-2" />
                              Test
                            </Button>
                            <Button variant="outline" size="sm">
                              Use in Studio
                            </Button>
                          </>
                        )}
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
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