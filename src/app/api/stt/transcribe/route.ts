import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const sttRequestSchema = z.object({
  audioUrl: z.string().url('Valid audio URL is required'),
  language: z.string().optional().default('en'),
  settings: z.object({
    enablePunctuation: z.boolean().default(true),
    enableSpeakerDiarization: z.boolean().default(false),
    enableTimestamps: z.boolean().default(true),
    enableProfanityFilter: z.boolean().default(false),
    customVocabulary: z.array(z.string()).optional(),
  }).optional(),
  format: z.enum(['json', 'srt', 'vtt', 'txt']).default('json'),
})

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession()
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { audioUrl, language, settings = {}, format } = sttRequestSchema.parse(body)

    // Get user and check credits
    const user = await prisma.user.findUnique({
      where: { id: session.user.id }
    })

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Calculate credits needed (roughly 1 credit per second of audio)
    // We'll estimate duration based on file size for now
    const estimatedDuration = 60 // This should be calculated from actual audio file
    const creditsNeeded = Math.ceil(estimatedDuration * 1.5) // Add 50% buffer

    if (user.creditsRemaining < creditsNeeded) {
      return NextResponse.json(
        { error: 'Insufficient credits', required: creditsNeeded, available: user.creditsRemaining },
        { status: 400 }
      )
    }

    // Create job
    const job = await prisma.job.create({
      data: {
        type: 'stt',
        status: 'pending',
        input: {
          audioUrl,
          language,
          settings,
          format
        },
        creditsUsed: creditsNeeded,
        userId: user.id
      }
    })

    // In a real implementation, this would queue the job for processing
    // For now, we'll simulate the processing
    setTimeout(async () => {
      try {
        // Simulate STT processing
        const transcription = {
          text: "This is a sample transcription of the uploaded audio file. The transcription includes punctuation and proper formatting as requested.",
          confidence: 0.95,
          language: language,
          duration: estimatedDuration,
          words: [
            {
              word: "This",
              start: 0.0,
              end: 0.5,
              confidence: 0.98
            },
            {
              word: "is",
              start: 0.5,
              end: 0.8,
              confidence: 0.99
            },
            {
              word: "a",
              start: 0.8,
              end: 1.0,
              confidence: 0.97
            },
            // ... more words
          ],
          speakers: settings.enableSpeakerDiarization ? [
            {
              speaker: "Speaker 1",
              start: 0.0,
              end: estimatedDuration,
              confidence: 0.95
            }
          ] : undefined
        }

        const transcriptUrl = `https://api.audioaistudio.com/transcripts/${job.id}.${format}`
        
        // Update job as completed
        await prisma.job.update({
          where: { id: job.id },
          data: {
            status: 'completed',
            output: {
              transcription,
              transcriptUrl,
              format,
              duration: estimatedDuration,
              wordCount: transcription.words.length
            },
            completedAt: new Date()
          }
        })

        // Deduct credits from user
        await prisma.user.update({
          where: { id: user.id },
          data: {
            creditsRemaining: user.creditsRemaining - creditsNeeded,
            creditsUsed: user.creditsUsed + creditsNeeded
          }
        })

        // Log usage
        await prisma.usageLog.create({
          data: {
            type: 'stt',
            credits: creditsNeeded,
            details: {
              audioUrl,
              language,
              duration: estimatedDuration,
              format
            },
            userId: user.id,
            jobId: job.id
          }
        })

      } catch (error) {
        console.error('STT processing error:', error)
        
        // Mark job as failed
        await prisma.job.update({
          where: { id: job.id },
          data: {
            status: 'failed',
            error: 'Processing failed'
          }
        })
      }
    }, 3000) // 3 second delay to simulate processing

    return NextResponse.json({
      jobId: job.id,
      status: 'processing',
      estimatedTime: 3, // seconds
      creditsUsed: creditsNeeded
    })

  } catch (error) {
    console.error('STT transcription error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request data', details: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}