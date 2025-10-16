import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession()
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const language = searchParams.get('language')
    const gender = searchParams.get('gender')
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')

    // Build where clause
    const where: any = {
      OR: [
        { isPublic: true },
        { userId: session.user.id }
      ]
    }

    if (language) {
      where.language = language
    }

    if (gender) {
      where.gender = gender
    }

    if (category) {
      where.category = category
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } }
      ]
    }

    // Get voices with pagination
    const [voices, total] = await Promise.all([
      prisma.voice.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: [
          { isPublic: 'desc' },
          { usageCount: 'desc' },
          { createdAt: 'desc' }
        ]
      }),
      prisma.voice.count({ where })
    ])

    return NextResponse.json({
      voices,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error('Get voices error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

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
    const {
      name,
      description,
      language = 'en',
      gender,
      age,
      accent,
      category,
      settings = {},
      sampleUrl,
      previewUrl
    } = body

    // Create voice
    const voice = await prisma.voice.create({
      data: {
        name,
        description,
        language,
        gender,
        age,
        accent,
        category,
        settings,
        sampleUrl,
        previewUrl,
        userId: session.user.id
      }
    })

    return NextResponse.json(voice)

  } catch (error) {
    console.error('Create voice error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}