import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/db'
import { Language } from '@prisma/client'
import { getLanguage, INDIAN_LANGUAGES } from '@/lib/languages'
import { ArticleCard } from '@/components/news/ArticleCard'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'

interface TagPageProps {
  params: Promise<{ lang: string; tag: string }>
}

async function getTagArticles(language: Language, tag: string, page = 1, limit = 20) {
  const skip = (page - 1) * limit
  const decodedTag = decodeURIComponent(tag)
  const [articles, total] = await Promise.all([
    prisma.article.findMany({
      where: {
        language,
        status: 'PUBLISHED',
        tags: { has: decodedTag },
      },
      orderBy: { publishedAt: 'desc' },
      skip,
      take: limit,
    }),
    prisma.article.count({
      where: {
        language,
        status: 'PUBLISHED',
        tags: { has: decodedTag },
      },
    }),
  ])
  return { articles, total, totalPages: Math.ceil(total / limit) }
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const { lang, tag } = await params
  const language = getLanguage(lang.toUpperCase())
  const decodedTag = decodeURIComponent(tag)
  return {
    title: `${decodedTag} - ${language.nativeName}`,
    description: `Articles tagged "${decodedTag}" in ${language.name}`,
  }
}

export default async function TagPage({ params }: TagPageProps) {
  const { lang, tag } = await params
  const languageCode = lang.toUpperCase() as Language
  const language = getLanguage(languageCode)
  const decodedTag = decodeURIComponent(tag)

  if (!INDIAN_LANGUAGES.some(l => l.code === languageCode)) {
    notFound()
  }

  const { articles, total, totalPages } = await getTagArticles(languageCode, decodedTag, 1, 20)

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <Link
            href={`/${lang}`}
            className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
            Back to {language.nativeName}
          </Link>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
            {decodedTag}
          </h1>
          <Badge variant="outline">{total} articles</Badge>
        </div>
        <p className="text-lg text-muted-foreground">
          Articles tagged "{decodedTag}" in {language.nativeName}
        </p>
      </header>

      {/* Articles */}
      {articles.length > 0 ? (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {articles.map(article => (
              <ArticleCard key={article.id} article={article} variant="default" showLanguage={false} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav className="flex items-center justify-center gap-2 mt-8" aria-label="Pagination">
              <Link
                href={`/${lang}/tag/${tag}?page=1`}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
              >
                First
              </Link>
              <Link
                href={`/${lang}/tag/${tag}?page=${Math.max(1, 1 - 1)}`}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
              >
                Previous
              </Link>
              <span className="px-3 py-2 text-sm text-muted-foreground">
                Page 1 of {totalPages}
              </span>
              <Link
                href={`/${lang}/tag/${tag}?page=${Math.min(totalPages, 1 + 1)}`}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
              >
                Next
              </Link>
              <Link
                href={`/${lang}/tag/${tag}?page=${totalPages}`}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
              >
                Last
              </Link>
            </nav>
          )}
        </>
      ) : (
        <div className="text-center py-16">
          <Badge variant="outline" className="text-lg mb-4">{decodedTag}</Badge>
          <h2 className="text-2xl font-bold text-foreground mb-2">No articles found</h2>
          <p className="text-muted-foreground mb-6">No articles tagged "{decodedTag}" in {language.nativeName}</p>
          <Link href={`/${lang}`} className="text-primary hover:underline">← Back to homepage</Link>
        </div>
      )}
    </div>
  )
}