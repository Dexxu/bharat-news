import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/db'
import { Language } from '@prisma/client'
import { getLanguage, INDIAN_LANGUAGES } from '@/lib/languages'
import { ArticleCard } from '@/components/news/ArticleCard'
import { formatDate } from '@/lib/utils'
import Link from 'next/link'
import { ChevronLeft, Loader2 } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'

interface LatestPageProps {
  params: Promise<{ lang: string }>
}

async function getLatestArticles(language: Language, page = 1, limit = 30) {
  const skip = (page - 1) * limit
  const [articles, total] = await Promise.all([
    prisma.article.findMany({
      where: {
        language,
        status: 'PUBLISHED',
      },
      orderBy: { publishedAt: 'desc' },
      skip,
      take: limit,
    }),
    prisma.article.count({
      where: {
        language,
        status: 'PUBLISHED',
      },
    }),
  ])
  return { articles, total, totalPages: Math.ceil(total / limit) }
}

export async function generateMetadata({ params }: LatestPageProps): Promise<Metadata> {
  const { lang } = await params
  const language = getLanguage(lang.toUpperCase())
  return {
    title: `Latest News - ${language.nativeName}`,
    description: `Latest news updates in ${language.name} (${language.nativeName})`,
  }
}

export default async function LatestPage({ params }: LatestPageProps) {
  const { lang } = await params
  const languageCode = lang.toUpperCase() as Language
  const language = getLanguage(languageCode)

  if (!INDIAN_LANGUAGES.some(l => l.code === languageCode)) {
    notFound()
  }

  const { articles, total, totalPages } = await getLatestArticles(languageCode, 1, 30)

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
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
          Latest Updates
        </h1>
        <p className="text-lg text-muted-foreground">
          All latest articles in {language.nativeName} — {total} articles
        </p>
      </header>

      {/* Articles List */}
      {articles.length > 0 ? (
        <>
          <div className="space-y-3">
            {articles.map(article => (
              <ArticleCard key={article.id} article={article} variant="list" showLanguage={false} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav className="flex items-center justify-center gap-2 mt-8" aria-label="Pagination">
              <Link
                href={`/${lang}/latest?page=1`}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
              >
                First
              </Link>
              <Link
                href={`/${lang}/latest?page=${Math.max(1, 1 - 1)}`}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
              >
                Previous
              </Link>
              <span className="px-3 py-2 text-sm text-muted-foreground">
                Page 1 of {totalPages}
              </span>
              <Link
                href={`/${lang}/latest?page=${Math.min(totalPages, 1 + 1)}`}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
              >
                Next
              </Link>
              <Link
                href={`/${lang}/latest?page=${totalPages}`}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
              >
                Last
              </Link>
            </nav>
          )}
        </>
      ) : (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📰</div>
          <h2 className="text-2xl font-bold text-foreground mb-2">No articles yet</h2>
          <p className="text-muted-foreground mb-6">
            No latest news available in {language.nativeName} at the moment.
          </p>
          <Link href={`/${lang}`} className="text-primary hover:underline">
            ← Back to {language.nativeName} homepage
          </Link>
        </div>
      )}
    </div>
  )
}