import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/db'
import { Category, Language } from '@prisma/client'
import { ArticleCard } from '@/components/news/ArticleCard'
import { getLanguage, INDIAN_LANGUAGES, MAJOR_LANGUAGES } from '@/lib/languages'
import { CATEGORIES } from '@/components/layout/Header'
import { formatDate } from '@/lib/utils'
import Link from 'next/link'
import { ChevronRight, MoreHorizontal } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

interface LangPageProps {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: LangPageProps): Promise<Metadata> {
  const { lang } = await params
  const language = getLanguage(lang.toUpperCase())

  return {
    title: language.nativeName,
    description: `Latest ${language.name} news - Breaking news, politics, business, sports, entertainment in ${language.nativeName}`,
    openGraph: {
      title: `${language.nativeName} News - Bharat News`,
      description: `Read latest news in ${language.name}`,
      type: 'website',
    },
  }
}

async function getFeaturedArticle(language: Language) {
  return prisma.article.findFirst({
    where: {
      language,
      status: 'PUBLISHED',
      isFeatured: true,
      imageUrl: { not: null },
    },
    orderBy: { publishedAt: 'desc' },
  })
}

async function getBreakingNews(language: Language) {
  return prisma.article.findFirst({
    where: {
      language,
      status: 'PUBLISHED',
      isBreaking: true,
    },
    orderBy: { publishedAt: 'desc' },
  })
}

async function getTopStories(language: Language, limit = 8) {
  return prisma.article.findMany({
    where: {
      language,
      status: 'PUBLISHED',
      category: 'TOP_STORIES',
    },
    orderBy: { publishedAt: 'desc' },
    take: limit,
  })
}

async function getCategoryArticles(language: Language, category: Category, limit = 5) {
  return prisma.article.findMany({
    where: {
      language,
      status: 'PUBLISHED',
      category,
    },
    orderBy: { publishedAt: 'desc' },
    take: limit,
  })
}

async function getLatestArticles(language: Language, limit = 10) {
  return prisma.article.findMany({
    where: {
      language,
      status: 'PUBLISHED',
    },
    orderBy: { publishedAt: 'desc' },
    take: limit,
  })
}

export default async function LangHomePage({ params }: LangPageProps) {
  const { lang } = await params
  const languageCode = lang.toUpperCase() as Language
  const language = getLanguage(languageCode)

  if (!INDIAN_LANGUAGES.some(l => l.code === languageCode)) {
    notFound()
  }

  // Fetch all data in parallel
  const [
    featuredArticle,
    breakingNews,
    topStories,
    indiaNews,
    worldNews,
    politicsNews,
    businessNews,
    techNews,
    sportsNews,
    entertainmentNews,
    latestArticles,
  ] = await Promise.all([
    getFeaturedArticle(languageCode),
    getBreakingNews(languageCode),
    getTopStories(languageCode, 8),
    getCategoryArticles(languageCode, 'INDIA', 5),
    getCategoryArticles(languageCode, 'WORLD', 5),
    getCategoryArticles(languageCode, 'POLITICS', 5),
    getCategoryArticles(languageCode, 'BUSINESS', 5),
    getCategoryArticles(languageCode, 'TECHNOLOGY', 5),
    getCategoryArticles(languageCode, 'SPORTS', 5),
    getCategoryArticles(languageCode, 'ENTERTAINMENT', 5),
    getLatestArticles(languageCode, 10),
  ])

  const categoriesWithData = [
    { key: 'TOP_STORIES', label: 'Top Stories', articles: topStories },
    { key: 'INDIA', label: 'India', articles: indiaNews },
    { key: 'WORLD', label: 'World', articles: worldNews },
    { key: 'POLITICS', label: 'Politics', articles: politicsNews },
    { key: 'BUSINESS', label: 'Business', articles: businessNews },
    { key: 'TECHNOLOGY', label: 'Technology', articles: techNews },
    { key: 'SPORTS', label: 'Sports', articles: sportsNews },
    { key: 'ENTERTAINMENT', label: 'Entertainment', articles: entertainmentNews },
  ].filter(c => c.articles.length > 0)

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section aria-labelledby="hero-heading" className="space-y-6">
        {(breakingNews || featuredArticle) && (
          <div className="grid lg:grid-cols-12 gap-6">
            {/* Breaking News */}
            {breakingNews && (
              <article className="lg:col-span-7" aria-label="Breaking News">
                <ArticleCard article={breakingNews} variant="featured" showLanguage={false} />
              </article>
            )}

            {/* Featured Article */}
            {featuredArticle && !breakingNews && (
              <article className="lg:col-span-7" aria-label="Featured Article">
                <ArticleCard article={featuredArticle} variant="featured" showLanguage={false} />
              </article>
            )}

            {/* Top Stories Sidebar */}
            <aside className="lg:col-span-5 space-y-4" aria-label="Top Stories">
              <div className="flex items-center justify-between">
                <h2 id="hero-heading" className="text-xl font-bold text-foreground">
                  {breakingNews ? 'Breaking News' : 'Top Stories'}
                </h2>
                <Link
                  href={`/${lang}/category/top-stories`}
                  className="text-sm text-primary hover:underline flex items-center gap-1"
                >
                  View all
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="space-y-3">
                {topStories.slice(0, 5).map((article, index) => (
                  <Link
                    key={article.id}
                    href={`/${lang}/article/${article.slug}`}
                    className="flex gap-3 group"
                  >
                    <span className="flex-shrink-0 w-6 text-center text-muted-foreground font-medium">
                      {index + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <span>{formatDate(article.publishedAt)}</span>
                        <span>·</span>
                        <span>{article.sourceName}</span>
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </aside>

            {/* Featured + Top Stories combined */}
            {featuredArticle && breakingNews && (
              <aside className="lg:col-span-5 space-y-4" aria-label="Top Stories">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-foreground">Top Stories</h2>
                  <Link
                    href={`/${lang}/category/top-stories`}
                    className="text-sm text-primary hover:underline flex items-center gap-1"
                  >
                    View all
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="space-y-3">
                  {topStories.slice(0, 5).map((article, index) => (
                    <Link
                      key={article.id}
                      href={`/${lang}/article/${article.slug}`}
                      className="flex gap-3 group"
                    >
                      <span className="flex-shrink-0 w-6 text-center text-muted-foreground font-medium">
                        {index + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <span>{formatDate(article.publishedAt)}</span>
                          <span>·</span>
                          <span>{article.sourceName}</span>
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </aside>
            )}
          </div>
        )}

        {/* Latest News Grid - when no breaking/featured */}
        {!breakingNews && !featuredArticle && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {topStories.slice(0, 8).map(article => (
              <ArticleCard key={article.id} article={article} variant="default" />
            ))}
          </div>
        )}
      </section>

      {/* Category Sections */}
      {categoriesWithData.map(({ key, label, articles }) => (
        <section key={key} aria-labelledby={`cat-${key}`} className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h2 id={`cat-${key}`} className="text-2xl font-bold text-foreground">
                {label}
              </h2>
              {articles.some(a => a.isBreaking) && (
                <Badge variant="destructive" className="animate-pulse">
                  Live
                </Badge>
              )}
            </div>
            <Link
              href={`/${lang}/category/${key.toLowerCase().replace('_', '-')}`}
              className="text-sm text-primary hover:underline flex items-center gap-1"
            >
              View all
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {articles.map(article => (
              <ArticleCard key={article.id} article={article} variant="default" />
            ))}
          </div>
        </section>
      ))}

      {/* Latest Updates Section */}
      {latestArticles.length > 0 && (
        <section aria-labelledby="latest-heading" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 id="latest-heading" className="text-2xl font-bold text-foreground">
              Latest Updates
            </h2>
            <Link
              href={`/${lang}/latest`}
              className="text-sm text-primary hover:underline flex items-center gap-1"
            >
              View all
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-3">
            {latestArticles.map(article => (
              <ArticleCard key={article.id} article={article} variant="compact" />
            ))}
          </div>
        </section>
      )}

      {/* Empty State */}
      {topStories.length === 0 && latestArticles.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📰</div>
          <h2 className="text-2xl font-bold text-foreground mb-2">No news available yet</h2>
          <p className="text-muted-foreground mb-6">
            We're fetching the latest news in {language.nativeName}. Please check back soon.
          </p>
          <Button variant="outline" onClick={() => window.location.reload()}>
            Refresh
          </Button>
        </div>
      )}
    </div>
  )
}