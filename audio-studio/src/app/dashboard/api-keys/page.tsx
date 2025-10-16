'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import DashboardLayout from '@/components/DashboardLayout'
import { Zap, Plus, Copy, Trash2, Eye, EyeOff } from 'lucide-react'
import { toast } from 'sonner'

export default function ApiKeysPage() {
  const { status } = useSession()
  const router = useRouter()
  const [apiKeys, setApiKeys] = useState<any[]>([
    {
      id: '1',
      name: 'Production Key',
      key: 'sk_prod_1234567890abcdef',
      lastUsed: new Date(),
      createdAt: new Date(),
    },
  ])
  const [showNewKey, setShowNewKey] = useState(false)
  const [newKeyName, setNewKeyName] = useState('')
  const [visibleKeys, setVisibleKeys] = useState<Set<string>>(new Set())

  if (status === 'unauthenticated') {
    router.push('/login')
    return null
  }

  const handleCreateKey = () => {
    if (!newKeyName.trim()) {
      toast.error('Please enter a key name')
      return
    }

    const key = {
      id: Date.now().toString(),
      name: newKeyName,
      key: `sk_${Math.random().toString(36).substring(2, 15)}`,
      lastUsed: null,
      createdAt: new Date(),
    }

    setApiKeys([...apiKeys, key])
    setShowNewKey(false)
    setNewKeyName('')
    toast.success('API key created successfully')
  }

  const handleCopyKey = (key: string) => {
    navigator.clipboard.writeText(key)
    toast.success('API key copied to clipboard')
  }

  const handleDeleteKey = (id: string) => {
    setApiKeys(apiKeys.filter((k) => k.id !== id))
    toast.success('API key deleted')
  }

  const toggleKeyVisibility = (id: string) => {
    const newVisible = new Set(visibleKeys)
    if (newVisible.has(id)) {
      newVisible.delete(id)
    } else {
      newVisible.add(id)
    }
    setVisibleKeys(newVisible)
  }

  const maskKey = (key: string) => {
    return `${key.substring(0, 7)}${'*'.repeat(20)}`
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center">
              <Zap className="mr-3 h-8 w-8 text-yellow-600" />
              API Keys
            </h1>
            <p className="text-gray-600 mt-2">
              Manage your API keys for programmatic access
            </p>
          </div>
          <button
            onClick={() => setShowNewKey(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            New API Key
          </button>
        </div>

        {/* API documentation */}
        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200 mb-6">
          <h3 className="font-semibold text-blue-900 mb-2">Getting Started</h3>
          <p className="text-sm text-blue-800 mb-3">
            Use these API keys to authenticate requests to the Audio Studio API.
          </p>
          <a
            href="/docs/api"
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            View API Documentation →
          </a>
        </div>

        {/* API keys list */}
        {apiKeys.length > 0 ? (
          <div className="space-y-4">
            {apiKeys.map((key) => (
              <div
                key={key.id}
                className="bg-white rounded-xl p-6 border border-gray-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{key.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Created {key.createdAt.toLocaleDateString()}
                      {key.lastUsed && (
                        <> • Last used {key.lastUsed.toLocaleDateString()}</>
                      )}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDeleteKey(key.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 flex items-center justify-between">
                  <code className="text-sm text-gray-900 font-mono">
                    {visibleKeys.has(key.id) ? key.key : maskKey(key.key)}
                  </code>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => toggleKeyVisibility(key.id)}
                      className="p-2 text-gray-600 hover:bg-gray-200 rounded"
                    >
                      {visibleKeys.has(key.id) ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                    <button
                      onClick={() => handleCopyKey(key.key)}
                      className="p-2 text-gray-600 hover:bg-gray-200 rounded"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <Zap className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No API keys yet
            </h3>
            <p className="text-gray-600 mb-4">
              Create your first API key to start using the API
            </p>
            <button
              onClick={() => setShowNewKey(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Create API Key
            </button>
          </div>
        )}

        {/* New API key modal */}
        {showNewKey && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-md w-full p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Create New API Key
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Key Name
                  </label>
                  <input
                    type="text"
                    value={newKeyName}
                    onChange={(e) => setNewKeyName(e.target.value)}
                    placeholder="Production Key"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    A descriptive name to help you identify this key
                  </p>
                </div>
              </div>
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => setShowNewKey(false)}
                  className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateKey}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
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
