import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession()
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const jobId = params.id

    // Get job details
    const job = await prisma.job.findFirst({
      where: {
        id: jobId,
        userId: session.user.id
      },
      include: {
        voiceClone: true
      }
    })

    if (!job) {
      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(job)

  } catch (error) {
    console.error('Get job error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession()
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const jobId = params.id

    // Check if job exists and belongs to user
    const job = await prisma.job.findFirst({
      where: {
        id: jobId,
        userId: session.user.id
      }
    })

    if (!job) {
      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      )
    }

    // Only allow deletion of pending or failed jobs
    if (job.status === 'processing') {
      return NextResponse.json(
        { error: 'Cannot delete job that is currently processing' },
        { status: 400 }
      )
    }

    // Delete job
    await prisma.job.delete({
      where: { id: jobId }
    })

    return NextResponse.json({ success: true })

  } catch (error) {
    console.error('Delete job error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}