'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Copy, ExternalLink, Code, Book, Zap } from 'lucide-react'
import { jsSDKExample, pythonSDKExample, curlExamples } from '@/lib/sdk-examples'

export default function APIDocs() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedCode(id)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const endpoints = [
    {
      method: 'POST',
      path: '/api/tts',
      title: 'Text-to-Speech',
      description: 'Convert text to high-quality speech using AI voices',
      credits: '1 credit per 10 characters'
    },
    {
      method: 'POST',
      path: '/api/stt',
      title: 'Speech-to-Text',
      description: 'Transcribe audio files to text with high accuracy',
      credits: '1 credit per minute of audio'
    },
    {
      method: 'GET',
      path: '/api/voices',
      title: 'List Voices',
      description: 'Get available AI voices and voice clones',
      credits: 'Free'
    },
    {
      method: 'POST',
      path: '/api/voices',
      title: 'Create Voice Clone',
      description: 'Create instant or professional voice clones',
      credits: '100-500 credits depending on type'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">API Documentation</h1>
              <p className="text-gray-600">
                Integrate Audio AI Studio's powerful voice generation capabilities into your applications
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline">
                <ExternalLink className="h-4 w-4 mr-2" />
                OpenAPI Spec
              </Button>
              <Button>
                Get API Key
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Start</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <a href="#authentication" className="block text-sm text-indigo-600 hover:text-indigo-800">
                    Authentication
                  </a>
                  <a href="#endpoints" className="block text-sm text-indigo-600 hover:text-indigo-800">
                    API Endpoints
                  </a>
                  <a href="#sdks" className="block text-sm text-indigo-600 hover:text-indigo-800">
                    SDKs & Examples
                  </a>
                  <a href="#rate-limits" className="block text-sm text-indigo-600 hover:text-indigo-800">
                    Rate Limits
                  </a>
                  <a href="#webhooks" className="block text-sm text-indigo-600 hover:text-indigo-800">
                    Webhooks
                  </a>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Base URL</CardTitle>
                </CardHeader>
                <CardContent>
                  <code className="text-sm bg-gray-100 p-2 rounded block">
                    https://api.audioaistudio.com/v1
                  </code>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Authentication */}
            <section id="authentication">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Zap className="h-5 w-5 mr-2 text-indigo-600" />
                    Authentication
                  </CardTitle>
                  <CardDescription>
                    All API requests require authentication using your API key
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600">
                    Include your API key in the Authorization header of every request:
                  </p>
                  <div className="relative">
                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
{`Authorization: Bearer your-api-key-here`}
                    </pre>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-2 right-2 text-gray-400 hover:text-gray-200"
                      onClick={() => copyToClipboard('Authorization: Bearer your-api-key-here', 'auth')}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-800">
                      <strong>Security:</strong> Keep your API key secure and never expose it in client-side code. 
                      Use environment variables or secure key management systems.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* API Endpoints */}
            <section id="endpoints">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Code className="h-5 w-5 mr-2 text-indigo-600" />
                    API Endpoints
                  </CardTitle>
                  <CardDescription>
                    Available endpoints for voice generation and processing
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {endpoints.map((endpoint, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <Badge variant={endpoint.method === 'GET' ? 'secondary' : 'default'}>
                              {endpoint.method}
                            </Badge>
                            <code className="text-sm font-mono">{endpoint.path}</code>
                          </div>
                          <span className="text-xs text-gray-500">{endpoint.credits}</span>
                        </div>
                        <h4 className="font-medium mb-1">{endpoint.title}</h4>
                        <p className="text-sm text-gray-600">{endpoint.description}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* SDKs and Examples */}
            <section id="sdks">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Book className="h-5 w-5 mr-2 text-indigo-600" />
                    SDKs & Code Examples
                  </CardTitle>
                  <CardDescription>
                    Official SDKs and code examples in multiple programming languages
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="javascript" className="space-y-4">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                      <TabsTrigger value="python">Python</TabsTrigger>
                      <TabsTrigger value="curl">cURL</TabsTrigger>
                    </TabsList>

                    <TabsContent value="javascript">
                      <div className="relative">
                        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto max-h-96">
                          {jsSDKExample}
                        </pre>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute top-2 right-2 text-gray-400 hover:text-gray-200"
                          onClick={() => copyToClipboard(jsSDKExample, 'js')}
                        >
                          {copiedCode === 'js' ? 'Copied!' : <Copy className="h-4 w-4" />}
                        </Button>
                      </div>
                      <div className="mt-4">
                        <Button variant="outline" size="sm">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Install JS SDK
                        </Button>
                      </div>
                    </TabsContent>

                    <TabsContent value="python">
                      <div className="relative">
                        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto max-h-96">
                          {pythonSDKExample}
                        </pre>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute top-2 right-2 text-gray-400 hover:text-gray-200"
                          onClick={() => copyToClipboard(pythonSDKExample, 'python')}
                        >
                          {copiedCode === 'python' ? 'Copied!' : <Copy className="h-4 w-4" />}
                        </Button>
                      </div>
                      <div className="mt-4">
                        <Button variant="outline" size="sm">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Install Python SDK
                        </Button>
                      </div>
                    </TabsContent>

                    <TabsContent value="curl">
                      <div className="relative">
                        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto max-h-96">
                          {curlExamples}
                        </pre>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute top-2 right-2 text-gray-400 hover:text-gray-200"
                          onClick={() => copyToClipboard(curlExamples, 'curl')}
                        >
                          {copiedCode === 'curl' ? 'Copied!' : <Copy className="h-4 w-4" />}
                        </Button>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </section>

            {/* Rate Limits */}
            <section id="rate-limits">
              <Card>
                <CardHeader>
                  <CardTitle>Rate Limits</CardTitle>
                  <CardDescription>
                    API rate limits by subscription tier
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border rounded-lg p-4">
                      <h4 className="font-medium mb-2">Free Tier</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>10 requests/minute</li>
                        <li>100 requests/hour</li>
                        <li>1,000 requests/day</li>
                      </ul>
                    </div>
                    <div className="border rounded-lg p-4">
                      <h4 className="font-medium mb-2">Starter Plan</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>30 requests/minute</li>
                        <li>500 requests/hour</li>
                        <li>5,000 requests/day</li>
                      </ul>
                    </div>
                    <div className="border rounded-lg p-4">
                      <h4 className="font-medium mb-2">Creator Plan</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>100 requests/minute</li>
                        <li>2,000 requests/hour</li>
                        <li>20,000 requests/day</li>
                      </ul>
                    </div>
                    <div className="border rounded-lg p-4">
                      <h4 className="font-medium mb-2">Pro Plan</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>300 requests/minute</li>
                        <li>10,000 requests/hour</li>
                        <li>100,000 requests/day</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Webhooks */}
            <section id="webhooks">
              <Card>
                <CardHeader>
                  <CardTitle>Webhooks</CardTitle>
                  <CardDescription>
                    Receive real-time notifications about job completions
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600">
                    Configure webhook endpoints to receive notifications when TTS, STT, or voice cloning jobs complete.
                  </p>
                  
                  <div className="space-y-3">
                    <h4 className="font-medium">Supported Events</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• <code>tts.completed</code> - Text-to-speech job finished</li>
                      <li>• <code>stt.completed</code> - Speech-to-text job finished</li>
                      <li>• <code>voice_clone.completed</code> - Voice cloning finished</li>
                      <li>• <code>job.failed</code> - Any job failed</li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 border rounded-lg p-4">
                    <h4 className="font-medium mb-2">Example Webhook Payload</h4>
                    <pre className="text-xs text-gray-700 overflow-x-auto">
{`{
  "event": "tts.completed",
  "data": {
    "jobId": "job_123456789",
    "status": "completed",
    "audioUrl": "https://cdn.audioaistudio.com/audio/output.mp3",
    "duration": 45.2,
    "creditsUsed": 5,
    "userId": "user_123",
    "createdAt": "2024-01-15T10:30:00Z",
    "completedAt": "2024-01-15T10:30:45Z"
  }
}`}
                    </pre>
                  </div>
                </CardContent>
              </Card>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}