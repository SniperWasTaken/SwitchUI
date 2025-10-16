import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        credits: true,
        monthlyCredits: true,
        usedCredits: true,
        subscriptionTier: true,
        creditResetDate: true,
      },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Check if credits need to be reset
    const now = new Date()
    if (user.creditResetDate && user.creditResetDate <= now) {
      const updatedUser = await prisma.user.update({
        where: { id: session.user.id },
        data: {
          credits: user.monthlyCredits,
          usedCredits: 0,
          creditResetDate: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000),
        },
      })
      return NextResponse.json({
        credits: updatedUser.credits,
        monthlyCredits: updatedUser.monthlyCredits,
        usedCredits: updatedUser.usedCredits,
        subscriptionTier: updatedUser.subscriptionTier,
        creditResetDate: updatedUser.creditResetDate,
      })
    }

    return NextResponse.json(user)
  } catch (error) {
    console.error('Get credits error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
