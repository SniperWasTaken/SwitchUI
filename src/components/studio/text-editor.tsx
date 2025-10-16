'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { 
  Bold, 
  Italic, 
  Underline, 
  Type, 
  AlignLeft, 
  AlignCenter, 
  AlignRight,
  List,
  ListOrdered,
  Quote,
  Code,
  Zap,
  Mic,
  Volume2,
  Settings
} from 'lucide-react'

interface TextEditorProps {
  value: string
  onChange: (value: string) => void
}

export function TextEditor({ value, onChange }: TextEditorProps) {
  const [isSSMLMode, setIsSSMLMode] = useState(false)

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value)
  }

  const insertSSMLTag = (tag: string) => {
    const textarea = document.getElementById('text-editor') as HTMLTextAreaElement
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = value.substring(start, end)
    
    let newText = ''
    if (tag === 'break') {
      newText = '<break time="1s"/>'
    } else if (tag === 'emphasis') {
      newText = `<emphasis level="strong">${selectedText || 'text'}</emphasis>`
    } else if (tag === 'prosody') {
      newText = `<prosody rate="slow" pitch="low">${selectedText || 'text'}</prosody>`
    } else if (tag === 'say-as') {
      newText = `<say-as interpret-as="characters">${selectedText || 'ABC'}</say-as>`
    }

    const before = value.substring(0, start)
    const after = value.substring(end)
    const newValue = before + newText + after
    
    onChange(newValue)
    
    // Set cursor position after the inserted text
    setTimeout(() => {
      textarea.focus()
      textarea.setSelectionRange(start + newText.length, start + newText.length)
    }, 0)
  }

  const wordCount = value.split(/\s+/).filter(word => word.length > 0).length
  const charCount = value.length
  const estimatedDuration = Math.ceil(charCount / 15) // Rough estimate: 15 chars per second

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1">
          <Button
            variant={isSSMLMode ? "default" : "outline"}
            size="sm"
            onClick={() => setIsSSMLMode(!isSSMLMode)}
          >
            <Code className="w-4 h-4 mr-2" />
            SSML
          </Button>
          
          {isSSMLMode && (
            <>
              <div className="w-px h-6 bg-gray-300 mx-2" />
              <Button
                variant="outline"
                size="sm"
                onClick={() => insertSSMLTag('break')}
                title="Insert break"
              >
                <Type className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => insertSSMLTag('emphasis')}
                title="Emphasis"
              >
                <Bold className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => insertSSMLTag('prosody')}
                title="Prosody"
              >
                <Volume2 className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => insertSSMLTag('say-as')}
                title="Say as"
              >
                <Quote className="w-4 h-4" />
              </Button>
            </>
          )}
        </div>

        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <span>{wordCount} words</span>
          <span>•</span>
          <span>{charCount} chars</span>
          <span>•</span>
          <span>~{estimatedDuration}s</span>
        </div>
      </div>

      {/* Text Area */}
      <div className="relative">
        <Textarea
          id="text-editor"
          value={value}
          onChange={handleTextChange}
          placeholder="Enter your text here... Use SSML tags for advanced control over pronunciation, emphasis, and timing."
          className="min-h-[200px] resize-none font-mono text-sm"
        />
        
        {isSSMLMode && (
          <div className="absolute top-2 right-2 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
            SSML Mode
          </div>
        )}
      </div>

      {/* SSML Help */}
      {isSSMLMode && (
        <div className="bg-gray-50 rounded-lg p-4 text-sm">
          <h4 className="font-medium text-gray-900 mb-2">SSML Tags Available:</h4>
          <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
            <div><code>&lt;break time="1s"/&gt;</code> - Pause</div>
            <div><code>&lt;emphasis level="strong"&gt;</code> - Emphasis</div>
            <div><code>&lt;prosody rate="slow"&gt;</code> - Speed control</div>
            <div><code>&lt;prosody pitch="high"&gt;</code> - Pitch control</div>
            <div><code>&lt;say-as interpret-as="characters"&gt;</code> - Spell out</div>
            <div><code>&lt;say-as interpret-as="number"&gt;</code> - Number format</div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Button size="sm" variant="outline">
            <Mic className="w-4 h-4 mr-2" />
            Generate Audio
          </Button>
          <Button size="sm" variant="outline">
            <Zap className="w-4 h-4 mr-2" />
            Preview
          </Button>
        </div>

        <Button size="sm" variant="outline">
          <Settings className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}