'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ChevronRight } from 'lucide-react'
import { ArticleCard } from './ArticleCard'
import { cn } from '@/lib/utils'
import { Category, Language } from '@prisma/client'

interface RelatedArticlesProps {
  articles: {
    id: string
    title: string
    slug: string
    imageUrl: string | null
    imageAlt: string | null
    publishedAt: Date | string
    sourceName: string
    category: Category
    language: Language
  }[]
  currentLanguage: Language
  title: string
  variant?: 'grid' | 'list' | 'horizontal'
}

export function RelatedArticles({ articles, currentLanguage, title, variant = 'grid' }: RelatedArticlesProps) {
  if (articles.length === 0) return null

  return (
    <section aria-labelledby="related-heading" className="space-y-4">
      <h2 id="related-heading" className="text-2xl font-bold text-foreground flex items-center gap-2">
        {title}
        <ChevronRight className="h-5 w-5 text-primary" />
      </h2>

      {variant === 'grid' && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {articles.map(article => (
            <ArticleCard key={article.id} article={article as any} variant="default" />
          ))}
        </div>
      )}

      {variant === 'list' && (
        <div className="space-y-3">
          {articles.map(article => (
            <ArticleCard key={article.id} article={article as any} variant="list" />
          ))}
        </div>
      )}

      {variant === 'horizontal' && (
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 snap-x">
          {articles.map(article => (
            <Link
              key={article.id}
              href={`/${article.language.toLowerCase()}/article/${article.slug}`}
              className="flex-shrink-0 w-72 snap-start"
            >
              <ArticleCard article={article as any} variant="horizontal" />
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}