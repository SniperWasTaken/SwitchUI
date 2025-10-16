'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { 
  Play, 
  Pause, 
  Square, 
  Plus, 
  Scissors, 
  Copy, 
  Trash2, 
  Move,
  Volume2,
  Mic,
  Video,
  Music,
  FileText,
  MessageSquare,
  Settings,
  ZoomIn,
  ZoomOut
} from 'lucide-react'

export function Timeline() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration] = useState(30) // 30 seconds total duration
  const [zoom, setZoom] = useState(1)

  const tracks = [
    {
      id: '1',
      name: 'Voice Track 1',
      type: 'voice',
      color: '#3b82f6',
      clips: [
        {
          id: '1-1',
          name: 'Introduction',
          start: 0,
          end: 5,
          duration: 5,
          volume: 80
        },
        {
          id: '1-2',
          name: 'Main Content',
          start: 5,
          end: 15,
          duration: 10,
          volume: 90
        },
        {
          id: '1-3',
          name: 'Conclusion',
          start: 15,
          end: 20,
          duration: 5,
          volume: 85
        }
      ]
    },
    {
      id: '2',
      name: 'Background Music',
      type: 'music',
      color: '#10b981',
      clips: [
        {
          id: '2-1',
          name: 'Intro Music',
          start: 0,
          end: 8,
          duration: 8,
          volume: 30
        },
        {
          id: '2-2',
          name: 'Main Music',
          start: 8,
          end: 25,
          duration: 17,
          volume: 25
        }
      ]
    },
    {
      id: '3',
      name: 'Sound Effects',
      type: 'sfx',
      color: '#f59e0b',
      clips: [
        {
          id: '3-1',
          name: 'Intro Chime',
          start: 0,
          end: 1,
          duration: 1,
          volume: 60
        },
        {
          id: '3-2',
          name: 'Transition',
          start: 10,
          end: 10.5,
          duration: 0.5,
          volume: 70
        }
      ]
    }
  ]

  const getTrackIcon = (type: string) => {
    switch (type) {
      case 'voice': return Mic
      case 'music': return Music
      case 'sfx': return Volume2
      case 'video': return Video
      case 'text': return FileText
      case 'conversation': return MessageSquare
      default: return Mic
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleStop = () => {
    setIsPlaying(false)
    setCurrentTime(0)
  }

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev * 1.5, 10))
  }

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev / 1.5, 0.1))
  }

  const getClipWidth = (clipDuration: number) => {
    return (clipDuration / duration) * 100 * zoom
  }

  const getClipLeft = (startTime: number) => {
    return (startTime / duration) * 100
  }

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Timeline Controls */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Button
            onClick={handlePlayPause}
            className="bg-blue-600 hover:bg-blue-700"
            size="sm"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </Button>
          <Button variant="outline" size="sm" onClick={handleStop}>
            <Square className="w-4 h-4" />
          </Button>
          
          <div className="w-px h-6 bg-gray-300 mx-2" />
          
          <Button variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Track
          </Button>
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={handleZoomOut}>
            <ZoomOut className="w-4 h-4" />
          </Button>
          <span className="text-sm text-gray-600">{Math.round(zoom * 100)}%</span>
          <Button variant="outline" size="sm" onClick={handleZoomIn}>
            <ZoomIn className="w-4 h-4" />
          </Button>
          
          <div className="w-px h-6 bg-gray-300 mx-2" />
          
          <Button variant="outline" size="sm">
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Timeline Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Track Labels */}
        <div className="w-48 border-r border-gray-200 bg-gray-50">
          {tracks.map((track) => {
            const Icon = getTrackIcon(track.type)
            return (
              <div key={track.id} className="h-16 border-b border-gray-200 flex items-center px-4">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: track.color }}
                  />
                  <Icon className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium text-gray-900">{track.name}</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Timeline Ruler and Tracks */}
        <div className="flex-1 overflow-x-auto">
          {/* Time Ruler */}
          <div className="h-8 bg-gray-100 border-b border-gray-200 relative">
            <div className="h-full flex items-center">
              {Array.from({ length: Math.ceil(duration) + 1 }, (_, i) => (
                <div key={i} className="relative">
                  <div className="w-px h-4 bg-gray-400 absolute left-0" />
                  <span className="text-xs text-gray-600 ml-1">
                    {formatTime(i)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Tracks */}
          <div className="relative">
            {tracks.map((track) => (
              <div key={track.id} className="h-16 border-b border-gray-200 relative">
                {/* Track Background */}
                <div className="absolute inset-0 bg-white">
                  {/* Grid lines */}
                  {Array.from({ length: Math.ceil(duration) }, (_, i) => (
                    <div
                      key={i}
                      className="absolute top-0 bottom-0 w-px bg-gray-100"
                      style={{ left: `${(i / duration) * 100}%` }}
                    />
                  ))}
                </div>

                {/* Clips */}
                {track.clips.map((clip) => (
                  <div
                    key={clip.id}
                    className="absolute top-1 bottom-1 rounded cursor-pointer hover:shadow-md transition-shadow"
                    style={{
                      left: `${getClipLeft(clip.start)}%`,
                      width: `${getClipWidth(clip.duration)}%`,
                      backgroundColor: track.color,
                      opacity: 0.8
                    }}
                  >
                    <div className="h-full flex items-center justify-between px-2">
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium text-white truncate">
                          {clip.name}
                        </div>
                        <div className="text-xs text-white/80">
                          {formatTime(clip.duration)}
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-white hover:bg-white/20"
                        >
                          <Scissors className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-white hover:bg-white/20"
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 text-white hover:bg-white/20"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>

                    {/* Volume indicator */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30">
                      <div
                        className="h-full bg-white/60"
                        style={{ width: `${clip.volume}%` }}
                      />
                    </div>
                  </div>
                ))}

                {/* Playhead */}
                {isPlaying && (
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-red-500 pointer-events-none"
                    style={{
                      left: `${(currentTime / duration) * 100}%`
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline Footer */}
      <div className="flex items-center justify-between p-4 border-t border-gray-200 bg-gray-50">
        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <span>Duration: {formatTime(duration)}</span>
          <span>Tracks: {tracks.length}</span>
          <span>Clips: {tracks.reduce((acc, track) => acc + track.clips.length, 0)}</span>
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Move className="w-4 h-4 mr-2" />
            Move
          </Button>
          <Button variant="outline" size="sm">
            <Scissors className="w-4 h-4 mr-2" />
            Split
          </Button>
          <Button variant="outline" size="sm">
            <Copy className="w-4 h-4 mr-2" />
            Duplicate
          </Button>
        </div>
      </div>
    </div>
  )
}