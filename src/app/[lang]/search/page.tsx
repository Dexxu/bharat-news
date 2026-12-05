'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Search, X, Filter, Loader2 } from 'lucide-react'
import { ArticleCard } from '@/components/news/ArticleCard'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { DropdownMenu, DropdownTrigger, DropdownContent, DropdownItem, DropdownCheckboxItem, DropdownSeparator, DropdownLabel } from '@/components/ui/Dropdown'
import { cn } from '@/lib/utils'
import { Category, Language } from '@prisma/client'
import { INDIAN_LANGUAGES, MAJOR_LANGUAGES } from '@/lib/languages'
import { CATEGORY_LABELS } from '@/components/news/ArticleCard'

const CATEGORIES: { value: Category; label: string }[] = [
  { value: 'TOP_STORIES', label: 'Top Stories' },
  { value: 'INDIA', label: 'India' },
  { value: 'WORLD', label: 'World' },
  { value: 'POLITICS', label: 'Politics' },
  { value: 'BUSINESS', label: 'Business' },
  { value: 'TECHNOLOGY', label: 'Technology' },
  { value: 'SPORTS', label: 'Sports' },
  { value: 'ENTERTAINMENT', label: 'Entertainment' },
  { value: 'HEALTH', label: 'Health' },
  { value: 'SCIENCE', label: 'Science' },
  { value: 'LIFESTYLE', label: 'Lifestyle' },
  { value: 'EDUCATION', label: 'Education' },
  { value: 'ENVIRONMENT', label: 'Environment' },
  { value: 'OPINION', label: 'Opinion' },
]

interface SearchResult {
  articles: {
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
    publishedAt: string
    isBreaking: boolean
    isFeatured: boolean
    viewCount: number
    tags: string[]
  }[]
  total: number
  page: number
  totalPages: number
  query: string
}

export default function SearchPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = useParams<{ lang: string }>()
  const router = useRouter()
  const searchParams = useSearchParams()

  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [category, setCategory] = useState<Category | 'ALL'>(searchParams.get('category') as Category | 'ALL' || 'ALL')
  const [languages, setLanguages] = useState<Language[]>(
    searchParams.get('lang')?.split(',') as Language[] || [lang.toUpperCase() as Language]
  )
  const [dateRange, setDateRange] = useState(searchParams.get('date') || 'week')
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'relevance')
  const [page, setPage] = useState(1)
  const [results, setResults] = useState<SearchResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  // Update URL when filters change
  const updateURL = useCallback(() => {
    const params = new URLSearchParams()
    if (query) params.set('q', query)
    if (category !== 'ALL') params.set('category', category)
    if (languages.length !== 1 || languages[0] !== lang.toUpperCase()) {
      params.set('lang', languages.join(','))
    }
    if (dateRange !== 'week') params.set('date', dateRange)
    if (sortBy !== 'relevance') params.set('sort', sortBy)
    if (page > 1) params.set('page', page.toString())

    router.push(`/${lang}/search?${params.toString()}`, { scroll: false })
  }, [query, category, languages, dateRange, sortBy, page, router, lang])

  // Perform search
  const performSearch = useCallback(async () => {
    if (!query.trim()) {
      setResults(null)
      return
    }

    setLoading(true)
    try {
      const params = new URLSearchParams({
        q: query,
        page: page.toString(),
        limit: '20',
      })
      if (category !== 'ALL') params.set('category', category)
      if (languages.length > 0) params.set('lang', languages.join(','))
      if (dateRange !== 'week') params.set('date', dateRange)
      if (sortBy !== 'relevance') params.set('sort', sortBy)

      const res = await fetch(`/api/search?${params.toString()}`)
      if (res.ok) {
        const data = await res.json()
        setResults(data)
      }
    } catch (error) {
      console.error('Search failed:', error)
    } finally {
      setLoading(false)
    }
  }, [query, category, languages, dateRange, sortBy, page])

  // Search on query change (debounced)
  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1)
      performSearch()
    }, 300)
    return () => clearTimeout(timer)
  }, [query, category, languages, dateRange, sortBy, performSearch])

  // Update URL when page changes
  useEffect(() => {
    updateURL()
  }, [page, updateURL])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      setPage(1)
      performSearch()
    }
  }

  const clearFilters = () => {
    setCategory('ALL')
    setLanguages([lang.toUpperCase() as Language])
    setDateRange('week')
    setSortBy('relevance')
  }

  const hasActiveFilters = category !== 'ALL' || languages.length !== 1 || languages[0] !== lang.toUpperCase() || dateRange !== 'week' || sortBy !== 'relevance'

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <header className="space-y-4">
        <h1 className="text-3xl font-bold text-foreground">Search News</h1>

        {/* Search Form */}
        <form onSubmit={handleSubmit} className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search articles, topics, sources..."
            className="pl-12 pr-4 py-3 text-lg"
            autoFocus
          />
          <Button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2" size="lg">
            Search
          </Button>
        </form>

        {/* Active Filters */}
        {(hasActiveFilters || query) && (
          <div className="flex flex-wrap items-center gap-2">
            {query && (
              <Badge variant="outline" className="gap-1">
                <span>"{query}"</span>
                <button onClick={() => { setQuery(''); setPage(1); performSearch(); }} className="hover:text-destructive">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            {category !== 'ALL' && (
              <Badge variant="outline" className="gap-1" onClick={() => { setCategory('ALL'); setPage(1); performSearch(); }}>
                {CATEGORY_LABELS[category]}
                <X className="h-3 w-3" />
              </Badge>
            )}
            {languages.length !== 1 || languages[0] !== lang.toUpperCase() ? (
              <Badge variant="outline" className="gap-1" onClick={() => { setLanguages([lang.toUpperCase() as Language]); setPage(1); performSearch(); }}>
                {languages.length} languages
                <X className="h-3 w-3" />
              </Badge>
            ) : null}
            {dateRange !== 'week' && (
              <Badge variant="outline" className="gap-1" onClick={() => { setDateRange('week'); setPage(1); performSearch(); }}>
                Past {dateRange}
                <X className="h-3 w-3" />
              </Badge>
            )}
            {sortBy !== 'relevance' && (
              <Badge variant="outline" className="gap-1" onClick={() => { setSortBy('relevance'); setPage(1); performSearch(); }}>
                Sorted by {sortBy}
                <X className="h-3 w-3" />
              </Badge>
            )}
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Clear all
              </Button>
            )}
          </div>
        )}
      </header>

      {/* Filters Panel */}
      <div className={cn('space-y-4 border border-border rounded-xl p-4 transition-all', showFilters ? 'block' : 'hidden')}>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Filters</h2>
          <Button variant="ghost" size="sm" onClick={() => setShowFilters(false)}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Category Filter */}
          <div>
            <DropdownLabel>Category</DropdownLabel>
            <DropdownMenu>
              <DropdownTrigger className="w-full justify-between">
                {category === 'ALL' ? 'All Categories' : CATEGORY_LABELS[category]}
                <Filter className="h-4 w-4" />
              </DropdownTrigger>
              <DropdownContent align="end" className="w-56 max-h-60 overflow-y-auto">
                <DropdownCheckboxItem
                  checked={category === 'ALL'}
                  onClick={() => { setCategory('ALL'); setPage(1); performSearch(); }}
                >
                  All Categories
                </DropdownCheckboxItem>
                <DropdownSeparator />
                {CATEGORIES.map(cat => (
                  <DropdownCheckboxItem
                    key={cat.value}
                    checked={category === cat.value}
                    onClick={() => { setCategory(cat.value); setPage(1); performSearch(); }}
                  >
                    {cat.label}
                  </DropdownCheckboxItem>
                ))}
              </DropdownContent>
            </DropdownMenu>
          </div>

          {/* Language Filter */}
          <div>
            <DropdownLabel>Languages</DropdownLabel>
            <DropdownMenu>
              <DropdownTrigger className="w-full justify-between">
                {languages.length === 1
                  ? INDIAN_LANGUAGES.find(l => l.code === languages[0])?.nativeName || languages[0]
                  : `${languages.length} selected`}
                <Filter className="h-4 w-4" />
              </DropdownTrigger>
              <DropdownContent align="end" className="w-64 max-h-60 overflow-y-auto">
                {MAJOR_LANGUAGES.map(code => {
                  const lang = INDIAN_LANGUAGES.find(l => l.code === code)
                  if (!lang) return null
                  return (
                    <DropdownCheckboxItem
                      key={lang.code}
                      checked={languages.includes(lang.code as Language)}
                      onClick={() => {
                        const newLangs = languages.includes(lang.code as Language)
                          ? languages.filter(l => l !== lang.code)
                          : [...languages, lang.code as Language]
                        setLanguages(newLangs)
                        setPage(1)
                        performSearch()
                      }}
                    >
                      {lang.nativeName}
                    </DropdownCheckboxItem>
                  )
                })}
              </DropdownContent>
            </DropdownMenu>
          </div>

          {/* Date Range */}
          <div>
            <DropdownLabel>Date Range</DropdownLabel>
            <DropdownMenu>
              <DropdownTrigger className="w-full justify-between">
                {dateRange === 'day' ? 'Past 24 hours' : dateRange === 'week' ? 'Past week' : dateRange === 'month' ? 'Past month' : 'Past year'}
                <Filter className="h-4 w-4" />
              </DropdownTrigger>
              <DropdownContent align="end">
                {['day', 'week', 'month', 'year'].map(range => (
                  <DropdownItem
                    key={range}
                    onClick={() => { setDateRange(range as any); setPage(1); performSearch(); }}
                    className={dateRange === range ? 'bg-primary/10 text-primary' : ''}
                  >
                    {range === 'day' && 'Past 24 hours'}
                    {range === 'week' && 'Past week'}
                    {range === 'month' && 'Past month'}
                    {range === 'year' && 'Past year'}
                  </DropdownItem>
                ))}
              </DropdownContent>
            </DropdownMenu>
          </div>

          {/* Sort By */}
          <div>
            <DropdownLabel>Sort By</DropdownLabel>
            <DropdownMenu>
              <DropdownTrigger className="w-full justify-between">
                {sortBy === 'relevance' ? 'Relevance' : sortBy === 'date' ? 'Newest First' : 'Oldest First'}
                <Filter className="h-4 w-4" />
              </DropdownTrigger>
              <DropdownContent align="end">
                <DropdownItem onClick={() => { setSortBy('relevance'); setPage(1); performSearch(); }} className={sortBy === 'relevance' ? 'bg-primary/10 text-primary' : ''}>Relevance</DropdownItem>
                <DropdownItem onClick={() => { setSortBy('date'); setPage(1); performSearch(); }} className={sortBy === 'date' ? 'bg-primary/10 text-primary' : ''}>Newest First</DropdownItem>
                <DropdownItem onClick={() => { setSortBy('oldest'); setPage(1); performSearch(); }} className={sortBy === 'oldest' ? 'bg-primary/10 text-primary' : ''}>Oldest First</DropdownItem>
              </DropdownContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Toggle Filters Button */}
      <Button
        variant="outline"
        onClick={() => setShowFilters(!showFilters)}
        className={cn('gap-2', hasActiveFilters && 'border-primary text-primary')}
      >
        <Filter className="h-4 w-4" />
        Filters {hasActiveFilters && <span className="bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded-full">{Object.values({ category, languages, dateRange, sortBy }).filter(v => v !== 'ALL' && v !== 'week' && v !== 'relevance' && (!Array.isArray(v) || v.length > 1)).length}</span>}
      </Button>

      {/* Results */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <span className="ml-3 text-muted-foreground">Searching...</span>
        </div>
      )}

      {!loading && query && !results && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold text-foreground mb-2">No results yet</h2>
          <p className="text-muted-foreground">Try adjusting your search terms or filters</p>
        </div>
      )}

      {!loading && results && results.articles.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📭</div>
          <h2 className="text-2xl font-bold text-foreground mb-2">No articles found</h2>
          <p className="text-muted-foreground mb-4">No results for "{query}" with current filters</p>
          <Button variant="outline" onClick={clearFilters}>Clear filters</Button>
        </div>
      )}

      {!loading && results && results.articles.length > 0 && (
        <>
          <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
            <span>Found {results.total.toLocaleString()} results</span>
            <span>Page {results.page} of {results.totalPages}</span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {results.articles.map(article => (
              <ArticleCard key={article.id} article={article} variant="default" />
            ))}
          </div>

          {/* Pagination */}
          {results.totalPages > 1 && (
            <nav className="flex items-center justify-center gap-2 mt-8" aria-label="Pagination">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={results.page === 1}
              >
                Previous
              </Button>
              {Array.from({ length: Math.min(5, results.totalPages) }, (_, i) => {
                let pageNum: number
                if (results.totalPages <= 5) pageNum = i + 1
                else if (results.page <= 3) pageNum = i + 1
                else if (results.page >= results.totalPages - 2) pageNum = results.totalPages - 4 + i
                else pageNum = results.page - 2 + i

                return (
                  <Button
                    key={pageNum}
                    variant={results.page === pageNum ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setPage(pageNum)}
                  >
                    {pageNum}
                  </Button>
                )
              })}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(p => Math.min(results.totalPages, p + 1))}
                disabled={results.page === results.totalPages}
              >
                Next
              </Button>
            </nav>
          )}
        </>
      )}

      {/* Search Suggestions when empty */}
      {!loading && !query && !results && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-foreground">Popular Searches</h2>
          <div className="flex flex-wrap gap-2">
            {[
              'Elections 2024',
              'Stock Market',
              'Cricket World Cup',
              'AI Technology',
              'Climate Change',
              'Startup Funding',
              'Bollywood Movies',
              'Health Tips',
            ].map(term => (
              <Button
                key={term}
                variant="outline"
                size="sm"
                onClick={() => { setQuery(term); setPage(1); performSearch(); }}
              >
                {term}
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// Need to add useParams import
import { useParams } from 'next/navigation'