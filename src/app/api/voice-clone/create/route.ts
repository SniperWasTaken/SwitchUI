import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const voiceCloneRequestSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  cloneType: z.enum(['instant', 'professional']),
  trainingSamples: z.array(z.object({
    url: z.string().url(),
    duration: z.number().positive(),
    quality: z.enum(['low', 'medium', 'high']).default('high')
  })).min(1, 'At least one training sample is required'),
  settings: z.object({
    language: z.string().optional(),
    gender: z.string().optional(),
    age: z.string().optional(),
    accent: z.string().optional(),
  }).optional(),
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
    const { name, description, cloneType, trainingSamples, settings = {} } = voiceCloneRequestSchema.parse(body)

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

    // Calculate credits needed based on clone type and samples
    let creditsNeeded = 0
    if (cloneType === 'instant') {
      creditsNeeded = 1000 // Fixed cost for instant cloning
    } else {
      // Professional cloning costs more and depends on sample quality
      const totalDuration = trainingSamples.reduce((sum, sample) => sum + sample.duration, 0)
      creditsNeeded = Math.ceil(totalDuration * 100) // 100 credits per second
    }

    if (user.creditsRemaining < creditsNeeded) {
      return NextResponse.json(
        { error: 'Insufficient credits', required: creditsNeeded, available: user.creditsRemaining },
        { status: 400 }
      )
    }

    // Validate training samples
    const totalDuration = trainingSamples.reduce((sum, sample) => sum + sample.duration, 0)
    
    if (cloneType === 'instant' && totalDuration < 10) {
      return NextResponse.json(
        { error: 'Instant cloning requires at least 10 seconds of audio' },
        { status: 400 }
      )
    }

    if (cloneType === 'professional' && totalDuration < 60) {
      return NextResponse.json(
        { error: 'Professional cloning requires at least 60 seconds of audio' },
        { status: 400 }
      )
    }

    // Create voice clone record
    const voiceClone = await prisma.voiceClone.create({
      data: {
        name,
        description,
        cloneType,
        trainingSamples: {
          samples: trainingSamples,
          totalDuration,
          quality: trainingSamples[0]?.quality || 'high'
        },
        status: 'pending',
        userId: session.user.id
      }
    })

    // Create job for processing
    const job = await prisma.job.create({
      data: {
        type: 'voice_clone',
        status: 'pending',
        input: {
          voiceCloneId: voiceClone.id,
          cloneType,
          trainingSamples,
          settings
        },
        creditsUsed: creditsNeeded,
        userId: session.user.id,
        voiceCloneId: voiceClone.id
      }
    })

    // Update voice clone with job reference
    await prisma.voiceClone.update({
      where: { id: voiceClone.id },
      data: { jobId: job.id }
    })

    // In a real implementation, this would queue the job for processing
    // For now, we'll simulate the processing
    const processingTime = cloneType === 'instant' ? 5000 : 30000 // 5s for instant, 30s for professional
    
    setTimeout(async () => {
      try {
        // Simulate voice cloning processing
        const qualityScore = Math.random() * 0.3 + 0.7 // 0.7 to 1.0
        
        let voiceId = null
        if (qualityScore > 0.8) {
          // Create the generated voice
          const voice = await prisma.voice.create({
            data: {
              name: `${name} (Clone)`,
              description: description || `AI-generated voice clone of ${name}`,
              language: settings.language || 'en',
              gender: settings.gender,
              age: settings.age,
              accent: settings.accent,
              category: 'Custom',
              isClone: true,
              cloneType,
              trainingData: {
                originalName: name,
                cloneId: voiceClone.id,
                qualityScore
              },
              userId: session.user.id
            }
          })
          
          voiceId = voice.id
        }

        // Update voice clone
        await prisma.voiceClone.update({
          where: { id: voiceClone.id },
          data: {
            status: qualityScore > 0.8 ? 'completed' : 'failed',
            qualityScore: qualityScore > 0.8 ? qualityScore : null,
            voiceId,
            error: qualityScore <= 0.8 ? 'Quality score too low' : null
          }
        })

        // Update job
        await prisma.job.update({
          where: { id: job.id },
          data: {
            status: qualityScore > 0.8 ? 'completed' : 'failed',
            output: {
              voiceId,
              qualityScore: qualityScore > 0.8 ? qualityScore : null,
              error: qualityScore <= 0.8 ? 'Quality score too low' : null
            },
            completedAt: new Date()
          }
        })

        if (qualityScore > 0.8) {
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
              type: 'voice_clone',
              credits: creditsNeeded,
              details: {
                cloneType,
                totalDuration,
                qualityScore,
                voiceId
              },
              userId: session.user.id,
              jobId: job.id
            }
          })
        }

      } catch (error) {
        console.error('Voice cloning processing error:', error)
        
        // Mark job and voice clone as failed
        await Promise.all([
          prisma.job.update({
            where: { id: job.id },
            data: {
              status: 'failed',
              error: 'Processing failed'
            }
          }),
          prisma.voiceClone.update({
            where: { id: voiceClone.id },
            data: {
              status: 'failed',
              error: 'Processing failed'
            }
          })
        ])
      }
    }, processingTime)

    return NextResponse.json({
      voiceCloneId: voiceClone.id,
      jobId: job.id,
      status: 'processing',
      estimatedTime: Math.ceil(processingTime / 1000), // seconds
      creditsUsed: creditsNeeded
    })

  } catch (error) {
    console.error('Voice cloning error:', error)
    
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