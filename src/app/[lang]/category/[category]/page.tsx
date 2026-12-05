import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/db'
import { Language, Category } from '@prisma/client'
import { getLanguage, INDIAN_LANGUAGES } from '@/lib/languages'
import { ArticleCard } from '@/components/news/ArticleCard'
import { CATEGORY_LABELS, CATEGORY_COLORS } from '@/components/news/ArticleCard'
import { formatDate } from '@/lib/utils'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'

interface CategoryPageProps {
  params: Promise<{ lang: string; category: string }>
}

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

async function getCategoryArticles(language: Language, category: Category, page = 1, limit = 20) {
  const skip = (page - 1) * limit
  const [articles, total] = await Promise.all([
    prisma.article.findMany({
      where: {
        language,
        status: 'PUBLISHED',
        category,
      },
      orderBy: { publishedAt: 'desc' },
      skip,
      take: limit,
    }),
    prisma.article.count({
      where: {
        language,
        status: 'PUBLISHED',
        category,
      },
    }),
  ])
  return { articles, total, totalPages: Math.ceil(total / limit) }
}

async function getFeaturedInCategory(language: Language, category: Category) {
  return prisma.article.findFirst({
    where: {
      language,
      status: 'PUBLISHED',
      category,
      isFeatured: true,
      imageUrl: { not: null },
    },
    orderBy: { publishedAt: 'desc' },
  })
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { lang, category } = await params
  const languageCode = lang.toUpperCase() as Language
  const categoryKey = category.toLowerCase()
  const categoryEnum = CATEGORY_MAP[categoryKey]

  if (!categoryEnum) {
    return { title: 'Category Not Found' }
  }

  const language = getLanguage(languageCode)
  const label = CATEGORY_LABELS[categoryEnum]

  return {
    title: `${label} - ${language.nativeName}`,
    description: `Latest ${label.toLowerCase()} news in ${language.name} (${language.nativeName}). Breaking news, analysis, and updates.`,
    openGraph: {
      title: `${label} News in ${language.nativeName}`,
      description: `Read latest ${label.toLowerCase()} news in ${language.name}`,
      type: 'website',
    },
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { lang, category } = await params
  const languageCode = lang.toUpperCase() as Language
  const categoryKey = category.toLowerCase()
  const categoryEnum = CATEGORY_MAP[categoryKey]
  const language = getLanguage(languageCode)

  if (!INDIAN_LANGUAGES.some(l => l.code === languageCode) || !categoryEnum) {
    notFound()
  }

  const label = CATEGORY_LABELS[categoryEnum]
  const categoryColor = CATEGORY_COLORS[categoryEnum]

  const { articles, total, totalPages } = await getCategoryArticles(languageCode, categoryEnum, 1, 20)
  const featured = await getFeaturedInCategory(languageCode, categoryEnum)

  return (
    <div className="space-y-8">
      {/* Category Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <Link
            href={`/${lang}`}
            className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
            Back to {language.nativeName}
          </Link>
          <Badge variant="outline" className={cn(categoryColor)}>
            {label}
          </Badge>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
          {label} News
        </h1>
        <p className="text-lg text-muted-foreground">
          Latest {label.toLowerCase()} updates in {language.nativeName} — {total} articles
        </p>
      </header>

      {/* Featured Article */}
      {featured && (
        <ArticleCard article={featured} variant="featured" showLanguage={false} />
      )}

      {/* Articles Grid */}
      {articles.length > 0 ? (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {articles.filter(a => a.id !== featured?.id).map(article => (
              <ArticleCard key={article.id} article={article} variant="default" showLanguage={false} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav className="flex items-center justify-center gap-2" aria-label="Pagination">
              <Link
                href={`/${lang}/category/${category}?page=1`}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
              >
                First
              </Link>
              <Link
                href={`/${lang}/category/${category}?page=${Math.max(1, 1 - 1)}`}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
              >
                Previous
              </Link>
              <span className="px-3 py-2 text-sm text-muted-foreground">
                Page 1 of {totalPages}
              </span>
              <Link
                href={`/${lang}/category/${category}?page=${Math.min(totalPages, 1 + 1)}`}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors"
              >
                Next
              </Link>
              <Link
                href={`/${lang}/category/${category}?page=${totalPages}`}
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
            No {label.toLowerCase()} news available in {language.nativeName} at the moment.
          </p>
          <Link href={`/${lang}`} className="text-primary hover:underline">
            ← Back to {language.nativeName} homepage
          </Link>
        </div>
      )}
    </div>
  )
}