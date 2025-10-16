import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// Mock STT service - In production, this would integrate with actual STT APIs
async function transcribeAudio(audioUrl: string, settings: Record<string, unknown>) {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 5000))
  
  // Mock response - in production this would return actual transcription
  const mockTranscript = `This is a sample transcription of the uploaded audio file. The speech-to-text engine has processed the audio and converted it to text with high accuracy. ${settings.enableDiarization ? 'Speaker 1: Hello, how are you today? Speaker 2: I am doing well, thank you for asking.' : 'The transcription includes proper punctuation and formatting.'}`
  
  return {
    transcript: mockTranscript,
    confidence: 0.95,
    duration: 120, // Mock duration in seconds
    wordCount: mockTranscript.split(' ').length,
    speakers: settings.enableDiarization ? 2 : 1
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { audioUrl, language = 'auto', enableDiarization = false } = await request.json()

    if (!audioUrl) {
      return NextResponse.json(
        { error: 'Audio URL is required' },
        { status: 400 }
      )
    }

    // Get user to check credits
    const user = await prisma.user.findUnique({
      where: { id: session.user.id }
    })

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Calculate credits needed (1 credit per minute of audio)
    const creditsNeeded = 2 // Mock: assume 2 minutes of audio

    if (user.creditsBalance < creditsNeeded) {
      return NextResponse.json(
        { error: 'Insufficient credits' },
        { status: 402 }
      )
    }

    // Create STT job
    const job = await prisma.job.create({
      data: {
        type: 'stt',
        status: 'processing',
        inputAudio: audioUrl,
        settings: JSON.stringify({ language, enableDiarization }),
        creditsUsed: creditsNeeded,
        userId: user.id
      }
    })

    // Transcribe audio (mock)
    const result = await transcribeAudio(audioUrl, { language, enableDiarization })

    // Update job with results
    const completedJob = await prisma.job.update({
      where: { id: job.id },
      data: {
        status: 'completed',
        outputText: result.transcript
      }
    })

    // Deduct credits from user
    await prisma.user.update({
      where: { id: user.id },
      data: {
        creditsBalance: user.creditsBalance - creditsNeeded,
        creditsUsed: user.creditsUsed + creditsNeeded
      }
    })

    // Log usage
    await prisma.usageLog.create({
      data: {
        operation: 'stt',
        credits: creditsNeeded,
        inputSize: result.duration,
        outputSize: result.wordCount,
        userId: user.id,
        jobId: job.id
      }
    })

    return NextResponse.json({
      jobId: completedJob.id,
      transcript: result.transcript,
      confidence: result.confidence,
      duration: result.duration,
      wordCount: result.wordCount,
      speakers: result.speakers,
      creditsUsed: creditsNeeded,
      remainingCredits: user.creditsBalance - creditsNeeded
    })

  } catch (error) {
    console.error('STT error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}