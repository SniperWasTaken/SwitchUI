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

    const formData = await request.formData()
    const audioFile = formData.get('audio') as File
    const language = formData.get('language') as string
    const enableDiarization = formData.get('diarization') === 'true'

    if (!audioFile) {
      return NextResponse.json({ error: 'Audio file is required' }, { status: 400 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Mock audio duration (in production, get from actual file)
    const durationMinutes = 2.5

    const creditsNeeded = calculateCreditsUsed('STT', durationMinutes)

    if (user.credits < creditsNeeded) {
      return NextResponse.json(
        { error: 'Insufficient credits' },
        { status: 402 }
      )
    }

    // Mock STT processing
    const transcription = await mockSTTProcessing(audioFile, language, enableDiarization)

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
        type: 'STT',
        credits: creditsNeeded,
        details: {
          filename: audioFile.name,
          duration: durationMinutes,
          language,
          diarization: enableDiarization,
        },
      },
    })

    // Create transcription record
    const transcriptionRecord = await prisma.transcription.create({
      data: {
        userId: user.id,
        filename: audioFile.name,
        audioUrl: `https://example.com/audio/${audioFile.name}`,
        text: transcription.text,
        language: language || 'en',
        duration: durationMinutes,
        status: 'COMPLETED',
        metadata: {
          diarization: enableDiarization,
          segments: transcription.segments,
        },
      },
    })

    return NextResponse.json({
      success: true,
      transcriptionId: transcriptionRecord.id,
      text: transcription.text,
      segments: transcription.segments,
      creditsUsed: creditsNeeded,
      remainingCredits: user.credits - creditsNeeded,
    })
  } catch (error) {
    console.error('STT error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

async function mockSTTProcessing(file: File, language?: string, diarization?: boolean) {
  // Mock transcription result
  return {
    text: 'This is a mock transcription of the audio file. In production, this would be the actual transcribed text from the audio.',
    segments: [
      {
        start: 0,
        end: 3.5,
        text: 'This is a mock transcription of the audio file.',
        speaker: diarization ? 'Speaker 1' : undefined,
      },
      {
        start: 3.5,
        end: 8.2,
        text: 'In production, this would be the actual transcribed text from the audio.',
        speaker: diarization ? 'Speaker 1' : undefined,
      },
    ],
  }
}
