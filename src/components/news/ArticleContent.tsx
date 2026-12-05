'use client'

import Image from 'next/image'
import { cn } from '@/lib/utils'

interface ArticleContentProps {
  content: string
  imageUrl: string | null
  imageAlt: string | null
}

export function ArticleContent({ content, imageUrl, imageAlt }: ArticleContentProps) {
  return (
    <div className="prose prose-lg prose-img:rounded-xl prose-img:shadow-lg max-w-none article-content">
      {/* Lead Image */}
      {imageUrl && (
        <figure className="my-8">
          <Image
            src={imageUrl}
            alt={imageAlt || 'Article image'}
            width={1200}
            height={675}
            className="rounded-xl shadow-lg"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 80vw"
          />
        </figure>
      )}

      {/* Content */}
      <div
        className={cn(
          'prose prose-lg max-w-none',
          'prose-headings:font-heading prose-headings:text-foreground',
          'prose-p:text-muted-foreground prose-p:leading-relaxed',
          'prose-a:text-primary prose-a:no-underline hover:prose-a:underline',
          'prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-muted-foreground',
          'prose-ul:marker:text-primary/50 prose-ol:marker:text-primary/50',
          'prose-li:mb-2',
          'prose-strong:text-foreground',
          'prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-primary',
          'prose-pre:bg-muted prose-pre:rounded-xl prose-pre:p-4 prose-pre:overflow-x-auto',
          'prose-img:my-8 prose-img:rounded-xl',
          'prose-figcaption:text-center prose-figcaption:text-sm prose-figcaption:text-muted-foreground prose-figcaption:mt-2'
        )}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  )
}