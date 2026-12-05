import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { Language, Category } from '@prisma/client'
import { INDIAN_LANGUAGES } from '@/lib/languages'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams

  const query = searchParams.get('q')?.trim() || ''
  const category = searchParams.get('category') as Category | null
  const langParam = searchParams.get('lang')
  const dateRange = searchParams.get('date') || 'week'
  const sortBy = searchParams.get('sort') || 'relevance'
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '20')

  if (!query) {
    return NextResponse.json({ articles: [], total: 0, page: 1, totalPages: 0, query: '' })
  }

  // Parse languages
  let languages: Language[] = []
  if (langParam) {
    languages = langParam.split(',').map(l => l.toUpperCase() as Language).filter(l =>
      INDIAN_LANGUAGES.some(lang => lang.code === l)
    )
  }

  // Date filter
  const now = new Date()
  let dateFilter: Date | undefined
  switch (dateRange) {
    case 'day':
      dateFilter = new Date(now.getTime() - 24 * 60 * 60 * 1000)
      break
    case 'week':
      dateFilter = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
      break
    case 'month':
      dateFilter = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
      break
    case 'year':
      dateFilter = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000)
      break
  }

  // Build where clause
  const where: any = {
    status: 'PUBLISHED',
    OR: [
      { title: { contains: query, mode: 'insensitive' } },
      { excerpt: { contains: query, mode: 'insensitive' } },
      { content: { contains: query, mode: 'insensitive' } },
      { tags: { hasSome: query.split(' ') } },
    ],
  }

  if (languages.length > 0) {
    where.language = { in: languages }
  }

  if (category) {
    where.category = category
  }

  if (dateFilter) {
    where.publishedAt = { gte: dateFilter }
  }

  // Determine orderBy
  let orderBy: any = { publishedAt: 'desc' }
  if (sortBy === 'date') {
    orderBy = { publishedAt: 'desc' }
  } else if (sortBy === 'oldest') {
    orderBy = { publishedAt: 'asc' }
  } else if (sortBy === 'popular') {
    orderBy = { viewCount: 'desc' }
  }
  // For 'relevance', we'll do a simple text search and sort by publishedAt
  // In production, you'd use full-text search (PostgreSQL) or MeiliSearch/Algolia

  const skip = (page - 1) * limit

  const [articles, total] = await Promise.all([
    prisma.article.findMany({
      where,
      orderBy,
      skip,
      take: limit,
      select: {
        id: true,
        guid: true,
        title: true,
        slug: true,
        excerpt: true,
        imageUrl: true,
        imageAlt: true,
        sourceName: true,
        sourceUrl: true,
        authorName: true,
        language: true,
        category: true,
        publishedAt: true,
        isBreaking: true,
        isFeatured: true,
        viewCount: true,
        tags: true,
      },
    }),
    prisma.article.count({ where }),
  ])

  return NextResponse.json({
    articles,
    total,
    page,
    totalPages: Math.ceil(total / limit),
    query,
  })
}