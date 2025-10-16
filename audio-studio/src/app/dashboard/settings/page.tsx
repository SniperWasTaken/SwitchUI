'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import DashboardLayout from '@/components/DashboardLayout'
import { Settings as SettingsIcon, User, Bell, Shield, Trash2 } from 'lucide-react'
import { toast } from 'sonner'

export default function SettingsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [notifications, setNotifications] = useState({
    email: true,
    credits: true,
    usage: false,
  })

  useEffect(() => {
    if (session?.user) {
      setName(session.user.name || '')
      setEmail(session.user.email || '')
    }
  }, [session])

  if (status === 'unauthenticated') {
    router.push('/login')
    return null
  }

  const handleSaveProfile = () => {
    toast.success('Profile updated successfully')
  }

  const handleSaveNotifications = () => {
    toast.success('Notification preferences saved')
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 flex items-center">
            <SettingsIcon className="mr-3 h-8 w-8 text-gray-600" />
            Settings
          </h1>
          <p className="text-gray-600 mt-2">Manage your account settings and preferences</p>
        </div>

        <div className="space-y-6">
          {/* Profile */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center mb-6">
              <User className="h-6 w-6 text-blue-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-900">Profile</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
              <button
                onClick={handleSaveProfile}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Save Changes
              </button>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center mb-6">
              <Bell className="h-6 w-6 text-blue-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-900">Notifications</h2>
            </div>
            <div className="space-y-4">
              <label className="flex items-start">
                <input
                  type="checkbox"
                  checked={notifications.email}
                  onChange={(e) =>
                    setNotifications({ ...notifications, email: e.target.checked })
                  }
                  className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <div className="ml-3">
                  <span className="text-gray-900 font-medium">Email Notifications</span>
                  <p className="text-sm text-gray-500 mt-1">
                    Receive important updates via email
                  </p>
                </div>
              </label>
              <label className="flex items-start">
                <input
                  type="checkbox"
                  checked={notifications.credits}
                  onChange={(e) =>
                    setNotifications({ ...notifications, credits: e.target.checked })
                  }
                  className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <div className="ml-3">
                  <span className="text-gray-900 font-medium">Credit Alerts</span>
                  <p className="text-sm text-gray-500 mt-1">
                    Get notified when you're running low on credits
                  </p>
                </div>
              </label>
              <label className="flex items-start">
                <input
                  type="checkbox"
                  checked={notifications.usage}
                  onChange={(e) =>
                    setNotifications({ ...notifications, usage: e.target.checked })
                  }
                  className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <div className="ml-3">
                  <span className="text-gray-900 font-medium">Usage Reports</span>
                  <p className="text-sm text-gray-500 mt-1">
                    Receive monthly usage reports
                  </p>
                </div>
              </label>
              <button
                onClick={handleSaveNotifications}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Save Preferences
              </button>
            </div>
          </div>

          {/* Security */}
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center mb-6">
              <Shield className="h-6 w-6 text-blue-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-900">Security</h2>
            </div>
            <div className="space-y-4">
              <button className="w-full text-left bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition">
                <div className="font-medium text-gray-900 mb-1">Change Password</div>
                <div className="text-sm text-gray-500">
                  Update your password to keep your account secure
                </div>
              </button>
              <button className="w-full text-left bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition">
                <div className="font-medium text-gray-900 mb-1">
                  Two-Factor Authentication
                </div>
                <div className="text-sm text-gray-500">
                  Add an extra layer of security to your account
                </div>
              </button>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-white rounded-xl p-6 border-2 border-red-200">
            <div className="flex items-center mb-6">
              <Trash2 className="h-6 w-6 text-red-600 mr-2" />
              <h2 className="text-xl font-semibold text-red-900">Danger Zone</h2>
            </div>
            <button className="bg-red-50 text-red-600 px-6 py-2 rounded-lg hover:bg-red-100 transition">
              Delete Account
            </button>
            <p className="text-sm text-gray-500 mt-2">
              Once you delete your account, there is no going back. Please be certain.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
