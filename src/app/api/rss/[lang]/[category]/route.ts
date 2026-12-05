import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { Language, Category } from '@prisma/client'
import { getLanguage, INDIAN_LANGUAGES } from '@/lib/languages'
import RSS from 'rss'

const CATEGORY_MAP: Record<string, Category> = {
  'top-stories': 'TOP_STORIES',
  'india': 'INDIA',
  'world': 'WORLD',
  'politics': 'POLITICS',
  'business': 'BUSINESS',
  'technology': 'TECHNOLOGY',
  'sports': 'SPORTS',
  'entertainment': 'ENTERTAINMENT',
  'health': 'HEALTH',
  'science': 'SCIENCE',
  'lifestyle': 'LIFESTYLE',
  'education': 'EDUCATION',
  'environment': 'ENVIRONMENT',
  'opinion': 'OPINION',
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ lang: string; category: string }> }
) {
  const { lang, category } = await params
  const languageCode = lang.toUpperCase() as Language
  const categoryKey = category.toLowerCase()
  const categoryEnum = CATEGORY_MAP[categoryKey]
  const language = getLanguage(languageCode)

  if (!INDIAN_LANGUAGES.some(l => l.code === languageCode) || !categoryEnum) {
    return new NextResponse('Not Found', { status: 404 })
  }

  const articles = await prisma.article.findMany({
    where: {
      language: languageCode,
      status: 'PUBLISHED',
      category: categoryEnum,
    },
    orderBy: { publishedAt: 'desc' },
    take: 50,
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      content: true,
      imageUrl: true,
      sourceName: true,
      sourceUrl: true,
      authorName: true,
      publishedAt: true,
      category: true,
      language: true,
    },
  })

  const feed = new RSS({
    title: `${language.nativeName} ${CATEGORY_MAP[categoryKey] ? 'News' : 'News'} - Bharat News`,
    description: `Latest ${category} news in ${language.name} (${language.nativeName})`,
    site_url: `https://bharatnews.in/${lang}`,
    feed_url: `https://bharatnews.in/api/rss/${lang}/${category}`,
    language: lang.toLowerCase(),
    copyright: `All rights reserved ${new Date().getFullYear()}, Bharat News`,
    ttl: 30,
  })

  articles.forEach(article => {
    feed.item({
      title: article.title,
      description: article.excerpt,
      url: `https://bharatnews.in/${lang}/article/${article.slug}`,
      guid: article.id,
      date: article.publishedAt,
      author: article.authorName || article.sourceName,
      categories: [article.category],
      enclosure: article.imageUrl ? { url: article.imageUrl, type: 'image/jpeg' } : undefined,
    })
  })

  const xml = feed.xml({ indent: true })

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=3600',
    },
  })
}