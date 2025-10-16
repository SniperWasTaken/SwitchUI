'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { 
  Plus, 
  Search, 
  Folder, 
  Mic, 
  Video, 
  FileText, 
  Music, 
  MessageSquare,
  Clock,
  Star,
  MoreHorizontal,
  Play,
  Pause,
  Download,
  Share,
  Trash2,
  Edit,
  Copy
} from 'lucide-react'
import { cn } from '@/lib/utils'

export function StudioSidebar() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProject, setSelectedProject] = useState<string | null>(null)

  const projects = [
    {
      id: '1',
      name: 'Podcast Episode 1',
      type: 'tts',
      lastModified: '2 hours ago',
      status: 'completed',
      duration: '15:30',
      isStarred: true
    },
    {
      id: '2',
      name: 'Product Demo Voiceover',
      type: 'tts',
      lastModified: '1 day ago',
      status: 'processing',
      duration: '3:45',
      isStarred: false
    },
    {
      id: '3',
      name: 'Video Dubbing - Spanish',
      type: 'dubbing',
      lastModified: '3 days ago',
      status: 'completed',
      duration: '8:20',
      isStarred: true
    },
    {
      id: '4',
      name: 'Meeting Transcription',
      type: 'stt',
      lastModified: '1 week ago',
      status: 'completed',
      duration: '45:15',
      isStarred: false
    },
    {
      id: '5',
      name: 'Background Music',
      type: 'music',
      lastModified: '2 weeks ago',
      status: 'completed',
      duration: '2:30',
      isStarred: false
    }
  ]

  const recentTemplates = [
    { name: 'Podcast Intro', type: 'tts', icon: Mic },
    { name: 'Product Demo', type: 'tts', icon: Video },
    { name: 'Meeting Notes', type: 'stt', icon: FileText },
    { name: 'Background Music', type: 'music', icon: Music },
    { name: 'Chatbot Voice', type: 'conversation', icon: MessageSquare }
  ]

  const getProjectIcon = (type: string) => {
    switch (type) {
      case 'tts': return Mic
      case 'dubbing': return Video
      case 'stt': return FileText
      case 'music': return Music
      case 'conversation': return MessageSquare
      default: return Folder
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600'
      case 'processing': return 'text-blue-600'
      case 'failed': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Projects</h2>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-sm font-medium text-gray-900 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" size="sm" className="justify-start">
            <Mic className="w-4 h-4 mr-2" />
            Text to Speech
          </Button>
          <Button variant="outline" size="sm" className="justify-start">
            <Video className="w-4 h-4 mr-2" />
            Voice Clone
          </Button>
          <Button variant="outline" size="sm" className="justify-start">
            <FileText className="w-4 h-4 mr-2" />
            Transcribe
          </Button>
          <Button variant="outline" size="sm" className="justify-start">
            <Music className="w-4 h-4 mr-2" />
            Generate Music
          </Button>
        </div>
      </div>

      {/* Recent Templates */}
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-sm font-medium text-gray-900 mb-3">Templates</h3>
        <div className="space-y-2">
          {recentTemplates.map((template, index) => (
            <button
              key={index}
              className="w-full flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 text-left"
            >
              <template.icon className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-700">{template.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Projects List */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-gray-900">Recent Projects</h3>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>

        <div className="space-y-2">
          {projects
            .filter(project => 
              project.name.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map((project) => {
              const Icon = getProjectIcon(project.type)
              return (
                <Card
                  key={project.id}
                  className={cn(
                    'cursor-pointer transition-all duration-200 hover:shadow-md',
                    selectedProject === project.id ? 'ring-2 ring-blue-500 bg-blue-50' : ''
                  )}
                  onClick={() => setSelectedProject(project.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <Icon className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-900 truncate">
                          {project.name}
                        </span>
                        {project.isStarred && (
                          <Star className="w-3 h-3 text-yellow-500 fill-current" />
                        )}
                      </div>
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                        <MoreHorizontal className="w-3 h-3" />
                      </Button>
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                      <span className={getStatusColor(project.status)}>
                        {project.status}
                      </span>
                      <span>{project.duration}</span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {project.lastModified}
                      </span>
                      <div className="flex items-center space-x-1">
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                          <Play className="w-3 h-3" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                          <Download className="w-3 h-3" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                          <Share className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
        </div>

        {projects.length === 0 && (
          <div className="text-center py-8">
            <Folder className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-sm text-gray-500 mb-4">No projects yet</p>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Create your first project
            </Button>
          </div>
        )}
      </div>

      {/* Storage Usage */}
      <div className="p-6 border-t border-gray-200 bg-gray-50">
        <div className="text-sm text-gray-600 mb-2">Storage Usage</div>
        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
          <div className="bg-blue-600 h-2 rounded-full" style={{ width: '35%' }}></div>
        </div>
        <div className="text-xs text-gray-500">2.1 GB of 6 GB used</div>
      </div>
    </div>
  )
}