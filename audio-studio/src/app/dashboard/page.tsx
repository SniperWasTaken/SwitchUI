'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import DashboardLayout from '@/components/DashboardLayout'
import {
  Mic2,
  FileText,
  Wand2,
  Video,
  TrendingUp,
  Clock,
  Zap,
  ArrowRight,
} from 'lucide-react'
import { formatCredits } from '@/lib/utils'

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [credits, setCredits] = useState<any>(null)
  const [projects, setProjects] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    }
  }, [status, router])

  useEffect(() => {
    if (status === 'authenticated') {
      fetchDashboardData()
    }
  }, [status])

  const fetchDashboardData = async () => {
    try {
      const [creditsRes, projectsRes] = await Promise.all([
        fetch('/api/user/credits'),
        fetch('/api/projects'),
      ])

      if (creditsRes.ok) {
        const creditsData = await creditsRes.json()
        setCredits(creditsData)
      }

      if (projectsRes.ok) {
        const projectsData = await projectsRes.json()
        setProjects(projectsData.projects.slice(0, 5))
      }
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const quickActions = [
    {
      name: 'Generate Speech',
      description: 'Convert text to natural speech',
      icon: Mic2,
      href: '/dashboard/tts',
      color: 'blue',
    },
    {
      name: 'Transcribe Audio',
      description: 'Convert speech to text',
      icon: FileText,
      href: '/dashboard/stt',
      color: 'green',
    },
    {
      name: 'Clone Voice',
      description: 'Create custom voice models',
      icon: Wand2,
      href: '/dashboard/voice-clone',
      color: 'purple',
    },
    {
      name: 'Dub Video',
      description: 'Automated video dubbing',
      icon: Video,
      href: '/dashboard/dubbing',
      color: 'pink',
    },
  ]

  const stats = [
    {
      name: 'Available Credits',
      value: credits ? formatCredits(credits.credits) : '...',
      icon: Zap,
      color: 'blue',
    },
    {
      name: 'Used This Month',
      value: credits ? formatCredits(credits.usedCredits) : '...',
      icon: TrendingUp,
      color: 'green',
    },
    {
      name: 'Total Projects',
      value: projects.length,
      icon: FileText,
      color: 'purple',
    },
    {
      name: 'Subscription',
      value: credits?.subscriptionTier || 'FREE',
      icon: Clock,
      color: 'pink',
    },
  ]

  if (status === 'loading' || loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {session?.user?.name || 'there'}!
          </h1>
          <p className="text-gray-600 mt-2">
            Here's what's happening with your audio projects today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div
              key={stat.name}
              className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg bg-${stat.color}-50`}>
                  <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action) => (
              <button
                key={action.name}
                onClick={() => router.push(action.href)}
                className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg hover:border-blue-300 transition text-left group"
              >
                <div className={`inline-flex p-3 rounded-lg bg-${action.color}-50 mb-4`}>
                  <action.icon className={`h-6 w-6 text-${action.color}-600`} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition">
                  {action.name}
                </h3>
                <p className="text-sm text-gray-600">{action.description}</p>
                <div className="mt-4 flex items-center text-blue-600 text-sm font-medium">
                  Get started
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Projects */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Recent Projects</h2>
            <button
              onClick={() => router.push('/dashboard/projects')}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              View all
            </button>
          </div>
          {projects.length > 0 ? (
            <div className="bg-white rounded-xl border border-gray-200">
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  className={`p-4 hover:bg-gray-50 cursor-pointer transition ${
                    index !== projects.length - 1 ? 'border-b border-gray-200' : ''
                  }`}
                  onClick={() => router.push(`/dashboard/projects/${project.id}`)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{project.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {project.type} • Updated{' '}
                        {new Date(project.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-gray-400" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No projects yet
              </h3>
              <p className="text-gray-600 mb-4">
                Start creating amazing audio content
              </p>
              <button
                onClick={() => router.push('/dashboard/tts')}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Create Your First Project
              </button>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
