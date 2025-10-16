'use client'

import { useState, useRef } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import DashboardLayout from '@/components/DashboardLayout'
import { FileText, Upload, Loader2, Download, Copy, CheckCircle } from 'lucide-react'
import { toast } from 'sonner'

export default function STTPage() {
  const { status } = useSession()
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)
  const [language, setLanguage] = useState('en')
  const [enableDiarization, setEnableDiarization] = useState(false)
  const [isTranscribing, setIsTranscribing] = useState(false)
  const [transcription, setTranscription] = useState<any>(null)
  const [copied, setCopied] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  if (status === 'unauthenticated') {
    router.push('/login')
    return null
  }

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
  ]

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      // Check file type
      if (!selectedFile.type.startsWith('audio/')) {
        toast.error('Please select an audio file')
        return
      }
      // Check file size (max 100MB)
      if (selectedFile.size > 100 * 1024 * 1024) {
        toast.error('File size must be less than 100MB')
        return
      }
      setFile(selectedFile)
    }
  }

  const handleTranscribe = async () => {
    if (!file) {
      toast.error('Please select an audio file')
      return
    }

    setIsTranscribing(true)

    try {
      const formData = new FormData()
      formData.append('audio', file)
      formData.append('language', language)
      formData.append('diarization', enableDiarization.toString())

      const response = await fetch('/api/stt', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (response.ok) {
        setTranscription(data)
        toast.success(`Transcription complete! ${data.creditsUsed} credits used`)
      } else {
        toast.error(data.error || 'Failed to transcribe audio')
      }
    } catch (error) {
      toast.error('An error occurred')
    } finally {
      setIsTranscribing(false)
    }
  }

  const handleCopy = () => {
    if (transcription?.text) {
      navigator.clipboard.writeText(transcription.text)
      setCopied(true)
      toast.success('Copied to clipboard')
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleDownload = () => {
    if (transcription?.text) {
      const blob = new Blob([transcription.text], { type: 'text/plain' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'transcription.txt'
      a.click()
      URL.revokeObjectURL(url)
    }
  }

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center">
            <FileText className="mr-3 h-8 w-8 text-green-600" />
            Speech-to-Text
          </h1>
          <p className="text-gray-600 mt-2">
            High-accuracy transcription with speaker diarization and timestamps
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Upload section */}
          <div className="lg:col-span-2 space-y-6">
            {/* File upload */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Audio File
              </label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-blue-400 cursor-pointer transition"
              >
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                {file ? (
                  <div>
                    <p className="text-gray-900 font-medium">{file.name}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {(file.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>
                ) : (
                  <div>
                    <p className="text-gray-900 font-medium mb-1">
                      Click to upload audio file
                    </p>
                    <p className="text-sm text-gray-500">
                      MP3, WAV, M4A up to 100MB
                    </p>
                  </div>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            {/* Transcribe button */}
            <button
              onClick={handleTranscribe}
              disabled={isTranscribing || !file}
              className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isTranscribing ? (
                <>
                  <Loader2 className="animate-spin mr-2 h-5 w-5" />
                  Transcribing...
                </>
              ) : (
                <>
                  <FileText className="mr-2 h-5 w-5" />
                  Transcribe Audio
                </>
              )}
            </button>

            {/* Transcription result */}
            {transcription && (
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">Transcription</h3>
                  <div className="flex space-x-2">
                    <button
                      onClick={handleCopy}
                      className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
                    >
                      {copied ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <Copy className="h-5 w-5" />
                      )}
                    </button>
                    <button
                      onClick={handleDownload}
                      className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
                    >
                      <Download className="h-5 w-5" />
                    </button>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 max-h-96 overflow-y-auto">
                  <p className="text-gray-900 whitespace-pre-wrap">{transcription.text}</p>
                </div>

                {/* Segments with timestamps */}
                {transcription.segments && (
                  <div className="mt-6">
                    <h4 className="font-semibold text-gray-900 mb-3">
                      Segments with Timestamps
                    </h4>
                    <div className="space-y-3">
                      {transcription.segments.map((segment: any, index: number) => (
                        <div
                          key={index}
                          className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-blue-600">
                              {segment.start.toFixed(1)}s - {segment.end.toFixed(1)}s
                            </span>
                            {segment.speaker && (
                              <span className="text-sm text-gray-600">{segment.speaker}</span>
                            )}
                          </div>
                          <p className="text-gray-900">{segment.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Settings sidebar */}
          <div className="space-y-6">
            {/* Language */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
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
                  checked={enableDiarization}
                  onChange={(e) => setEnableDiarization(e.target.checked)}
                  className="mt-1 rounded border-gray-300 text-green-600 focus:ring-green-500"
                />
                <div className="ml-3">
                  <span className="text-gray-900 font-medium">
                    Speaker Diarization
                  </span>
                  <p className="text-sm text-gray-500 mt-1">
                    Identify and separate different speakers
                  </p>
                </div>
              </label>
            </div>

            {/* Info */}
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-2">Credit Usage</h4>
              <p className="text-sm text-blue-800">
                ~60 credits per minute of audio
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
