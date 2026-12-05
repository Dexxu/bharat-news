'use client'

import { Calendar, Clock, Eye, ExternalLink } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'
import { formatDate, timeAgo, getDomain } from '@/lib/utils'
import { CATEGORY_COLORS } from '@/components/news/ArticleCard'

interface ArticleHeaderProps {
  article: {
    title: string
    excerpt: string
    category: string
    categoryLabel: string
    languageName: string
    sourceName: string
    sourceUrl: string
    authorName: string | null
    publishedAt: Date | string
    isBreaking: boolean
    isFeatured: boolean
    viewCount: number
    imageUrl: string | null
    imageAlt: string | null
  }
}

export function ArticleHeader({ article }: ArticleHeaderProps) {
  const publishedAt = new Date(article.publishedAt)
  const categoryColor = CATEGORY_COLORS[article.category as keyof typeof CATEGORY_COLORS] || 'bg-gray-100 text-gray-800'

  return (
    <header className="space-y-4">
      {/* Category & Language Badges */}
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline" className={cn(categoryColor)}>
          {article.categoryLabel}
        </Badge>
        {article.isBreaking && (
          <Badge variant="destructive" className="animate-pulse flex items-center gap-1">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
            </span>
            Breaking
          </Badge>
        )}
        {article.isFeatured && (
          <Badge variant="warning">
            Featured
          </Badge>
        )}
        <Badge variant="outline" className="text-muted-foreground">
          {article.languageName}
        </Badge>
      </div>

      {/* Title */}
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
        {article.title}
      </h1>

      {/* Excerpt */}
      <p className="text-lg text-muted-foreground leading-relaxed border-l-4 border-primary pl-4">
        {article.excerpt}
      </p>

      {/* Meta Information */}
      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground border-t border-b border-border py-4">
        {article.authorName && (
          <span className="flex items-center gap-1">
            <span className="font-medium text-foreground">{article.authorName}</span>
          </span>
        )}

        <span className="flex items-center gap-1">
          <Calendar className="h-4 w-4" />
          <time dateTime={publishedAt.toISOString()}>{formatDate(publishedAt)}</time>
        </span>

        <span className="flex items-center gap-1">
          <Clock className="h-4 w-4" />
          {timeAgo(publishedAt)}
        </span>

        <span className="flex items-center gap-1">
          <Eye className="h-4 w-4" />
          {article.viewCount.toLocaleString()} views
        </span>

        <span className="flex items-center gap-1">
          <ExternalLink className="h-4 w-4" />
          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            {getDomain(article.sourceUrl)}
          </a>
        </span>
      </div>
    </header>
  )
}