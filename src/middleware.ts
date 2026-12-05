import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'
import { INDIAN_LANGUAGES, LanguageCode } from '@/lib/languages'

const PUBLIC_PATHS = [
  '/api/auth',
  '/api/rss',
  '/api/sitemap',
  '/api/robots',
  '/api/search',
  '/_next',
  '/favicon.ico',
  '/robots.txt',
  '/sitemap.xml',
  '/manifest.json',
]

const isPublicPath = (path: string) => {
  return PUBLIC_PATHS.some(p => path.startsWith(p)) || path === '/'
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Skip public paths
  if (isPublicPath(pathname)) {
    return NextResponse.next()
  }

  // Language detection and redirect for root
  if (pathname === '/') {
    // Detect preferred language from Accept-Language header
    const acceptLanguage = request.headers.get('accept-language') || ''
    const browserLang = acceptLanguage.split(',')[0]?.slice(0, 2).toUpperCase()
    const langMap: Record<string, LanguageCode> = {
      'HI': 'HI', 'BN': 'BN', 'TE': 'TE', 'MR': 'MR', 'TA': 'TA',
      'GU': 'GU', 'UR': 'UR', 'KN': 'KN', 'OR': 'OR', 'ML': 'ML',
      'PA': 'PA', 'AS': 'AS', 'EN': 'EN',
    }
    const detectedLang = langMap[browserLang] || 'EN'
    const url = request.nextUrl.clone()
    url.pathname = `/${detectedLang.toLowerCase()}`
    return NextResponse.redirect(url)
  }

  // Check if path starts with a valid language code
  const pathParts = pathname.split('/').filter(Boolean)
  const firstPart = pathParts[0]?.toUpperCase()
  const isValidLang = INDIAN_LANGUAGES.some(l => l.code === firstPart)

  // If not a valid language prefix, redirect to English
  if (!isValidLang && pathname !== '/') {
    const url = request.nextUrl.clone()
    url.pathname = `/en${pathname}`
    return NextResponse.redirect(url)
  }

  // Auth check for protected routes
  const protectedPaths = ['/dashboard', '/settings', '/bookmarks', '/subscriptions', '/notifications']
  const isProtected = protectedPaths.some(p => pathname.startsWith(`/${firstPart?.toLowerCase()}${p}`) || pathname.startsWith(p))

  if (isProtected) {
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET })
    if (!token) {
      const url = request.nextUrl.clone()
      url.pathname = `/${firstPart?.toLowerCase() || 'en'}/auth/signin`
      url.searchParams.set('callbackUrl', pathname)
      return NextResponse.redirect(url)
    }
  }

  // Admin check
  const adminPaths = ['/admin']
  const isAdmin = adminPaths.some(p => pathname.startsWith(`/${firstPart?.toLowerCase()}${p}`))
  if (isAdmin) {
    const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET })
    if (!token || (token as any).role !== 'ADMIN') {
      return NextResponse.redirect(new URL(`/${firstPart?.toLowerCase() || 'en'}`, request.url))
    }
  }

  const response = NextResponse.next()

  // Add security headers
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-XSS-Protection', '1; mode=block')
  response.headers.set('Referrer-Policy', 'origin-when-cross-origin')
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$).*)',
  ],
}