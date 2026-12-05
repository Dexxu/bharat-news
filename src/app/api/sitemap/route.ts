import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { Language } from '@prisma/client'
import { INDIAN_LANGUAGES } from '@/lib/languages'

export async function GET() {
  const baseUrl = 'https://bharatnews.in'

  // Static pages
  const staticPages = [
    { url: baseUrl, changefreq: 'daily', priority: 1.0 },
    { url: `${baseUrl}/about`, changefreq: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/privacy`, changefreq: 'yearly', priority: 0.5 },
    { url: `${baseUrl}/terms`, changefreq: 'yearly', priority: 0.5 },
    { url: `${baseUrl}/contact`, changefreq: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/help`, changefreq: 'monthly', priority: 0.6 },
  ]

  // Language homepages
  const languagePages = INDIAN_LANGUAGES.map(lang => ({
    url: `${baseUrl}/${lang.code.toLowerCase()}`,
    changefreq: 'hourly' as const,
    priority: 0.9,
    lastmod: new Date().toISOString(),
  }))

  // Category pages for each language
  const categories = [
    'top-stories', 'india', 'world', 'politics', 'business',
    'technology', 'sports', 'entertainment', 'health', 'science',
    'lifestyle', 'education', 'environment', 'opinion',
  ]

  const categoryPages = INDIAN_LANGUAGES.flatMap(lang =>
    categories.map(cat => ({
      url: `${baseUrl}/${lang.code.toLowerCase()}/category/${cat}`,
      changefreq: 'hourly' as const,
      priority: 0.8,
      lastmod: new Date().toISOString(),
    }))
  )

  // Latest articles for each language
  const articlePages: Array<{ url: string; changefreq: 'hourly' | 'daily' | 'weekly'; priority: number; lastmod: string }> = []

  for (const lang of INDIAN_LANGUAGES) {
    const articles = await prisma.article.findMany({
      where: {
        language: lang.code as Language,
        status: 'PUBLISHED',
      },
      orderBy: { publishedAt: 'desc' },
      take: 100,
      select: { slug: true, publishedAt: true, updatedAt: true },
    })

    articles.forEach(article => {
      articlePages.push({
        url: `${baseUrl}/${lang.code.toLowerCase()}/article/${article.slug}`,
        changefreq: 'daily' as const,
        priority: 0.7,
        lastmod: article.updatedAt.toISOString(),
      })
    })
  }

  // Combine all URLs
  const allUrls = [...staticPages, ...languagePages, ...categoryPages, ...articlePages]

  // Generate XML
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${allUrls.map(url => `  <url>
    <loc>${url.url}</loc>
    <lastmod>${url.lastmod || new Date().toISOString()}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
    ${INDIAN_LANGUAGES.map(l => `<xhtml:link rel="alternate" hreflang="${l.code.toLowerCase()}" href="${url.url.replace(/^https:\/\/bharatnews\.in\/[a-z]{2,4}\//, `https://bharatnews.in/${l.code.toLowerCase()}/`)}" />`).join('\n    ')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${url.url.replace(/^https:\/\/bharatnews\.in\/[a-z]{2,4}\//, 'https://bharatnews.in/')}" />
  </url>`).join('\n')}
</urlset>`

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}