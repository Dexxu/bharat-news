'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import {
  DropdownMenu,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownLabel,
  DropdownCheckboxItem,
} from '@/components/ui/Dropdown'
import {
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Flag,
  Star,
} from 'lucide-react'
import { ArticleCard } from '@/components/news/ArticleCard'
import { formatDate, timeAgo, cn } from '@/lib/utils'
import { Category, Language } from '@prisma/client'
import { INDIAN_LANGUAGES } from '@/lib/languages'
import { CATEGORY_LABELS, CATEGORY_COLORS } from '@/components/news/ArticleCard'

const mockArticles = [
  { id: '1', title: 'Major policy announcement expected today', slug: 'major-policy-announcement', excerpt: 'Government sources indicate a major policy announcement...', language: 'HI' as Language, category: 'POLITICS' as Category, publishedAt: new Date().toISOString(), sourceName: 'NDTV India', viewCount: 15420, isBreaking: true, isFeatured: false, status: 'PUBLISHED' },
  { id: '2', title: 'Stock market hits all-time high', slug: 'stock-market-high', excerpt: 'Benchmark indices surge to record levels...', language: 'EN' as Language, category: 'BUSINESS' as Category, publishedAt: new Date(Date.now() - 1800000).toISOString(), sourceName: 'Economic Times', viewCount: 8932, isBreaking: false, isFeatured: true, status: 'PUBLISHED' },
  { id: '3', title: 'Cricket World Cup final preview', slug: 'cricket-wc-preview', excerpt: 'Team India prepares for the final showdown...', language: 'TA' as Language, category: 'SPORTS' as Category, publishedAt: new Date(Date.now() - 3600000).toISOString(), sourceName: 'Dinamalar', viewCount: 12500, isBreaking: false, isFeatured: false, status: 'PUBLISHED' },
  { id: '4', title: 'New AI breakthrough in healthcare', slug: 'ai-healthcare-breakthrough', excerpt: 'Researchers develop new diagnostic tool...', language: 'EN' as Language, category: 'TECHNOLOGY' as Category, publishedAt: new Date(Date.now() - 7200000).toISOString(), sourceName: 'The Hindu', viewCount: 5600, isBreaking: false, isFeatured: false, status: 'PUBLISHED' },
  { id: '5', title: 'Bollywood star announces new film', slug: 'bollywood-new-film', excerpt: 'Superstar reveals upcoming project...', language: 'HI' as Language, category: 'ENTERTAINMENT' as Category, publishedAt: new Date(Date.now() - 10800000).toISOString(), sourceName: 'Times of India', viewCount: 23400, isBreaking: false, isFeatured: false, status: 'PUBLISHED' },
]

export default function ArticlesPage() {
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<Category | 'ALL'>('ALL')
  const [languageFilter, setLanguageFilter] = useState<Language | 'ALL'>('ALL')
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PUBLISHED' | 'DRAFT' | 'ARCHIVED'>('ALL')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  const categories: Category[] = ['TOP_STORIES', 'INDIA', 'WORLD', 'POLITICS', 'BUSINESS', 'TECHNOLOGY', 'SPORTS', 'ENTERTAINMENT', 'HEALTH', 'SCIENCE', 'LIFESTYLE', 'EDUCATION', 'ENVIRONMENT', 'OPINION']

  const filteredArticles = mockArticles.filter(a => {
    if (search && !a.title.toLowerCase().includes(search.toLowerCase()) && !a.excerpt.toLowerCase().includes(search.toLowerCase())) return false
    if (categoryFilter !== 'ALL' && a.category !== categoryFilter) return false
    if (languageFilter !== 'ALL' && a.language !== languageFilter) return false
    if (statusFilter !== 'ALL' && a.status !== statusFilter) return false
    return true
  })

  const handleBulkAction = (action: 'publish' | 'archive' | 'delete' | 'feature' | 'break') => {
    if (selectedIds.length === 0) return
    console.log(`Bulk ${action}:`, selectedIds)
    // In real app, call API
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Articles</h1>
          <p className="text-muted-foreground">Manage and moderate news articles</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Article
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search articles..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            <DropdownMenu>
              <DropdownTrigger className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filters
                {categoryFilter !== 'ALL' || languageFilter !== 'ALL' || statusFilter !== 'ALL' && (
                  <span className="bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded-full">
                    {(categoryFilter !== 'ALL') + (languageFilter !== 'ALL') + (statusFilter !== 'ALL')}
                  </span>
                )}
              </DropdownTrigger>
              <DropdownContent align="end" className="w-80">
                <DropdownLabel>Category</DropdownLabel>
                <DropdownCheckboxItem checked={categoryFilter === 'ALL'} onClick={() => setCategoryFilter('ALL')}>All</DropdownCheckboxItem>
                {categories.map(cat => (
                  <DropdownCheckboxItem key={cat} checked={categoryFilter === cat} onClick={() => setCategoryFilter(cat)} className={cn(CATEGORY_COLORS[cat])}>
                    {CATEGORY_LABELS[cat]}
                  </DropdownCheckboxItem>
                ))}
                <DropdownSeparator />
                <DropdownLabel>Language</DropdownLabel>
                <DropdownCheckboxItem checked={languageFilter === 'ALL'} onClick={() => setLanguageFilter('ALL')}>All</DropdownCheckboxItem>
                {INDIAN_LANGUAGES.map(lang => (
                  <DropdownCheckboxItem key={lang.code} checked={languageFilter === lang.code} onClick={() => setLanguageFilter(lang.code as Language)}>
                    {lang.nativeName}
                  </DropdownCheckboxItem>
                ))}
                <DropdownSeparator />
                <DropdownLabel>Status</DropdownLabel>
                <DropdownCheckboxItem checked={statusFilter === 'ALL'} onClick={() => setStatusFilter('ALL')}>All</DropdownCheckboxItem>
                <DropdownCheckboxItem checked={statusFilter === 'PUBLISHED'} onClick={() => setStatusFilter('PUBLISHED')}>Published</DropdownCheckboxItem>
                <DropdownCheckboxItem checked={statusFilter === 'DRAFT'} onClick={() => setStatusFilter('DRAFT')}>Draft</DropdownCheckboxItem>
                <DropdownCheckboxItem checked={statusFilter === 'ARCHIVED'} onClick={() => setStatusFilter('ARCHIVED')}>Archived</DropdownCheckboxItem>
              </DropdownContent>
            </DropdownMenu>
          </div>
        </CardContent>
      </Card>

      {/* Bulk Actions Bar */}
      {selectedIds.length > 0 && (
        <Card className="border-primary bg-primary/5">
          <CardContent className="flex items-center justify-between py-3">
            <span className="font-medium">{selectedIds.length} selected</span>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => handleBulkAction('publish')}>Publish</Button>
              <Button variant="outline" size="sm" onClick={() => handleBulkAction('archive')}>Archive</Button>
              <Button variant="outline" size="sm" onClick={() => handleBulkAction('feature')}>Feature</Button>
              <Button variant="outline" size="sm" onClick={() => handleBulkAction('break')}>Breaking</Button>
              <Button variant="destructive" size="sm" onClick={() => handleBulkAction('delete')}>Delete</Button>
              <Button variant="ghost" size="sm" onClick={() => setSelectedIds([])}>
                <ChevronLeft className="h-4 w-4" />
                Clear
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Articles Table/List */}
      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filteredArticles.length > 0 ? (
            <div className="divide-y divide-border">
              {filteredArticles.map(article => (
                <article
                  key={article.id}
                  className="flex items-center gap-4 p-4 hover:bg-accent/50 transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(article.id)}
                    onChange={e => e.target.checked ? setSelectedIds([...selectedIds, article.id]) : setSelectedIds(selectedIds.filter(id => id !== article.id))}
                    className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                    aria-label={`Select ${article.title}`}
                  />
                  <div className="relative h-16 w-24 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
                    <div className="flex items-center justify-center h-full w-full text-muted-foreground text-xs">IMG</div>
                    {article.isBreaking && (
                      <Badge variant="destructive" className="absolute top-1 left-1 text-[10px] animate-pulse">LIVE</Badge>
                    )}
                    {article.isFeatured && !article.isBreaking && (
                      <Badge variant="warning" className="absolute top-1 left-1 text-[10px]">FEATURED</Badge>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <Badge variant="outline" className={cn(CATEGORY_COLORS[article.category])}>
                        {CATEGORY_LABELS[article.category]}
                      </Badge>
                      <Badge variant="outline" className="text-muted-foreground">
                        {INDIAN_LANGUAGES.find(l => l.code === article.language)?.nativeName || article.language}
                      </Badge>
                      <Badge variant={article.status === 'PUBLISHED' ? 'success' : article.status === 'DRAFT' ? 'warning' : 'secondary'}>
                        {article.status}
                      </Badge>
                    </div>
                    <h3 className="font-medium text-foreground line-clamp-1 mb-1">{article.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-1">{article.excerpt}</p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                      <span>{article.sourceName}</span>
                      <span>·</span>
                      <time>{timeAgo(article.publishedAt)}</time>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <ExternalLink className="h-3 w-3" />
                        {article.viewCount.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" aria-label="View article">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="Edit article">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <DropdownMenu>
                      <DropdownTrigger asChild>
                        <Button variant="ghost" size="icon" aria-label="More options">
                          <Flag className="h-4 w-4" />
                        </Button>
                      </DropdownTrigger>
                      <DropdownContent align="end">
                        <DropdownItem onClick={() => handleBulkAction('feature')}>
                          <Star className="h-4 w-4 mr-2" />
                          {article.isFeatured ? 'Remove from Featured' : 'Mark as Featured'}
                        </DropdownItem>
                        <DropdownItem onClick={() => handleBulkAction('break')} className={article.isBreaking ? 'text-destructive' : ''}>
                          <Flag className="h-4 w-4 mr-2" />
                          {article.isBreaking ? 'Remove Breaking' : 'Mark as Breaking'}
                        </DropdownItem>
                        <DropdownSeparator />
                        <DropdownItem>
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View Source
                        </DropdownItem>
                        <DropdownSeparator />
                        <DropdownItem className="text-destructive">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownItem>
                      </DropdownContent>
                    </DropdownMenu>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="text-6xl mb-4">📰</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">No articles found</h3>
              <p className="text-muted-foreground">Try adjusting your filters</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      <nav className="flex items-center justify-center gap-2" aria-label="Pagination">
        <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <span className="px-3 py-2 text-sm text-muted-foreground">Page {page}</span>
        <Button variant="outline" size="sm" onClick={() => setPage(p => p + 1)}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </nav>
    </div>
  )
}