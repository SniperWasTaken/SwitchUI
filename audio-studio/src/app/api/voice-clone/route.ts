import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { CREDIT_COSTS } from '@/lib/credits'

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()
    const name = formData.get('name') as string
    const description = formData.get('description') as string
    const type = formData.get('type') as 'INSTANT' | 'PROFESSIONAL'
    const language = formData.get('language') as string
    const audioFiles = formData.getAll('audio') as File[]

    if (!name || !type || audioFiles.length === 0) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Calculate credits based on type
    const creditsNeeded =
      type === 'INSTANT'
        ? CREDIT_COSTS.VOICE_CLONE_INSTANT
        : CREDIT_COSTS.VOICE_CLONE_PROFESSIONAL

    if (user.credits < creditsNeeded) {
      return NextResponse.json(
        { error: 'Insufficient credits' },
        { status: 402 }
      )
    }

    // Upload audio files (mock)
    const sampleUrls = await Promise.all(
      audioFiles.map(async (file) => {
        return `https://example.com/voice-samples/${Date.now()}_${file.name}`
      })
    )

    // Create voice clone record
    const voiceClone = await prisma.voiceClone.create({
      data: {
        userId: user.id,
        name,
        description,
        type,
        language: language || 'en',
        sampleUrls,
        status: type === 'INSTANT' ? 'PROCESSING' : 'PENDING',
      },
    })

    // Deduct credits and log usage
    await prisma.user.update({
      where: { id: user.id },
      data: {
        credits: user.credits - creditsNeeded,
        usedCredits: user.usedCredits + creditsNeeded,
      },
    })

    await prisma.usageLog.create({
      data: {
        userId: user.id,
        type: 'VOICE_CLONE',
        credits: creditsNeeded,
        details: {
          name,
          type,
          sampleCount: audioFiles.length,
        },
      },
    })

    // Simulate processing for instant clones
    if (type === 'INSTANT') {
      setTimeout(async () => {
        await prisma.voiceClone.update({
          where: { id: voiceClone.id },
          data: {
            status: 'COMPLETED',
            modelUrl: `https://example.com/voice-models/${voiceClone.id}`,
          },
        })
      }, 5000)
    }

    return NextResponse.json({
      success: true,
      voiceCloneId: voiceClone.id,
      status: voiceClone.status,
      creditsUsed: creditsNeeded,
      remainingCredits: user.credits - creditsNeeded,
    })
  } catch (error) {
    console.error('Voice clone error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const voiceClones = await prisma.voiceClone.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ voiceClones })
  } catch (error) {
    console.error('Get voice clones error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
