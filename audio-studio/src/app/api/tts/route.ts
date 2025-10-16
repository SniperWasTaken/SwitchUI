import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { calculateCreditsUsed } from '@/lib/credits'

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { text, voice, language, speed, pitch, ssml } = await request.json()

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 })
    }

    // Get user
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Calculate credits needed
    const creditsNeeded = calculateCreditsUsed('TTS', text.length)

    if (user.credits < creditsNeeded) {
      return NextResponse.json(
        { error: 'Insufficient credits' },
        { status: 402 }
      )
    }

    // Mock TTS processing - in production, integrate with actual TTS service
    const audioUrl = await mockTTSProcessing(text, voice, language, speed, pitch, ssml)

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
        type: 'TTS',
        credits: creditsNeeded,
        details: {
          text: text.substring(0, 100),
          voice,
          language,
          characterCount: text.length,
        },
      },
    })

    // Create audio file record
    const audioFile = await prisma.audioFile.create({
      data: {
        userId: user.id,
        filename: `tts_${Date.now()}.mp3`,
        url: audioUrl,
        duration: text.length / 15, // Rough estimate
        format: 'mp3',
        size: Math.floor(text.length * 100),
        type: 'TTS',
        metadata: { voice, language, speed, pitch },
      },
    })

    return NextResponse.json({
      success: true,
      audioUrl,
      audioFileId: audioFile.id,
      creditsUsed: creditsNeeded,
      remainingCredits: user.credits - creditsNeeded,
    })
  } catch (error) {
    console.error('TTS error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Mock TTS processing function
async function mockTTSProcessing(
  text: string,
  voice?: string,
  language?: string,
  speed?: number,
  pitch?: number,
  ssml?: boolean
): Promise<string> {
  // In production, this would call actual TTS service
  // For now, return a mock URL
  return `https://example.com/audio/tts_${Date.now()}.mp3`
}
