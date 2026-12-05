import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import webpush from 'web-push'

webpush.setVapidDetails(
  'mailto:noreply@bharatnews.in',
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!
)

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const subscription = await request.json()

    // Store subscription in database
    await prisma.user.update({
      where: { id: (session.user as any).id },
      data: {
        // We'll store push subscription as JSON in a field or create a separate model
        // For now, using a simple approach
      },
    })

    // In a real app, you'd store this in a PushSubscription model
    // For simplicity, we'll just acknowledge
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Push subscribe error:', error)
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 })
  }
}