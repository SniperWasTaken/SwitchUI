'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { 
  Search, 
  Play, 
  Pause, 
  Star, 
  Mic, 
  Volume2, 
  Filter,
  Grid,
  List,
  Heart,
  Download
} from 'lucide-react'

interface VoiceSelectorProps {
  selectedVoice: string | null
  onVoiceSelect: (voiceId: string) => void
}

export function VoiceSelector({ selectedVoice, onVoiceSelect }: VoiceSelectorProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [playingVoice, setPlayingVoice] = useState<string | null>(null)
  const [filter, setFilter] = useState('all')

  const voices = [
    {
      id: '1',
      name: 'Sarah',
      description: 'Professional female voice, warm and friendly',
      language: 'English (US)',
      gender: 'Female',
      age: 'Young Adult',
      category: 'Professional',
      accent: 'American',
      isPremium: false,
      isFavorite: true,
      sampleText: 'Hello, this is Sarah. I have a warm, professional voice perfect for business presentations.',
      duration: '0:08'
    },
    {
      id: '2',
      name: 'Marcus',
      description: 'Deep male voice, authoritative and confident',
      language: 'English (US)',
      gender: 'Male',
      age: 'Middle-aged',
      category: 'Professional',
      accent: 'American',
      isPremium: false,
      isFavorite: false,
      sampleText: 'Welcome to our presentation. I am Marcus, and I will guide you through today\'s agenda.',
      duration: '0:10'
    },
    {
      id: '3',
      name: 'Emma',
      description: 'Energetic female voice, perfect for marketing',
      language: 'English (UK)',
      gender: 'Female',
      age: 'Young Adult',
      category: 'Marketing',
      accent: 'British',
      isPremium: true,
      isFavorite: false,
      sampleText: 'Discover amazing products that will transform your life! Don\'t miss out on this incredible opportunity.',
      duration: '0:12'
    },
    {
      id: '4',
      name: 'David',
      description: 'Calm male voice, ideal for meditation and relaxation',
      language: 'English (US)',
      gender: 'Male',
      age: 'Adult',
      category: 'Wellness',
      accent: 'American',
      isPremium: false,
      isFavorite: true,
      sampleText: 'Take a deep breath and let your mind settle into a peaceful state of relaxation.',
      duration: '0:11'
    },
    {
      id: '5',
      name: 'Sofia',
      description: 'Passionate female voice, great for storytelling',
      language: 'Spanish',
      gender: 'Female',
      age: 'Young Adult',
      category: 'Creative',
      accent: 'Mexican',
      isPremium: true,
      isFavorite: false,
      sampleText: 'Había una vez, en un pueblo muy lejano, una historia que cambiaría todo para siempre.',
      duration: '0:13'
    },
    {
      id: '6',
      name: 'Hiroshi',
      description: 'Precise male voice, excellent for technical content',
      language: 'Japanese',
      gender: 'Male',
      age: 'Adult',
      category: 'Technical',
      accent: 'Tokyo',
      isPremium: true,
      isFavorite: false,
      sampleText: 'この技術は革新的で、業界に大きな変化をもたらすでしょう。',
      duration: '0:15'
    }
  ]

  const filteredVoices = voices.filter(voice => {
    const matchesSearch = voice.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         voice.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         voice.language.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesFilter = filter === 'all' || 
                         voice.category.toLowerCase() === filter.toLowerCase() ||
                         voice.gender.toLowerCase() === filter.toLowerCase()
    
    return matchesSearch && matchesFilter
  })

  const handlePlay = (voiceId: string) => {
    if (playingVoice === voiceId) {
      setPlayingVoice(null)
    } else {
      setPlayingVoice(voiceId)
    }
  }

  const handleVoiceSelect = (voiceId: string) => {
    onVoiceSelect(voiceId)
  }

  return (
    <div className="space-y-4">
      {/* Search and Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search voices..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="text-sm border border-gray-300 rounded-md px-2 py-1"
            >
              <option value="all">All Categories</option>
              <option value="professional">Professional</option>
              <option value="marketing">Marketing</option>
              <option value="wellness">Wellness</option>
              <option value="creative">Creative</option>
              <option value="technical">Technical</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
            </select>
          </div>

          <div className="flex items-center space-x-1">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Voices List */}
      <div className={viewMode === 'grid' ? 'grid grid-cols-1 gap-3' : 'space-y-2'}>
        {filteredVoices.map((voice) => (
          <Card
            key={voice.id}
            className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
              selectedVoice === voice.id ? 'ring-2 ring-blue-500 bg-blue-50' : ''
            }`}
            onClick={() => handleVoiceSelect(voice.id)}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <Mic className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium text-gray-900">{voice.name}</h4>
                      {voice.isPremium && (
                        <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                          Premium
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{voice.description}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={(e) => {
                      e.stopPropagation()
                      handlePlay(voice.id)
                    }}
                  >
                    {playingVoice === voice.id ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Heart className={`w-4 h-4 ${voice.isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'}`} />
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{voice.language}</span>
                  <span>{voice.gender} • {voice.age}</span>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-gray-700">Sample</span>
                    <span className="text-xs text-gray-500">{voice.duration}</span>
                  </div>
                  <p className="text-sm text-gray-600 italic">"{voice.sampleText}"</p>
                </div>

                {playingVoice === voice.id && (
                  <div className="flex items-center space-x-2 text-xs text-blue-600">
                    <Volume2 className="w-3 h-3" />
                    <span>Playing sample...</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredVoices.length === 0 && (
        <div className="text-center py-8">
          <Mic className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-sm text-gray-500">No voices found matching your criteria</p>
        </div>
      )}
    </div>
  )
}