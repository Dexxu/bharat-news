import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/db'
import { Language, Category } from '@prisma/client'
import { getLanguage, INDIAN_LANGUAGES } from '@/lib/languages'
import { formatDate, timeAgo, getDomain, cn } from '@/lib/utils'
import { ArticleContent } from '@/components/news/ArticleContent'
import { RelatedArticles } from '@/components/news/RelatedArticles'
import { ArticleHeader } from '@/components/news/ArticleHeader'
import { ArticleActions } from '@/components/news/ArticleActions'
import { Breadcrumb } from '@/components/news/Breadcrumb'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { CATEGORY_LABELS } from '@/components/news/ArticleCard'

interface ArticlePageProps {
  params: Promise<{ lang: string; slug: string }>
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { lang, slug } = await params
  const languageCode = lang.toUpperCase() as Language

  const article = await prisma.article.findFirst({
    where: {
      slug,
      language: languageCode,
      status: 'PUBLISHED',
    },
    select: {
      title: true,
      excerpt: true,
      imageUrl: true,
      imageAlt: true,
      sourceName: true,
      sourceUrl: true,
      authorName: true,
      publishedAt: true,
      category: true,
      language: true,
      tags: true,
    },
  })

  if (!article) {
    return { title: 'Article Not Found' }
  }

  const language = getLanguage(languageCode)

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      publishedTime: article.publishedAt.toISOString(),
      authors: article.authorName ? [article.authorName] : undefined,
      images: article.imageUrl ? [{ url: article.imageUrl, alt: article.imageAlt || article.title }] : [],
      locale: lang.toLowerCase(),
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
      images: article.imageUrl ? [article.imageUrl] : [],
    },
    other: {
      'article:published_time': article.publishedAt.toISOString(),
      'article:section': article.category,
      'article:tag': article.tags.join(', '),
    },
  }
}

async function getArticle(language: Language, slug: string) {
  return prisma.article.findFirst({
    where: {
      slug,
      language,
      status: 'PUBLISHED',
    },
  })
}

async function getRelatedArticles(language: Language, category: Category, currentId: string, limit = 6) {
  return prisma.article.findMany({
    where: {
      language,
      status: 'PUBLISHED',
      category,
      id: { not: currentId },
      imageUrl: { not: null },
    },
    orderBy: { publishedAt: 'desc' },
    take: limit,
  })
}

async function getLatestInLanguage(language: Language, limit = 5) {
  return prisma.article.findMany({
    where: {
      language,
      status: 'PUBLISHED',
    },
    orderBy: { publishedAt: 'desc' },
    take: limit,
    select: {
      id: true,
      title: true,
      slug: true,
      imageUrl: true,
      publishedAt: true,
      sourceName: true,
      category: true,
    },
  })
}

async function incrementViewCount(id: string) {
  return prisma.article.update({
    where: { id },
    data: { viewCount: { increment: 1 } },
  })
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { lang, slug } = await params
  const languageCode = lang.toUpperCase() as Language
  const language = getLanguage(languageCode)

  if (!INDIAN_LANGUAGES.some(l => l.code === languageCode)) {
    notFound()
  }

  const article = await getArticle(languageCode, slug)

  if (!article) {
    notFound()
  }

  // Increment view count (fire and forget)
  incrementViewCount(article.id).catch(console.error)

  const [relatedArticles, latestArticles] = await Promise.all([
    getRelatedArticles(languageCode, article.category, article.id, 6),
    getLatestInLanguage(languageCode, 5),
  ])

  const categoryLabel = CATEGORY_LABELS[article.category]

  return (
    <article className="max-w-4xl mx-auto space-y-8">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: language.nativeName, href: `/${lang}` },
          { label: categoryLabel, href: `/${lang}/category/${article.category.toLowerCase().replace('_', '-')}` },
          { label: article.title, href: '' },
        ]}
      />

      {/* Article Header */}
      <ArticleHeader
        article={{
          ...article,
          categoryLabel,
          languageName: language.nativeName,
        }}
      />

      {/* Article Actions */}
      <ArticleActions
        article={{
          id: article.id,
          title: article.title,
          slug: article.slug,
          language: article.language,
          sourceUrl: article.sourceUrl,
          sourceName: article.sourceName,
        }}
      />

      {/* Article Content */}
      <ArticleContent
        content={article.content}
        imageUrl={article.imageUrl}
        imageAlt={article.imageAlt}
      />

      {/* Article Actions (Bottom) */}
      <ArticleActions
        article={{
          id: article.id,
          title: article.title,
          slug: article.slug,
          language: article.language,
          sourceUrl: article.sourceUrl,
          sourceName: article.sourceName,
        }}
      />

      {/* Source Link */}
      <div className="border-t border-border pt-6">
        <p className="text-sm text-muted-foreground">
          This article was originally published by{' '}
          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline font-medium"
          >
            {article.sourceName}
          </a>
          {' '}on {formatDate(article.publishedAt)}.
        </p>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <RelatedArticles
          articles={relatedArticles}
          currentLanguage={languageCode}
          title="Related Articles"
        />
      )}

      {/* Latest in Language */}
      {latestArticles.length > 0 && (
        <RelatedArticles
          articles={latestArticles}
          currentLanguage={languageCode}
          title={`Latest in ${language.nativeName}`}
        />
      )}

      {/* Tags */}
      {article.tags.length > 0 && (
        <div className="border-t border-border pt-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">Tags:</span>
            {article.tags.map(tag => (
              <Link
                key={tag}
                href={`/${lang}/tag/${encodeURIComponent(tag.toLowerCase())}`}
                className="px-3 py-1 text-sm bg-muted rounded-full text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  )
}