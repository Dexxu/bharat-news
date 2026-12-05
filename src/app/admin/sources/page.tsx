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
  RefreshCw,
  Edit,
  Trash2,
  ExternalLink,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Loader2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { formatNumber, timeAgo, cn } from '@/lib/utils'
import { Language } from '@prisma/client'
import { INDIAN_LANGUAGES } from '@/lib/languages'

const mockSources = [
  { id: '1', name: 'BBC Hindi', url: 'https://www.bbc.com/hindi/index.xml', language: 'HI' as Language, category: 'TOP_STORIES', isActive: true, lastFetched: new Date().toISOString(), lastError: null, errorCount: 0, fetchInterval: 30, priority: 1, articleCount: 1250 },
  { id: '2', name: 'NDTV India', url: 'https://feeds.feedburner.com/ndtvnews-india-news', language: 'HI' as Language, category: 'INDIA', isActive: true, lastFetched: new Date(Date.now() - 300000).toISOString(), lastError: null, errorCount: 0, fetchInterval: 15, priority: 1, articleCount: 980 },
  { id: '3', name: 'Anandabazar Patrika', url: 'https://www.anandabazar.com/rss/feed.xml', language: 'BN' as Language, category: 'TOP_STORIES', isActive: true, lastFetched: new Date(Date.now() - 600000).toISOString(), lastError: null, errorCount: 0, fetchInterval: 30, priority: 1, articleCount: 850 },
  { id: '4', name: 'Eenadu', url: 'https://www.eenadu.net/rss/feed.xml', language: 'TE' as Language, category: 'TOP_STORIES', isActive: true, lastFetched: new Date(Date.now() - 900000).toISOString(), lastError: null, errorCount: 0, fetchInterval: 30, priority: 1, articleCount: 720 },
  { id: '5', name: 'Maharashtra Times', url: 'https://www.maharashtratimes.com/rssfeedsection/2328738.cms', language: 'MR' as Language, category: 'TOP_STORIES', isActive: true, lastFetched: new Date(Date.now() - 1200000).toISOString(), lastError: null, errorCount: 0, fetchInterval: 30, priority: 1, articleCount: 680 },
  { id: '6', name: 'Dinamalar', url: 'https://www.dinamalar.com/rss/latest-news.xml', language: 'TA' as Language, category: 'TOP_STORIES', isActive: true, lastFetched: new Date(Date.now() - 1500000).toISOString(), lastError: null, errorCount: 0, fetchInterval: 30, priority: 1, articleCount: 620 },
  { id: '7', name: 'BBC Tamil', url: 'https://www.bbc.com/tamil/index.xml', language: 'TA' as Language, category: 'TOP_STORIES', isActive: false, lastFetched: new Date(Date.now() - 86400000).toISOString(), lastError: 'Connection timeout', errorCount: 3, fetchInterval: 30, priority: 2, articleCount: 450 },
  { id: '8', name: 'The Hindu', url: 'https://www.thehindu.com/news/national/feeder/default.rss', language: 'EN' as Language, category: 'INDIA', isActive: true, lastFetched: new Date(Date.now() - 180000).toISOString(), lastError: null, errorCount: 0, fetchInterval: 15, priority: 1, articleCount: 2100 },
  { id: '9', name: 'Times of India', url: 'https://timesofindia.indiatimes.com/rssfeeds/-2128936835.cms', language: 'EN' as Language, category: 'TOP_STORIES', isActive: true, lastFetched: new Date(Date.now() - 240000).toISOString(), lastError: null, errorCount: 0, fetchInterval: 15, priority: 1, articleCount: 1850 },
  { id: '10', name: 'Prabhat Khabar', url: 'https://www.prabhatkhabar.com/rss', language: 'HI' as Language, category: 'TOP_STORIES', isActive: true, lastFetched: new Date(Date.now() - 3600000).toISOString(), lastError: 'Invalid XML', errorCount: 2, fetchInterval: 60, priority: 3, articleCount: 320 },
]

const categories = ['TOP_STORIES', 'INDIA', 'WORLD', 'POLITICS', 'BUSINESS', 'TECHNOLOGY', 'SPORTS', 'ENTERTAINMENT', 'HEALTH', 'SCIENCE', 'LIFESTYLE', 'EDUCATION', 'ENVIRONMENT', 'OPINION']

export default function SourcesPage() {
  const [search, setSearch] = useState('')
  const [languageFilter, setLanguageFilter] = useState<Language | 'ALL'>('ALL')
  const [categoryFilter, setCategoryFilter] = useState<string | 'ALL'>('ALL')
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'active' | 'inactive' | 'error'>('ALL')
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [fetchingIds, setFetchingIds] = useState<string[]>([])

  const filteredSources = mockSources.filter(s => {
    if (search && !s.name.toLowerCase().includes(search.toLowerCase()) && !s.url.toLowerCase().includes(search.toLowerCase())) return false
    if (languageFilter !== 'ALL' && s.language !== languageFilter) return false
    if (categoryFilter !== 'ALL' && s.category !== categoryFilter) return false
    if (statusFilter === 'active' && !s.isActive) return false
    if (statusFilter === 'inactive' && s.isActive) return false
    if (statusFilter === 'error' && !s.lastError) return false
    return true
  })

  const fetchSource = async (sourceId: string) => {
    setFetchingIds(prev => [...prev, sourceId])
    setLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    setFetchingIds(prev => prev.filter(id => id !== sourceId))
    setLoading(false)
  }

  const fetchAllSources = async () => {
    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 3000))
    setLoading(false)
  }

  const toggleSource = (sourceId: string) => {
    // In real app, call API
    console.log('Toggle source:', sourceId)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">RSS Sources</h1>
          <p className="text-muted-foreground">Manage news feed sources and monitor fetch status</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={fetchAllSources} disabled={loading} loading={loading}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Fetch All
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Source
          </Button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Sources" value={mockSources.length} icon={ExternalLink} />
        <StatCard title="Active" value={mockSources.filter(s => s.isActive).length} icon={CheckCircle} variant="success" />
        <StatCard title="Inactive" value={mockSources.filter(s => !s.isActive).length} icon={XCircle} variant="warning" />
        <StatCard title="With Errors" value={mockSources.filter(s => s.lastError).length} icon={AlertTriangle} variant="destructive" />
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search sources..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            <DropdownMenu>
              <DropdownTrigger className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filters
              </DropdownTrigger>
              <DropdownContent align="end" className="w-80">
                <DropdownLabel>Language</DropdownLabel>
                <DropdownCheckboxItem checked={languageFilter === 'ALL'} onClick={() => setLanguageFilter('ALL')}>All</DropdownCheckboxItem>
                {INDIAN_LANGUAGES.map(lang => (
                  <DropdownCheckboxItem key={lang.code} checked={languageFilter === lang.code} onClick={() => setLanguageFilter(lang.code as Language)}>
                    {lang.nativeName}
                  </DropdownCheckboxItem>
                ))}
                <DropdownSeparator />
                <DropdownLabel>Category</DropdownLabel>
                <DropdownCheckboxItem checked={categoryFilter === 'ALL'} onClick={() => setCategoryFilter('ALL')}>All</DropdownCheckboxItem>
                {categories.map(cat => (
                  <DropdownCheckboxItem key={cat} checked={categoryFilter === cat} onClick={() => setCategoryFilter(cat)}>
                    {cat.replace('_', ' ')}
                  </DropdownCheckboxItem>
                ))}
                <DropdownSeparator />
                <DropdownLabel>Status</DropdownLabel>
                <DropdownCheckboxItem checked={statusFilter === 'ALL'} onClick={() => setStatusFilter('ALL')}>All</DropdownCheckboxItem>
                <DropdownCheckboxItem checked={statusFilter === 'active'} onClick={() => setStatusFilter('active')}>Active</DropdownCheckboxItem>
                <DropdownCheckboxItem checked={statusFilter === 'inactive'} onClick={() => setStatusFilter('inactive')}>Inactive</DropdownCheckboxItem>
                <DropdownCheckboxItem checked={statusFilter === 'error'} onClick={() => setStatusFilter('error')}>Has Errors</DropdownCheckboxItem>
              </DropdownContent>
            </DropdownMenu>
          </div>
        </CardContent>
      </Card>

      {/* Sources Table */}
      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filteredSources.length > 0 ? (
            <div className="divide-y divide-border">
              {/* Table Header */}
              <div className="hidden md:grid grid-cols-[1fr_80px_100px_120px_100px_80px_100px_100px_80px] gap-4 px-4 py-3 text-sm font-medium text-muted-foreground border-b border-border">
                <span>Source</span>
                <span>Language</span>
                <span>Category</span>
                <span>Status</span>
                <span>Articles</span>
                <span>Interval</span>
                <span>Last Fetched</span>
                <span>Errors</span>
                <span>Actions</span>
              </div>

              {filteredSources.map(source => {
                const lang = INDIAN_LANGUAGES.find(l => l.code === source.language)
                const isFetching = fetchingIds.includes(source.id)

                return (
                  <div
                    key={source.id}
                    className="flex items-center gap-4 p-4 hover:bg-accent/50 transition-colors"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-foreground truncate">{source.name}</h4>
                        {source.priority === 1 && <Badge variant="secondary" className="text-xs">Priority</Badge>}
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{source.url}</p>
                    </div>

                    <div className="hidden md:block w-20 text-center">
                      <Badge variant="outline" className="text-xs">{lang?.nativeName || source.language}</Badge>
                    </div>

                    <div className="hidden md:block w-24 text-center">
                      <Badge variant="outline" className="text-xs">{source.category.replace('_', ' ')}</Badge>
                    </div>

                    <div className="hidden md:block w-24 text-center">
                      <Badge variant={source.isActive ? 'success' : 'secondary'}>
                        {source.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>

                    <div className="hidden md:block w-16 text-center text-sm font-mono">
                      {formatNumber(source.articleCount)}
                    </div>

                    <div className="hidden md:block w-16 text-center text-sm">
                      {source.fetchInterval}m
                    </div>

                    <div className="hidden md:block w-24 text-center text-sm text-muted-foreground">
                      {timeAgo(source.lastFetched)}
                    </div>

                    <div className="hidden md:block w-16 text-center">
                      {source.errorCount > 0 ? (
                        <Badge variant="destructive" className="text-xs">{source.errorCount}</Badge>
                      ) : (
                        <Badge variant="success" className="text-xs">0</Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" onClick={() => fetchSource(source.id)} disabled={isFetching || loading} aria-label="Fetch now">
                        {isFetching ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
                      </Button>
                      <Button variant="ghost" size="icon" asChild aria-label="View source">
                        <a href={source.url} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => toggleSource(source.id)} aria-label={source.isActive ? 'Deactivate' : 'Activate'}>
                        {source.isActive ? <XCircle className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
                      </Button>
                      <Button variant="ghost" size="icon" aria-label="Edit source">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )
              })}

              {/* Mobile Card View */}
              <div className="md:hidden">
                {filteredSources.map(source => {
                  const lang = INDIAN_LANGUAGES.find(l => l.code === source.language)
                  const isFetching = fetchingIds.includes(source.id)

                  return (
                    <div key={source.id} className="p-4 border-b border-border">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-foreground">{source.name}</h4>
                          <p className="text-xs text-muted-foreground truncate">{source.url}</p>
                        </div>
                        <Badge variant={source.isActive ? 'success' : 'secondary'}>{source.isActive ? 'Active' : 'Inactive'}</Badge>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-2">
                        <Badge variant="outline" className="text-xs">{lang?.nativeName || source.language}</Badge>
                        <Badge variant="outline" className="text-xs">{source.category.replace('_', ' ')}</Badge>
                        <Badge variant="outline" className="text-xs">{source.fetchInterval}m</Badge>
                        {source.errorCount > 0 && <Badge variant="destructive" className="text-xs">{source.errorCount} errors</Badge>}
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                        <span>{formatNumber(source.articleCount)} articles</span>
                        <span>Last: {timeAgo(source.lastFetched)}</span>
                      </div>
                      {source.lastError && (
                        <div className="p-2 bg-destructive/10 text-destructive text-xs rounded mb-2">
                          {source.lastError}
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm" onClick={() => fetchSource(source.id)} disabled={isFetching || loading}>
                          {isFetching ? <Loader2 className="h-3 w-3 mr-1 animate-spin" /> : <RefreshCw className="h-3 w-3 mr-1" />}
                          Fetch
                        </Button>
                        <Button variant="ghost" size="icon" asChild>
                          <a href={source.url} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-4 w-4" /></a>
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => toggleSource(source.id)}>
                          {source.isActive ? <XCircle className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
                        </Button>
                        <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="text-6xl mb-4">📡</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">No sources found</h3>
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

function StatCard({ title, value, icon: Icon, variant = 'default' }: {
  title: string
  value: number
  icon: React.ComponentType<{ className?: string }>
  variant?: 'default' | 'success' | 'warning' | 'destructive'
}) {
  const colors = {
    default: 'bg-primary/10 text-primary',
    success: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    destructive: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  }

  return (
    <Card className={cn(variant !== 'default' && `border-${variant}/50`)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold text-foreground mt-1">{value}</p>
          </div>
          <div className={cn('p-3 rounded-xl', colors[variant])}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}