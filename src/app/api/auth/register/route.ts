import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { hashPassword } from '@/lib/auth'
import { Language } from '@prisma/client'
import { INDIAN_LANGUAGES } from '@/lib/languages'

export async function POST(request: NextRequest) {
  try {
    const { name, email, password, preferredLang } = await request.json()

    // Validation
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Name, email, and password are required' },
        { status: 400 }
      )
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters' },
        { status: 400 }
      )
    }

    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
      return NextResponse.json(
        { error: 'Password must contain uppercase, lowercase, and number' },
        { status: 400 }
      )
    }

    // Validate language
    const validLang = INDIAN_LANGUAGES.some(l => l.code === preferredLang)
    const language = validLang ? preferredLang : 'EN'

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'This email is already registered' },
        { status: 409 }
      )
    }

    // Hash password
    const passwordHash = await hashPassword(password)

    // Create user
    const user = await prisma.user.create({
      data: {
        name: name.trim(),
        email: email.toLowerCase(),
        passwordHash,
        preferredLang: language as Language,
        emailVerified: null, // In production, send verification email
      },
    })

    // Create default subscription
    await prisma.subscription.create({
      data: {
        userId: user.id,
        language: language as Language,
        frequency: 'DAILY',
      },
    }).catch(() => {}) // Ignore if already exists

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        preferredLang: user.preferredLang,
      },
    }, { status: 201 })
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Registration failed. Please try again.' },
      { status: 500 }
    )
  }
}