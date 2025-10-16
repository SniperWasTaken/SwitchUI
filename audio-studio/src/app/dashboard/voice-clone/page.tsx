'use client'

import { useState, useRef, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import DashboardLayout from '@/components/DashboardLayout'
import { Wand2, Upload, Loader2, Play, Trash2 } from 'lucide-react'
import { toast } from 'sonner'

export default function VoiceClonePage() {
  const { status } = useSession()
  const router = useRouter()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [type, setType] = useState<'INSTANT' | 'PROFESSIONAL'>('INSTANT')
  const [language, setLanguage] = useState('en')
  const [files, setFiles] = useState<File[]>([])
  const [isCreating, setIsCreating] = useState(false)
  const [voiceClones, setVoiceClones] = useState<any[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (status === 'authenticated') {
      fetchVoiceClones()
    }
  }, [status])

  if (status === 'unauthenticated') {
    router.push('/login')
    return null
  }

  const fetchVoiceClones = async () => {
    try {
      const response = await fetch('/api/voice-clone')
      if (response.ok) {
        const data = await response.json()
        setVoiceClones(data.voiceClones)
      }
    } catch (error) {
      console.error('Failed to fetch voice clones:', error)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || [])
    const audioFiles = selectedFiles.filter((file) => file.type.startsWith('audio/'))

    if (audioFiles.length !== selectedFiles.length) {
      toast.error('Please select only audio files')
      return
    }

    const maxFiles = type === 'INSTANT' ? 1 : 10
    if (files.length + audioFiles.length > maxFiles) {
      toast.error(`Maximum ${maxFiles} files allowed for ${type.toLowerCase()} cloning`)
      return
    }

    setFiles([...files, ...audioFiles])
  }

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  const handleCreate = async () => {
    if (!name.trim()) {
      toast.error('Please enter a voice name')
      return
    }

    if (files.length === 0) {
      toast.error('Please upload at least one audio sample')
      return
    }

    setIsCreating(true)

    try {
      const formData = new FormData()
      formData.append('name', name)
      formData.append('description', description)
      formData.append('type', type)
      formData.append('language', language)

      files.forEach((file) => {
        formData.append('audio', file)
      })

      const response = await fetch('/api/voice-clone', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (response.ok) {
        toast.success(
          `Voice clone created! ${data.creditsUsed} credits used. ${
            type === 'PROFESSIONAL'
              ? 'Professional clones are reviewed manually and typically take 24-48 hours.'
              : 'Processing will complete in a few minutes.'
          }`
        )
        setName('')
        setDescription('')
        setFiles([])
        fetchVoiceClones()
      } else {
        toast.error(data.error || 'Failed to create voice clone')
      }
    } catch (error) {
      toast.error('An error occurred')
    } finally {
      setIsCreating(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center">
            <Wand2 className="mr-3 h-8 w-8 text-purple-600" />
            Voice Cloning
          </h1>
          <p className="text-gray-600 mt-2">
            Create custom AI voices from audio samples
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Creation form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Clone type */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Clone Type
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setType('INSTANT')}
                  className={`p-4 rounded-lg border-2 transition ${
                    type === 'INSTANT'
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <h3 className="font-semibold text-gray-900 mb-1">Instant</h3>
                  <p className="text-sm text-gray-600">
                    1 short audio sample
                  </p>
                  <p className="text-xs text-purple-600 mt-2">1,000 credits</p>
                </button>
                <button
                  onClick={() => setType('PROFESSIONAL')}
                  className={`p-4 rounded-lg border-2 transition ${
                    type === 'PROFESSIONAL'
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <h3 className="font-semibold text-gray-900 mb-1">Professional</h3>
                  <p className="text-sm text-gray-600">
                    Multiple samples, manual review
                  </p>
                  <p className="text-xs text-purple-600 mt-2">5,000 credits</p>
                </button>
              </div>
            </div>

            {/* Voice details */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Voice Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="My Custom Voice"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description (Optional)
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the voice characteristics..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Language
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                  <option value="it">Italian</option>
                </select>
              </div>
            </div>

            {/* Audio upload */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Audio Samples ({files.length}/{type === 'INSTANT' ? '1' : '10'})
              </label>

              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-purple-400 cursor-pointer transition"
              >
                <Upload className="h-10 w-10 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-900 font-medium mb-1">
                  Click to upload audio samples
                </p>
                <p className="text-sm text-gray-500">
                  {type === 'INSTANT'
                    ? 'Upload 1 clear audio sample (10-60 seconds)'
                    : 'Upload 1-10 audio samples (total 1-5 minutes)'}
                </p>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*"
                multiple={type === 'PROFESSIONAL'}
                onChange={handleFileChange}
                className="hidden"
              />

              {files.length > 0 && (
                <div className="mt-4 space-y-2">
                  {files.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <Play className="h-5 w-5 text-purple-600" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{file.name}</p>
                          <p className="text-xs text-gray-500">
                            {(file.size / (1024 * 1024)).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFile(index)}
                        className="p-1 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Create button */}
            <button
              onClick={handleCreate}
              disabled={isCreating || !name.trim() || files.length === 0}
              className="w-full bg-purple-600 text-white py-4 rounded-lg font-semibold hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isCreating ? (
                <>
                  <Loader2 className="animate-spin mr-2 h-5 w-5" />
                  Creating Voice Clone...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-5 w-5" />
                  Create Voice Clone
                </>
              )}
            </button>
          </div>

          {/* Guidelines */}
          <div className="space-y-6">
            <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
              <h3 className="font-semibold text-purple-900 mb-3">
                Best Practices
              </h3>
              <ul className="space-y-2 text-sm text-purple-800">
                <li>• Use clear, high-quality audio</li>
                <li>• Remove background noise</li>
                <li>• Speak naturally and expressively</li>
                <li>• Include varied intonations</li>
                <li>• Avoid music or sound effects</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-3">
                {type === 'INSTANT' ? 'Instant Cloning' : 'Professional Cloning'}
              </h3>
              <p className="text-sm text-gray-600">
                {type === 'INSTANT'
                  ? 'Quick voice clone from a single sample. Results in ~5 minutes. Best for simple use cases.'
                  : 'High-quality voice clone with manual review. Takes 24-48 hours. Includes advanced features and quality guarantee.'}
              </p>
            </div>
          </div>
        </div>

        {/* My Voice Clones */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">My Voice Clones</h2>
          {voiceClones.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {voiceClones.map((clone) => (
                <div
                  key={clone.id}
                  className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-900">{clone.name}</h3>
                      <span
                        className={`inline-block mt-1 px-2 py-1 text-xs rounded ${
                          clone.status === 'COMPLETED'
                            ? 'bg-green-100 text-green-700'
                            : clone.status === 'PROCESSING'
                            ? 'bg-blue-100 text-blue-700'
                            : clone.status === 'PENDING'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {clone.status}
                      </span>
                    </div>
                    <span className="text-xs text-gray-500">{clone.type}</span>
                  </div>
                  {clone.description && (
                    <p className="text-sm text-gray-600 mb-4">{clone.description}</p>
                  )}
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{clone.language}</span>
                    <span>{new Date(clone.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <Wand2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No voice clones yet</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
