'use client'

import { useState, useRef } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import DashboardLayout from '@/components/DashboardLayout'
import { Video, Upload, Loader2, Play, Download } from 'lucide-react'
import { toast } from 'sonner'

export default function DubbingPage() {
  const { status } = useSession()
  const router = useRouter()
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [subtitleFile, setSubtitleFile] = useState<File | null>(null)
  const [targetLanguage, setTargetLanguage] = useState('es')
  const [voice, setVoice] = useState('alloy')
  const [enableLipSync, setEnableLipSync] = useState(true)
  const [isDubbing, setIsDubbing] = useState(false)
  const videoInputRef = useRef<HTMLInputElement>(null)
  const subtitleInputRef = useRef<HTMLInputElement>(null)

  if (status === 'unauthenticated') {
    router.push('/login')
    return null
  }

  const languages = [
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'it', name: 'Italian' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'ja', name: 'Japanese' },
    { code: 'ko', name: 'Korean' },
    { code: 'zh', name: 'Chinese' },
  ]

  const voices = [
    { id: 'alloy', name: 'Alloy' },
    { id: 'echo', name: 'Echo' },
    { id: 'fable', name: 'Fable' },
    { id: 'nova', name: 'Nova' },
  ]

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (!file.type.startsWith('video/')) {
        toast.error('Please select a video file')
        return
      }
      setVideoFile(file)
    }
  }

  const handleSubtitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSubtitleFile(file)
    }
  }

  const handleDub = async () => {
    if (!videoFile) {
      toast.error('Please upload a video file')
      return
    }

    setIsDubbing(true)
    toast.info('Dubbing in progress. This may take several minutes...')

    // Simulate dubbing process
    setTimeout(() => {
      setIsDubbing(false)
      toast.success('Video dubbed successfully!')
    }, 5000)
  }

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center">
            <Video className="mr-3 h-8 w-8 text-pink-600" />
            Dubbing Studio
          </h1>
          <p className="text-gray-600 mt-2">
            Automated lip-sync dubbing with AI voice translation
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video upload */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Video File
              </label>
              <div
                onClick={() => videoInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-pink-400 cursor-pointer transition"
              >
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                {videoFile ? (
                  <div>
                    <p className="text-gray-900 font-medium">{videoFile.name}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {(videoFile.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>
                ) : (
                  <div>
                    <p className="text-gray-900 font-medium mb-1">
                      Click to upload video
                    </p>
                    <p className="text-sm text-gray-500">
                      MP4, MOV, AVI up to 500MB
                    </p>
                  </div>
                )}
              </div>
              <input
                ref={videoInputRef}
                type="file"
                accept="video/*"
                onChange={handleVideoChange}
                className="hidden"
              />
            </div>

            {/* Subtitle upload (optional) */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Subtitle File (Optional)
              </label>
              <div
                onClick={() => subtitleInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-pink-400 cursor-pointer transition"
              >
                <Upload className="h-8 w-8 text-gray-400 mx-auto mb-3" />
                {subtitleFile ? (
                  <p className="text-gray-900 font-medium">{subtitleFile.name}</p>
                ) : (
                  <div>
                    <p className="text-gray-900 font-medium mb-1">
                      Upload subtitle file
                    </p>
                    <p className="text-sm text-gray-500">SRT or VTT format</p>
                  </div>
                )}
              </div>
              <input
                ref={subtitleInputRef}
                type="file"
                accept=".srt,.vtt"
                onChange={handleSubtitleChange}
                className="hidden"
              />
            </div>

            {/* Start dubbing button */}
            <button
              onClick={handleDub}
              disabled={isDubbing || !videoFile}
              className="w-full bg-pink-600 text-white py-4 rounded-lg font-semibold hover:bg-pink-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isDubbing ? (
                <>
                  <Loader2 className="animate-spin mr-2 h-5 w-5" />
                  Dubbing Video...
                </>
              ) : (
                <>
                  <Video className="mr-2 h-5 w-5" />
                  Start Dubbing
                </>
              )}
            </button>
          </div>

          {/* Settings sidebar */}
          <div className="space-y-6">
            {/* Target language */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Target Language
              </label>
              <select
                value={targetLanguage}
                onChange={(e) => setTargetLanguage(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Voice */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Dubbing Voice
              </label>
              <select
                value={voice}
                onChange={(e) => setVoice(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
              >
                {voices.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Options */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Options
              </label>
              <label className="flex items-start">
                <input
                  type="checkbox"
                  checked={enableLipSync}
                  onChange={(e) => setEnableLipSync(e.target.checked)}
                  className="mt-1 rounded border-gray-300 text-pink-600 focus:ring-pink-500"
                />
                <div className="ml-3">
                  <span className="text-gray-900 font-medium">
                    Lip-Sync Technology
                  </span>
                  <p className="text-sm text-gray-500 mt-1">
                    Automatically adjust lip movements to match dubbed audio
                  </p>
                </div>
              </label>
            </div>

            {/* Credit info */}
            <div className="bg-pink-50 rounded-xl p-6 border border-pink-200">
              <h4 className="font-semibold text-pink-900 mb-2">
                Credit Usage
              </h4>
              <p className="text-sm text-pink-800">
                ~200 credits per minute of video
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
