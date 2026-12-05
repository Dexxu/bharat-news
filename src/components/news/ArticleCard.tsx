'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Bookmark, Share2, Clock, Eye, ExternalLink } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { formatDate, timeAgo, getDomain, truncate, cn } from '@/lib/utils'
import { Category, Language } from '@prisma/client'
import { useLanguage } from '@/contexts/language-context'
import { INDIAN_LANGUAGES } from '@/lib/languages'

interface ArticleCardProps {
  article: {
    id: string
    guid: string
    title: string
    slug: string
    excerpt: string
    imageUrl: string | null
    imageAlt: string | null
    sourceName: string
    sourceUrl: string
    authorName: string | null
    language: Language
    category: Category
    publishedAt: Date | string
    isBreaking: boolean
    isFeatured: boolean
    viewCount: number
    tags: string[]
  }
  variant?: 'default' | 'featured' | 'compact' | 'horizontal' | 'list'
  showLanguage?: boolean
  showCategory?: boolean
  priority?: number
}

const CATEGORY_LABELS: Record<Category, string> = {
  TOP_STORIES: 'Top Stories',
  INDIA: 'India',
  WORLD: 'World',
  POLITICS: 'Politics',
  BUSINESS: 'Business',
  TECHNOLOGY: 'Technology',
  SPORTS: 'Sports',
  ENTERTAINMENT: 'Entertainment',
  HEALTH: 'Health',
  SCIENCE: 'Science',
  LIFESTYLE: 'Lifestyle',
  EDUCATION: 'Education',
  ENVIRONMENT: 'Environment',
  OPINION: 'Opinion',
}

const CATEGORY_COLORS: Record<Category, string> = {
  TOP_STORIES: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  INDIA: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  WORLD: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  POLITICS: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
  BUSINESS: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  TECHNOLOGY: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
  SPORTS: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
  ENTERTAINMENT: 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-400',
  HEALTH: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
  SCIENCE: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400',
  LIFESTYLE: 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400',
  EDUCATION: 'bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-400',
  ENVIRONMENT: 'bg-lime-100 text-lime-800 dark:bg-lime-900/30 dark:text-lime-400',
  OPINION: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
}

export function ArticleCard({
  article,
  variant = 'default',
  showLanguage = true,
  showCategory = true,
}: ArticleCardProps) {
  const { currentLanguage } = useLanguage()
  const lang = INDIAN_LANGUAGES.find(l => l.code === article.language)
  const categoryLabel = CATEGORY_LABELS[article.category]
  const categoryColor = CATEGORY_COLORS[article.category]
  const publishedAt = new Date(article.publishedAt)
  const isCurrentLang = article.language === currentLanguage

  if (variant === 'compact') {
    return (
      <Link
        href={`/${article.language.toLowerCase()}/article/${article.slug}`}
        className="flex gap-3 group"
      >
        {article.imageUrl && (
          <div className="relative h-20 w-32 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
            <Image
              src={article.imageUrl}
              alt={article.imageAlt || article.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="128px"
            />
          </div>
        )}
        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            {showCategory && (
              <Badge variant="outline" className={cn('text-xs mb-1.5', categoryColor)}>
                {categoryLabel}
              </Badge>
            )}
            <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
              {article.title}
            </h3>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span>{getDomain(article.sourceUrl)}</span>
            <span>·</span>
            <time>{timeAgo(publishedAt)}</time>
            {showLanguage && lang && (
              <span className={cn('px-1.5 py-0.5 rounded text-[10px]', isCurrentLang && 'bg-primary/10 text-primary')}>
                {lang.nativeName}
              </span>
            )}
          </div>
        </div>
      </Link>
    )
  }

  if (variant === 'horizontal') {
    return (
      <Link
        href={`/${article.language.toLowerCase()}/article/${article.slug}`}
        className="group"
      >
        <Card className="flex flex-row gap-4 p-4 hover:shadow-md transition-shadow">
          <div className="relative h-32 w-48 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
            {article.imageUrl ? (
              <Image
                src={article.imageUrl}
                alt={article.imageAlt || article.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="192px"
              />
            ) : (
              <div className="flex items-center justify-center h-full w-full text-muted-foreground">
                No Image
              </div>
            )}
            {(article.isBreaking || article.isFeatured) && (
              <div className="absolute top-2 left-2 flex gap-1">
                {article.isBreaking && (
                  <Badge variant="destructive" className="text-xs animate-pulse">
                    Live
                  </Badge>
                )}
                {article.isFeatured && (
                  <Badge variant="warning" className="text-xs">
                    Featured
                  </Badge>
                )}
              </div>
            )}
          </div>
          <div className="flex-1 flex flex-col justify-between min-w-0">
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-2">
                {showCategory && (
                  <Badge variant="outline" className={cn(categoryColor)}>
                    {categoryLabel}
                  </Badge>
                )}
                {showLanguage && lang && (
                  <Badge variant={isCurrentLang ? 'primary' : 'outline'} className="text-xs">
                    {lang.nativeName}
                  </Badge>
                )}
              </div>
              <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors mb-2">
                {article.title}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                {article.excerpt}
              </p>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {timeAgo(publishedAt)}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="h-3.5 w-3.5" />
                  {article.viewCount.toLocaleString()}
                </span>
              </div>
              <span>{getDomain(article.sourceUrl)}</span>
            </div>
          </div>
        </Card>
      </Link>
    )
  }

  if (variant === 'list') {
    return (
      <Link
        href={`/${article.language.toLowerCase()}/article/${article.slug}`}
        className="group"
      >
        <Card className="flex flex-row gap-4 p-3 hover:bg-accent/50 transition-colors">
          <div className="relative h-20 w-28 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
            {article.imageUrl ? (
              <Image
                src={article.imageUrl}
                alt={article.imageAlt || article.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="112px"
              />
            ) : (
              <div className="flex items-center justify-center h-full w-full text-muted-foreground text-xs">
                No Image
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0 flex flex-col justify-center">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              {showCategory && (
                <Badge variant="outline" className={cn('text-xs', categoryColor)}>
                  {categoryLabel}
                </Badge>
              )}
              {showLanguage && lang && (
                <Badge variant={isCurrentLang ? 'primary' : 'outline'} className="text-xs">
                  {lang.nativeName}
                </Badge>
              )}
            </div>
            <h3 className="font-medium text-foreground line-clamp-1 group-hover:text-primary transition-colors">
              {article.title}
            </h3>
          </div>
          <div className="flex flex-col items-end gap-1 text-xs text-muted-foreground">
            <time>{timeAgo(publishedAt)}</time>
            <span>{getDomain(article.sourceUrl)}</span>
          </div>
        </Card>
      </Link>
    )
  }

  if (variant === 'featured') {
    return (
      <article className="group relative">
        <Link href={`/${article.language.toLowerCase()}/article/${article.slug}`}>
          <div className="relative aspect-video rounded-xl overflow-hidden bg-muted mb-4">
            {article.imageUrl ? (
              <Image
                src={article.imageUrl}
                alt={article.imageAlt || article.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              />
            ) : (
              <div className="flex items-center justify-center h-full w-full text-muted-foreground">
                No Image
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 flex flex-col gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                {showCategory && (
                  <Badge variant="outline" className={cn(categoryColor)}>
                    {categoryLabel}
                  </Badge>
                )}
                {article.isBreaking && (
                  <Badge variant="destructive" className="animate-pulse">
                    Breaking
                  </Badge>
                )}
                {article.isFeatured && (
                  <Badge variant="warning">
                    Featured
                  </Badge>
                )}
                {showLanguage && lang && (
                  <Badge variant={isCurrentLang ? 'primary' : 'outline'}>
                    {lang.nativeName}
                  </Badge>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white line-clamp-2">
                {article.title}
              </h2>
              <p className="text-white/90 text-sm line-clamp-2 max-w-2xl">
                {article.excerpt}
              </p>
            </div>
          </div>
        </Link>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 font-medium text-foreground">
              {getDomain(article.sourceUrl)}
            </span>
            <span>·</span>
            <time>{formatDate(publishedAt)}</time>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" />
              {article.viewCount.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
              <Bookmark className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </article>
    )
  }

  // Default variant
  return (
    <article className="group">
      <Link href={`/${article.language.toLowerCase()}/article/${article.slug}`}>
        <div className="relative aspect-video rounded-xl overflow-hidden bg-muted mb-3">
          {article.imageUrl ? (
            <Image
              src={article.imageUrl}
              alt={article.imageAlt || article.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="flex items-center justify-center h-full w-full text-muted-foreground">
              No Image
            </div>
          )}
          {(article.isBreaking || article.isFeatured) && (
            <div className="absolute top-2 left-2 flex gap-1">
              {article.isBreaking && (
                <Badge variant="destructive" className="text-xs animate-pulse">
                  Live
                </Badge>
              )}
              {article.isFeatured && (
                <Badge variant="warning" className="text-xs">
                  Featured
                </Badge>
              )}
            </div>
          )}
        </div>
      </Link>
      <div className="space-y-2">
        <div className="flex items-center gap-2 flex-wrap">
          {showCategory && (
            <Badge variant="outline" className={cn('text-xs', categoryColor)}>
              {categoryLabel}
            </Badge>
          )}
          {showLanguage && lang && (
            <Badge variant={isCurrentLang ? 'primary' : 'outline'} className="text-xs">
              {lang.nativeName}
            </Badge>
          )}
        </div>
        <Link href={`/${article.language.toLowerCase()}/article/${article.slug}`}>
          <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
            {article.title}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {article.excerpt}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
          <div className="flex items-center gap-3">
            <time>{timeAgo(publishedAt)}</time>
            <span>·</span>
            <span>{getDomain(article.sourceUrl)}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" />
              {article.viewCount.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}