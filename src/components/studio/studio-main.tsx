'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Play, 
  Pause, 
  Square, 
  Mic, 
  Volume2, 
  Settings, 
  Download,
  Upload,
  Scissors,
  Copy,
  Trash2,
  Plus,
  Waveform,
  Clock,
  Zap
} from 'lucide-react'
import { AudioWaveform } from '@/components/studio/audio-waveform'
import { VoiceSelector } from '@/components/studio/voice-selector'
import { TextEditor } from '@/components/studio/text-editor'
import { Timeline } from '@/components/studio/timeline'

export function StudioMain() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(80)
  const [selectedVoice, setSelectedVoice] = useState<string | null>(null)
  const [text, setText] = useState('Hello, welcome to Audio AI Studio. This is a demonstration of our ultra-realistic text-to-speech technology.')

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleStop = () => {
    setIsPlaying(false)
    setCurrentTime(0)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* Toolbar */}
      <div className="h-16 border-b border-gray-200 bg-white flex items-center px-6">
        <div className="flex items-center space-x-4">
          <Button
            onClick={handlePlayPause}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </Button>
          <Button variant="outline" onClick={handleStop}>
            <Square className="w-4 h-4" />
          </Button>
          
          <div className="w-px h-6 bg-gray-300" />
          
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>
          
          <div className="w-px h-6 bg-gray-300" />
          
          <div className="flex items-center space-x-2">
            <Volume2 className="w-4 h-4 text-gray-500" />
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-20"
            />
            <span className="text-sm text-gray-600 w-8">{volume}%</span>
          </div>
        </div>

        <div className="flex-1" />

        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Upload className="w-4 h-4 mr-2" />
            Import
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Left Panel - Text Editor */}
        <div className="w-1/3 border-r border-gray-200 flex flex-col">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Text Editor</h3>
            <TextEditor value={text} onChange={setText} />
          </div>
          
          <div className="p-6">
            <h4 className="text-sm font-medium text-gray-900 mb-3">Voice Settings</h4>
            <VoiceSelector 
              selectedVoice={selectedVoice} 
              onVoiceSelect={setSelectedVoice} 
            />
          </div>
        </div>

        {/* Center Panel - Waveform */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1 p-6">
            <Card className="h-full">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Audio Waveform</CardTitle>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Scissors className="w-4 h-4 mr-2" />
                      Split
                    </Button>
                    <Button variant="outline" size="sm">
                      <Copy className="w-4 h-4 mr-2" />
                      Copy
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="h-full">
                <AudioWaveform 
                  isPlaying={isPlaying}
                  currentTime={currentTime}
                  duration={duration}
                  onTimeUpdate={setCurrentTime}
                />
              </CardContent>
            </Card>
          </div>

          {/* Timeline */}
          <div className="h-32 border-t border-gray-200">
            <Timeline />
          </div>
        </div>

        {/* Right Panel - Properties */}
        <div className="w-80 border-l border-gray-200 flex flex-col">
          <Tabs defaultValue="voice" className="flex-1 flex flex-col">
            <TabsList className="grid w-full grid-cols-3 m-4 mb-0">
              <TabsTrigger value="voice">Voice</TabsTrigger>
              <TabsTrigger value="effects">Effects</TabsTrigger>
              <TabsTrigger value="export">Export</TabsTrigger>
            </TabsList>

            <TabsContent value="voice" className="flex-1 p-4">
              <div className="space-y-6">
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
                    Pitch
                  </label>
                  <input
                    type="range"
                    min="-12"
                    max="12"
                    step="1"
                    defaultValue="0"
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>-12</span>
                    <span>0</span>
                    <span>+12</span>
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

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Emotion
                  </label>
                  <select className="w-full p-2 border border-gray-300 rounded-md text-sm">
                    <option>Neutral</option>
                    <option>Happy</option>
                    <option>Sad</option>
                    <option>Excited</option>
                    <option>Calm</option>
                    <option>Angry</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Language
                  </label>
                  <select className="w-full p-2 border border-gray-300 rounded-md text-sm">
                    <option>English (US)</option>
                    <option>English (UK)</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                    <option>Italian</option>
                    <option>Portuguese</option>
                    <option>Chinese</option>
                    <option>Japanese</option>
                    <option>Korean</option>
                  </select>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="effects" className="flex-1 p-4">
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Reverb
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    defaultValue="0"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Echo
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    defaultValue="0"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Noise Reduction
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    defaultValue="50"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Equalizer
                  </label>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">Bass</span>
                      <input
                        type="range"
                        min="-12"
                        max="12"
                        step="1"
                        defaultValue="0"
                        className="w-20"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">Mid</span>
                      <input
                        type="range"
                        min="-12"
                        max="12"
                        step="1"
                        defaultValue="0"
                        className="w-20"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">Treble</span>
                      <input
                        type="range"
                        min="-12"
                        max="12"
                        step="1"
                        defaultValue="0"
                        className="w-20"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="export" className="flex-1 p-4">
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Format
                  </label>
                  <select className="w-full p-2 border border-gray-300 rounded-md text-sm">
                    <option>MP3 (320 kbps)</option>
                    <option>WAV (44.1 kHz)</option>
                    <option>WAV (48 kHz)</option>
                    <option>FLAC</option>
                    <option>M4A</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Quality
                  </label>
                  <select className="w-full p-2 border border-gray-300 rounded-md text-sm">
                    <option>High (192 kbps)</option>
                    <option>Medium (128 kbps)</option>
                    <option>Low (64 kbps)</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Sample Rate
                  </label>
                  <select className="w-full p-2 border border-gray-300 rounded-md text-sm">
                    <option>44.1 kHz</option>
                    <option>48 kHz</option>
                    <option>96 kHz</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Bit Depth
                  </label>
                  <select className="w-full p-2 border border-gray-300 rounded-md text-sm">
                    <option>16-bit</option>
                    <option>24-bit</option>
                    <option>32-bit</option>
                  </select>
                </div>

                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  <Download className="w-4 h-4 mr-2" />
                  Export Audio
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}