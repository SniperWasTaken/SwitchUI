import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') // preset, instant_clone, professional_clone
    const language = searchParams.get('language')

    // Build query conditions
    const where: Record<string, unknown> = {
      OR: [
        { isPublic: true },
        { userId: session.user.id }
      ]
    }

    if (type) {
      where.type = type
    }

    if (language) {
      where.language = language
    }

    const voices = await prisma.voice.findMany({
      where,
      select: {
        id: true,
        name: true,
        description: true,
        language: true,
        gender: true,
        age: true,
        accent: true,
        type: true,
        isPublic: true,
        trainingStatus: true,
        createdAt: true
      },
      orderBy: [
        { isPublic: 'desc' },
        { createdAt: 'desc' }
      ]
    })

    return NextResponse.json({ voices })

  } catch (error) {
    console.error('Voices fetch error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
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

    const { 
      name, 
      description, 
      language, 
      gender, 
      age, 
      accent, 
      type, 
      sampleAudioUrls 
    } = await request.json()

    if (!name || !language || !type) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate voice cloning permissions
    if (type === 'professional_clone') {
      const user = await prisma.user.findUnique({
        where: { id: session.user.id }
      })

      if (!user || !['creator', 'pro', 'scale', 'business', 'enterprise'].includes(user.subscriptionTier)) {
        return NextResponse.json(
          { error: 'Professional voice cloning requires Creator plan or higher' },
          { status: 403 }
        )
      }
    }

    const voice = await prisma.voice.create({
      data: {
        name,
        description,
        language,
        gender,
        age,
        accent,
        type,
        sampleAudioUrls: sampleAudioUrls ? JSON.stringify(sampleAudioUrls) : null,
        trainingStatus: type === 'preset' ? 'completed' : 'pending',
        userId: session.user.id,
        isPublic: false
      }
    })

    return NextResponse.json({ voice })

  } catch (error) {
    console.error('Voice creation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}