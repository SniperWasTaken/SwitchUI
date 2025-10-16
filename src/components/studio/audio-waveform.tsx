'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { 
  Play, 
  Pause, 
  Square, 
  SkipBack, 
  SkipForward,
  Volume2,
  VolumeX,
  Settings,
  ZoomIn,
  ZoomOut,
  RotateCcw
} from 'lucide-react'

interface AudioWaveformProps {
  isPlaying: boolean
  currentTime: number
  duration: number
  onTimeUpdate: (time: number) => void
}

export function AudioWaveform({ isPlaying, currentTime, duration, onTimeUpdate }: AudioWaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isMuted, setIsMuted] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [isDragging, setIsDragging] = useState(false)

  // Generate mock waveform data
  const generateWaveformData = () => {
    const samples = 1000
    const data = []
    for (let i = 0; i < samples; i++) {
      data.push(Math.random() * 2 - 1)
    }
    return data
  }

  const waveformData = generateWaveformData()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const container = containerRef.current
    if (!container) return

    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect()
      canvas.width = rect.width * window.devicePixelRatio
      canvas.height = rect.height * window.devicePixelRatio
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${rect.height}px`
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    return () => window.removeEventListener('resize', resizeCanvas)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const container = containerRef.current
    if (!container) return

    const drawWaveform = () => {
      const rect = container.getBoundingClientRect()
      const width = rect.width
      const height = rect.height
      const centerY = height / 2

      // Clear canvas
      ctx.clearRect(0, 0, width, height)

      // Draw background
      ctx.fillStyle = '#f8fafc'
      ctx.fillRect(0, 0, width, height)

      // Draw grid lines
      ctx.strokeStyle = '#e2e8f0'
      ctx.lineWidth = 1
      for (let i = 0; i <= 10; i++) {
        const y = (height / 10) * i
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }

      // Draw waveform
      ctx.strokeStyle = '#3b82f6'
      ctx.lineWidth = 2
      ctx.beginPath()

      const samplesPerPixel = waveformData.length / width
      const currentTimePercent = duration > 0 ? currentTime / duration : 0
      const currentX = width * currentTimePercent

      for (let x = 0; x < width; x++) {
        const sampleIndex = Math.floor(x * samplesPerPixel)
        const sample = waveformData[sampleIndex] || 0
        const y = centerY + (sample * centerY * 0.8)

        if (x === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      }

      ctx.stroke()

      // Draw progress indicator
      if (currentTime > 0) {
        ctx.fillStyle = '#3b82f6'
        ctx.fillRect(0, 0, currentX, height)

        // Draw current time line
        ctx.strokeStyle = '#1d4ed8'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(currentX, 0)
        ctx.lineTo(currentX, height)
        ctx.stroke()
      }

      // Draw time markers
      ctx.fillStyle = '#64748b'
      ctx.font = '12px Inter, sans-serif'
      ctx.textAlign = 'center'
      
      for (let i = 0; i <= 10; i++) {
        const x = (width / 10) * i
        const time = (duration / 10) * i
        const timeStr = formatTime(time)
        ctx.fillText(timeStr, x, height - 5)
      }
    }

    drawWaveform()
  }, [currentTime, duration, waveformData])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const newTime = (x / rect.width) * duration
    onTimeUpdate(Math.max(0, Math.min(duration, newTime)))
  }

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev * 1.5, 10))
  }

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev / 1.5, 0.1))
  }

  const handleReset = () => {
    setZoom(1)
  }

  return (
    <div className="h-full flex flex-col">
      {/* Waveform Controls */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={handleZoomOut}>
            <ZoomOut className="w-4 h-4" />
          </Button>
          <span className="text-sm text-gray-600">{Math.round(zoom * 100)}%</span>
          <Button variant="outline" size="sm" onClick={handleZoomIn}>
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsMuted(!isMuted)}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </Button>
          <Button variant="outline" size="sm">
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Waveform Canvas */}
      <div 
        ref={containerRef}
        className="flex-1 relative bg-gray-50 rounded-lg overflow-hidden cursor-pointer"
        onClick={handleCanvasClick}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          style={{ transform: `scaleX(${zoom})` }}
        />
        
        {/* Overlay for current time indicator */}
        {currentTime > 0 && (
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-blue-600 pointer-events-none"
            style={{
              left: `${(currentTime / duration) * 100}%`,
              transform: 'translateX(-50%)'
            }}
          />
        )}

        {/* Playhead */}
        {isPlaying && (
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-red-500 pointer-events-none animate-pulse"
            style={{
              left: `${(currentTime / duration) * 100}%`,
              transform: 'translateX(-50%)'
            }}
          />
        )}
      </div>

      {/* Waveform Info */}
      <div className="flex items-center justify-between mt-4 text-sm text-gray-600">
        <div className="flex items-center space-x-4">
          <span>Duration: {formatTime(duration)}</span>
          <span>Sample Rate: 44.1 kHz</span>
          <span>Bit Depth: 16-bit</span>
        </div>
        <div className="flex items-center space-x-2">
          <span>Peak: -3.2 dB</span>
          <span>RMS: -12.5 dB</span>
        </div>
      </div>
    </div>
  )
}