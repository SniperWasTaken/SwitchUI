import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const ttsRequestSchema = z.object({
  text: z.string().min(1, 'Text is required'),
  voiceId: z.string().min(1, 'Voice ID is required'),
  settings: z.object({
    speed: z.number().min(0.5).max(2).default(1),
    pitch: z.number().min(-12).max(12).default(0),
    volume: z.number().min(0).max(100).default(80),
    emotion: z.string().optional(),
    language: z.string().optional(),
  }).optional(),
  format: z.enum(['mp3', 'wav', 'flac', 'm4a']).default('mp3'),
  quality: z.enum(['low', 'medium', 'high']).default('high'),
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
    const { text, voiceId, settings = {}, format, quality } = ttsRequestSchema.parse(body)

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

    // Calculate credits needed (roughly 1 credit per character)
    const creditsNeeded = Math.ceil(text.length * 1.2) // Add 20% buffer

    if (user.creditsRemaining < creditsNeeded) {
      return NextResponse.json(
        { error: 'Insufficient credits', required: creditsNeeded, available: user.creditsRemaining },
        { status: 400 }
      )
    }

    // Get voice details
    const voice = await prisma.voice.findUnique({
      where: { id: voiceId }
    })

    if (!voice) {
      return NextResponse.json(
        { error: 'Voice not found' },
        { status: 404 }
      )
    }

    // Create job
    const job = await prisma.job.create({
      data: {
        type: 'tts',
        status: 'pending',
        input: {
          text,
          voiceId,
          settings,
          format,
          quality
        },
        creditsUsed: creditsNeeded,
        userId: user.id
      }
    })

    // In a real implementation, this would queue the job for processing
    // For now, we'll simulate the processing
    setTimeout(async () => {
      try {
        // Simulate TTS processing
        const audioUrl = `https://api.audioaistudio.com/generated/${job.id}.${format}`
        
        // Update job as completed
        await prisma.job.update({
          where: { id: job.id },
          data: {
            status: 'completed',
            output: {
              audioUrl,
              duration: Math.ceil(text.length / 15), // Rough estimate
              format,
              quality,
              size: Math.ceil(text.length * 0.1) // Rough estimate in KB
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
            type: 'tts',
            credits: creditsNeeded,
            details: {
              textLength: text.length,
              voiceId,
              format,
              quality
            },
            userId: user.id,
            jobId: job.id
          }
        })

      } catch (error) {
        console.error('TTS processing error:', error)
        
        // Mark job as failed
        await prisma.job.update({
          where: { id: job.id },
          data: {
            status: 'failed',
            error: 'Processing failed'
          }
        })
      }
    }, 2000) // 2 second delay to simulate processing

    return NextResponse.json({
      jobId: job.id,
      status: 'processing',
      estimatedTime: 2, // seconds
      creditsUsed: creditsNeeded
    })

  } catch (error) {
    console.error('TTS generation error:', error)
    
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