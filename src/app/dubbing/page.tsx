'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/navigation/navbar'
import { LoadingSpinner } from '@/components/ui/loading-spinner'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  Upload, 
  Video, 
  Play, 
  Pause, 
  Square, 
  Settings, 
  Download,
  Scissors,
  Copy,
  Trash2,
  Mic,
  Volume2,
  Globe,
  Clock,
  CheckCircle
} from 'lucide-react'

export default function DubbingPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [uploadedVideo, setUploadedVideo] = useState<File | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  if (!session) {
    router.push('/auth/signin')
    return null
  }

  const handleVideoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setUploadedVideo(file)
    }
  }

  const handleStartDubbing = async () => {
    if (!uploadedVideo) return

    setIsProcessing(true)
    setProgress(0)

    // Simulate processing
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsProcessing(false)
          return 100
        }
        return prev + 10
      })
    }, 500)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dubbing Studio</h1>
          <p className="text-gray-600">
            Automatically dub your videos with AI voices and perfect lip-sync technology.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Upload & Settings */}
          <div className="lg:col-span-1 space-y-6">
            {/* Video Upload */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Upload className="w-5 h-5" />
                  <span>Upload Video</span>
                </CardTitle>
                <CardDescription>
                  Upload your video file to start the dubbing process
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Video className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">
                      Drag and drop your video here, or click to browse
                    </p>
                    <Input
                      type="file"
                      accept="video/*"
                      onChange={handleVideoUpload}
                      className="hidden"
                      id="video-upload"
                    />
                    <Button asChild>
                      <label htmlFor="video-upload" className="cursor-pointer">
                        Choose Video File
                      </label>
                    </Button>
                  </div>
                  {uploadedVideo && (
                    <div className="mt-4 p-3 bg-green-50 rounded-lg">
                      <p className="text-sm text-green-800">
                        ✓ {uploadedVideo.name} uploaded successfully
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Voice Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Mic className="w-5 h-5" />
                  <span>Voice Settings</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Voice
                  </label>
                  <select className="w-full p-2 border border-gray-300 rounded-md text-sm">
                    <option>Sarah (Female, English)</option>
                    <option>Marcus (Male, English)</option>
                    <option>Emma (Female, British)</option>
                    <option>David (Male, American)</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Language
                  </label>
                  <select className="w-full p-2 border border-gray-300 rounded-md text-sm">
                    <option>English (US)</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                    <option>Italian</option>
                    <option>Portuguese</option>
                    <option>Chinese</option>
                    <option>Japanese</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Speed
                  </label>
                  <input
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.1"
                    defaultValue="1"
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>0.5x</span>
                    <span>1.0x</span>
                    <span>2.0x</span>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Volume
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    defaultValue="80"
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>0%</span>
                    <span>80%</span>
                    <span>100%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Advanced Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="w-5 h-5" />
                  <span>Advanced Settings</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="lip-sync" defaultChecked />
                  <label htmlFor="lip-sync" className="text-sm text-gray-700">
                    Enable lip-sync
                  </label>
                </div>

                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="background-music" />
                  <label htmlFor="background-music" className="text-sm text-gray-700">
                    Preserve background music
                  </label>
                </div>

                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="subtitle-generation" defaultChecked />
                  <label htmlFor="subtitle-generation" className="text-sm text-gray-700">
                    Generate subtitles
                  </label>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Output Quality
                  </label>
                  <select className="w-full p-2 border border-gray-300 rounded-md text-sm">
                    <option>High (1080p)</option>
                    <option>Medium (720p)</option>
                    <option>Low (480p)</option>
                  </select>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Preview & Timeline */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Preview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Play className="w-5 h-5" />
                  <span>Video Preview</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
                  {uploadedVideo ? (
                    <div className="text-center">
                      <Video className="w-16 h-16 text-white mx-auto mb-4" />
                      <p className="text-white text-lg mb-2">{uploadedVideo.name}</p>
                      <p className="text-gray-400 text-sm">
                        {(uploadedVideo.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  ) : (
                    <div className="text-center text-gray-400">
                      <Video className="w-16 h-16 mx-auto mb-4" />
                      <p>Upload a video to preview</p>
                    </div>
                  )}
                </div>

                {/* Video Controls */}
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center space-x-2">
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      <Play className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Pause className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Square className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      0:00 / 0:00
                    </span>
                    <span className="flex items-center">
                      <Volume2 className="w-4 h-4 mr-1" />
                      80%
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Processing Status */}
            {isProcessing && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                    <span>Processing Video</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Processing...</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>Video uploaded</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                        <span>Analyzing audio tracks</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border border-gray-300 rounded-full" />
                        <span>Generating voice</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border border-gray-300 rounded-full" />
                        <span>Syncing lips</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border border-gray-300 rounded-full" />
                        <span>Rendering final video</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Scissors className="w-5 h-5" />
                  <span>Timeline</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Video Track */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Video className="w-4 h-4 text-gray-500" />
                      <span className="text-sm font-medium text-gray-700">Original Video</span>
                    </div>
                    <div className="h-12 bg-gray-100 rounded border-2 border-dashed border-gray-300 flex items-center justify-center">
                      <span className="text-sm text-gray-500">Video track will appear here</span>
                    </div>
                  </div>

                  {/* Audio Track */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Mic className="w-4 h-4 text-gray-500" />
                      <span className="text-sm font-medium text-gray-700">Generated Audio</span>
                    </div>
                    <div className="h-12 bg-gray-100 rounded border-2 border-dashed border-gray-300 flex items-center justify-center">
                      <span className="text-sm text-gray-500">Audio track will appear here</span>
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="flex items-center space-x-2">
                      <Button size="sm" variant="outline">
                        <Scissors className="w-4 h-4 mr-2" />
                        Split
                      </Button>
                      <Button size="sm" variant="outline">
                        <Copy className="w-4 h-4 mr-2" />
                        Copy
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </Button>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button 
                        size="sm" 
                        className="bg-blue-600 hover:bg-blue-700"
                        onClick={handleStartDubbing}
                        disabled={!uploadedVideo || isProcessing}
                      >
                        {isProcessing ? 'Processing...' : 'Start Dubbing'}
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4 mr-2" />
                        Export
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}