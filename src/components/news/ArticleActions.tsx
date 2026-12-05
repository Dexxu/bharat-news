'use client'

import { useState } from 'react'
import { Bookmark, Share2, Copy, Check, Download, Mail, Heart, Flag } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { DropdownMenu, DropdownTrigger, DropdownContent, DropdownItem, DropdownSeparator, DropdownLabel } from '@/components/ui/Dropdown'
import { useSession } from 'next-auth/react'
import { toast } from 'react-hot-toast'
import { cn } from '@/lib/utils'

interface ArticleActionsProps {
  article: {
    id: string
    title: string
    slug: string
    language: string
    sourceUrl: string
    sourceName: string
  }
  position?: 'top' | 'bottom'
}

export function ArticleActions({ article, position = 'top' }: ArticleActionsProps) {
  const { data: session } = useSession()
  const [copied, setCopied] = useState(false)
  const [bookmarked, setBookmarked] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)

  const shareUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/${article.language.toLowerCase()}/article/${article.slug}`
    : ''

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      toast.success('Link copied to clipboard!')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Failed to copy link')
    }
  }

  const handleBookmark = async () => {
    if (!session) {
      toast.error('Please sign in to bookmark articles')
      return
    }

    try {
      const res = await fetch('/api/bookmarks', {
        method: bookmarked ? 'DELETE' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ articleId: article.id }),
      })

      if (res.ok) {
        setBookmarked(!bookmarked)
        toast.success(bookmarked ? 'Bookmark removed' : 'Article bookmarked!')
      } else {
        toast.error('Failed to update bookmark')
      }
    } catch {
      toast.error('Something went wrong')
    }
  }

  const handleShare = async (platform: string) => {
    const text = encodeURIComponent(article.title)
    const url = encodeURIComponent(shareUrl)

    const urls: Record<string, string> = {
      twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      email: `mailto:?subject=${text}&body=${url}`,
    }

    if (platform === 'native' && navigator.share) {
      try {
        await navigator.share({ title: article.title, url: shareUrl })
      } catch {
        // User cancelled
      }
    } else if (urls[platform]) {
      window.open(urls[platform], '_blank', 'width=600,height=400')
    }
  }

  if (position === 'bottom') {
    return (
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleBookmark}
            className={cn(bookmarked && 'text-primary')}
            aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark article'}
          >
            <Bookmark className={cn('h-5 w-5', bookmarked && 'fill-current')} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleShare('native')}
            aria-label="Share article"
          >
            <Share2 className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleCopyLink}
            aria-label={copied ? 'Copied!' : 'Copy link'}
          >
            {copied ? <Check className="h-5 w-5 text-primary" /> : <Copy className="h-5 w-5" />}
          </Button>
        </div>

        <div className="flex items-center gap-1">
          <Button variant="outline" size="sm" onClick={() => handleShare('twitter')}>
            <svg className="h-4 w-4 mr-1" viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
            Share
          </Button>
          <Button variant="outline" size="sm" onClick={() => handleShare('whatsapp')}>
            <svg className="h-4 w-4 mr-1" viewBox="0 0 24 24" fill="currentColor"><path d="M20.52 3.48A11.77 11.77 0 0012 0C5.37 0 .52 4.85.52 11.5c0 2.27.64 4.4 1.8 6.22L0 24l6.2-1.68a11.72 11.72 0 006.22 1.8c6.65 0 11.5-4.85 11.5-11.5a11.78 11.78 0 00-3.2-8.02zM12 19.92c-2.95 0-5.55-1.2-7.36-3.16l-.12-.08-3.08.87.88-3.08-.1-.14A8.92 8.92 0 013 11.5c0-4.68 3.8-8.48 8.48-8.48 2.38 0 4.55 1.02 6.05 2.62 1.5-1.6 3.67-2.62 6.05-2.62 4.68 0 8.48 3.8 8.48 8.48 0 2.24-.87 4.3-2.32 5.88zm3.7-6.93c-.27-.14-1.58-.88-1.87-.98-.29-.1-.48-.14-.66.14-.18.29-.77.97-.9 1.16-.14.2-.29.33-.44.46-.15.13-.33.2-.52.2-.18 0-.37-.01-.54-.02-.28-.03-.96-.28-1.2-.58-.38-.46-.58-.98-.58-1.43 0-.35.08-.5.1-.64.1-.27.22-.63.35-.94.14-.3.03-.54-.23-.72-.37-.28-.78-.43-1.13-.52-.36-.08-.7-.14-1.02-.18-.58-.07-1.1-.14-1.56-.36-.37-.17-.65-.38-.8-.55-.15-.18-.18-.37-.1-.54.12-.28.37-.6.64-.84.27-.23.53-.4.82-.54.28-.14.5-.23.84-.23.25 0 .4.04.7.12.42.1.88.37 1.2.82.25.34.45.76.58 1.16.12.36.12.72.07.92-.06.22-.2.4-.43.58-.23.18-.54.37-.92.55-.37.18-.74.25-1.1.25-.34 0-.66-.07-.94-.22"/></svg>
          </Button>
          <Button variant="outline" size="sm" onClick={() => handleShare('facebook')}>
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="ghost"
        size="icon"
        onClick={handleBookmark}
        className={cn(bookmarked && 'text-primary')}
        aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark article'}
      >
        <Bookmark className={cn('h-5 w-5', bookmarked && 'fill-current')} />
      </Button>

      <DropdownMenu>
        <DropdownTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Share article">
            <Share2 className="h-5 w-5" />
          </Button>
        </DropdownTrigger>
        <DropdownContent align="end">
          <DropdownLabel>Share this article</DropdownLabel>
          <DropdownItem onClick={() => handleShare('native')}>
            <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
            Native Share
          </DropdownItem>
          <DropdownSeparator />
          <DropdownItem onClick={() => handleShare('twitter')}>
            <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
            Twitter (X)
          </DropdownItem>
          <DropdownItem onClick={() => handleShare('whatsapp')}>
            <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="currentColor"><path d="M20.52 3.48A11.77 11.77 0 0012 0C5.37 0 .52 4.85.52 11.5c0 2.27.64 4.4 1.8 6.22L0 24l6.2-1.68a11.72 11.72 0 006.22 1.8c6.65 0 11.5-4.85 11.5-11.5a11.78 11.78 0 00-3.2-8.02zM12 19.92c-2.95 0-5.55-1.2-7.36-3.16l-.12-.08-3.08.87.88-3.08-.1-.14A8.92 8.92 0 013 11.5c0-4.68 3.8-8.48 8.48-8.48 2.38 0 4.55 1.02 6.05 2.62 1.5-1.6 3.67-2.62 6.05-2.62 4.68 0 8.48 3.8 8.48 8.48 0 2.24-.87 4.3-2.32 5.88zm3.7-6.93c-.27-.14-1.58-.88-1.87-.98-.29-.1-.48-.14-.66.14-.18.29-.77.97-.9 1.16-.14.2-.29.33-.44.46-.15.13-.33.2-.52.2-.18 0-.37-.01-.54-.02-.28-.03-.96-.28-1.2-.58-.38-.46-.58-.98-.58-1.43 0-.35.08-.5.1-.64.1-.27.22-.63.35-.94.14-.3.03-.54-.23-.72-.37-.28-.78-.43-1.13-.52-.36-.08-.7-.14-1.02-.18-.58-.07-1.1-.14-1.56-.36-.37-.17-.65-.38-.8-.55-.15-.18-.18-.37-.1-.54.12-.28.37-.6.64-.84.27-.23.53-.4.82-.54.28-.14.5-.23.84-.23.25 0 .4.04.7.12.42.1.88.37 1.2.82.25.34.45.76.58 1.16.12.36.12.72.07.92-.06.22-.2.4-.43.58-.23.18-.54.37-.92.55-.37.18-.74.25-1.1.25-.34 0-.66-.07-.94-.22"/></svg>
            WhatsApp
          </DropdownItem>
          <DropdownItem onClick={() => handleShare('facebook')}>
            <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
            Facebook
          </DropdownItem>
          <DropdownItem onClick={() => handleShare('linkedin')}>
            <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2h-4a2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            LinkedIn
          </DropdownItem>
          <DropdownItem onClick={() => handleShare('email')}>
            <Mail className="h-4 w-4 mr-2" />
            Email
          </DropdownItem>
          <DropdownSeparator />
          <DropdownItem onClick={handleCopyLink}>
            {copied ? (
              <>
                <Check className="h-4 w-4 mr-2 text-primary" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 mr-2" />
                Copy Link
              </>
            )}
          </DropdownItem>
        </DropdownContent>
      </DropdownMenu>
    </div>
  )
}