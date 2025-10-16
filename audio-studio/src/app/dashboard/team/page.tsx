'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import DashboardLayout from '@/components/DashboardLayout'
import { Users, Plus, Mail, Crown, Edit2, Trash2 } from 'lucide-react'
import { toast } from 'sonner'

export default function TeamPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [members, setMembers] = useState<any[]>([
    {
      id: '1',
      name: session?.user?.name || 'You',
      email: session?.user?.email || '',
      role: 'OWNER',
      joinedAt: new Date(),
    },
  ])
  const [showInvite, setShowInvite] = useState(false)
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole, setInviteRole] = useState('EDITOR')

  if (status === 'unauthenticated') {
    router.push('/login')
    return null
  }

  const handleInvite = () => {
    if (!inviteEmail.trim()) {
      toast.error('Please enter an email address')
      return
    }

    toast.success('Invitation sent successfully')
    setShowInvite(false)
    setInviteEmail('')
  }

  const roleColors: Record<string, string> = {
    OWNER: 'bg-purple-100 text-purple-700',
    ADMIN: 'bg-blue-100 text-blue-700',
    EDITOR: 'bg-green-100 text-green-700',
    VIEWER: 'bg-gray-100 text-gray-700',
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center">
              <Users className="mr-3 h-8 w-8 text-purple-600" />
              Team
            </h1>
            <p className="text-gray-600 mt-2">
              Manage your team members and their access
            </p>
          </div>
          <button
            onClick={() => setShowInvite(true)}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            Invite Member
          </button>
        </div>

        {/* Team info */}
        <div className="bg-purple-50 rounded-xl p-6 border border-purple-200 mb-6">
          <h3 className="font-semibold text-purple-900 mb-2">
            Team Plan: Scale
          </h3>
          <p className="text-sm text-purple-800">
            3 seats available • Upgrade to add more team members
          </p>
        </div>

        {/* Team members */}
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="font-semibold text-gray-900">Team Members</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {members.map((member) => (
              <div key={member.id} className="p-6 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center text-white font-semibold">
                    {member.name[0]}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <p className="font-medium text-gray-900">{member.name}</p>
                      {member.role === 'OWNER' && (
                        <Crown className="h-4 w-4 text-yellow-600" />
                      )}
                    </div>
                    <p className="text-sm text-gray-500">{member.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      roleColors[member.role]
                    }`}
                  >
                    {member.role}
                  </span>
                  {member.role !== 'OWNER' && (
                    <>
                      <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition">
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Role descriptions */}
        <div className="mt-6 bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-4">Role Permissions</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-start">
              <div className="w-24 font-medium text-gray-700">Owner</div>
              <div className="text-gray-600">
                Full access including billing and team management
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-24 font-medium text-gray-700">Admin</div>
              <div className="text-gray-600">
                Can manage team members and all projects
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-24 font-medium text-gray-700">Editor</div>
              <div className="text-gray-600">
                Can create and edit projects
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-24 font-medium text-gray-700">Viewer</div>
              <div className="text-gray-600">
                Can view projects but cannot make changes
              </div>
            </div>
          </div>
        </div>

        {/* Invite modal */}
        {showInvite && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-md w-full p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Invite Team Member
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="colleague@example.com"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Role
                  </label>
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                  >
                    <option value="ADMIN">Admin</option>
                    <option value="EDITOR">Editor</option>
                    <option value="VIEWER">Viewer</option>
                  </select>
                </div>
              </div>
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => setShowInvite(false)}
                  className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleInvite}
                  className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition flex items-center justify-center"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Send Invite
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
