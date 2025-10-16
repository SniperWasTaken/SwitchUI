'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import DashboardLayout from '@/components/DashboardLayout'
import { MessageSquare, Plus, Settings, Code, Zap } from 'lucide-react'
import { toast } from 'sonner'

export default function ConversationalAIPage() {
  const { status } = useSession()
  const router = useRouter()
  const [chatbots, setChatbots] = useState<any[]>([])
  const [showNewBot, setShowNewBot] = useState(false)
  const [newBot, setNewBot] = useState({
    name: '',
    systemPrompt: '',
    voiceId: 'alloy',
  })

  if (status === 'unauthenticated') {
    router.push('/login')
    return null
  }

  const handleCreateBot = () => {
    if (!newBot.name.trim()) {
      toast.error('Please enter a chatbot name')
      return
    }

    const bot = {
      id: Date.now().toString(),
      ...newBot,
      createdAt: new Date(),
    }

    setChatbots([...chatbots, bot])
    setShowNewBot(false)
    setNewBot({ name: '', systemPrompt: '', voiceId: 'alloy' })
    toast.success('Chatbot created successfully!')
  }

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center">
              <MessageSquare className="mr-3 h-8 w-8 text-indigo-600" />
              Conversational AI
            </h1>
            <p className="text-gray-600 mt-2">
              Create voice-enabled chatbots for your website
            </p>
          </div>
          <button
            onClick={() => setShowNewBot(true)}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            New Chatbot
          </button>
        </div>

        {/* Chatbots grid */}
        {chatbots.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {chatbots.map((bot) => (
              <div
                key={bot.id}
                className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">{bot.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Voice: {bot.voiceId}
                    </p>
                  </div>
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                    <Settings className="h-5 w-5" />
                  </button>
                </div>
                {bot.systemPrompt && (
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {bot.systemPrompt}
                  </p>
                )}
                <div className="flex space-x-2">
                  <button className="flex-1 bg-indigo-50 text-indigo-600 py-2 rounded-lg hover:bg-indigo-100 transition flex items-center justify-center text-sm">
                    <Code className="h-4 w-4 mr-2" />
                    Get Widget Code
                  </button>
                  <button className="flex-1 bg-gray-50 text-gray-700 py-2 rounded-lg hover:bg-gray-100 transition flex items-center justify-center text-sm">
                    <Zap className="h-4 w-4 mr-2" />
                    Test Chat
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No chatbots yet
            </h3>
            <p className="text-gray-600 mb-4">
              Create your first AI chatbot to get started
            </p>
            <button
              onClick={() => setShowNewBot(true)}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Create Chatbot
            </button>
          </div>
        )}

        {/* Features */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-200">
            <h3 className="font-semibold text-indigo-900 mb-2">
              Voice Responses
            </h3>
            <p className="text-sm text-indigo-800">
              Natural voice responses using AI-generated speech
            </p>
          </div>
          <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-200">
            <h3 className="font-semibold text-indigo-900 mb-2">
              Persistent Context
            </h3>
            <p className="text-sm text-indigo-800">
              Conversations maintain context across messages
            </p>
          </div>
          <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-200">
            <h3 className="font-semibold text-indigo-900 mb-2">Easy Integration</h3>
            <p className="text-sm text-indigo-800">
              Simple widget code to embed on any website
            </p>
          </div>
        </div>

        {/* New chatbot modal */}
        {showNewBot && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-md w-full p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Create New Chatbot
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Chatbot Name
                  </label>
                  <input
                    type="text"
                    value={newBot.name}
                    onChange={(e) => setNewBot({ ...newBot, name: e.target.value })}
                    placeholder="Customer Support Bot"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    System Prompt
                  </label>
                  <textarea
                    value={newBot.systemPrompt}
                    onChange={(e) =>
                      setNewBot({ ...newBot, systemPrompt: e.target.value })
                    }
                    placeholder="You are a helpful customer support assistant..."
                    rows={4}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Voice
                  </label>
                  <select
                    value={newBot.voiceId}
                    onChange={(e) => setNewBot({ ...newBot, voiceId: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                  >
                    <option value="alloy">Alloy</option>
                    <option value="echo">Echo</option>
                    <option value="fable">Fable</option>
                    <option value="nova">Nova</option>
                  </select>
                </div>
              </div>
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => setShowNewBot(false)}
                  className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateBot}
                  className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  Create
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
