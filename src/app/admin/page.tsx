'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import {
  Newspaper,
  Rss,
  Users,
  TrendingUp,
  Clock,
  AlertTriangle,
  Eye,
  ExternalLink,
  RefreshCw,
  Plus,
} from 'lucide-react'
import { formatNumber, timeAgo, cn } from '@/lib/utils'
import { Category, Language } from '@prisma/client'
import { INDIAN_LANGUAGES } from '@/lib/languages'
import { CATEGORY_LABELS, CATEGORY_COLORS } from '@/components/news/ArticleCard'

interface StatsData {
  totalArticles: number
  articlesToday: number
  totalSources: number
  activeSources: number
  totalUsers: number
  breakingNews: number
  byLanguage: { language: Language; count: number }[]
  byCategory: { category: Category; count: number }[]
  recentArticles: {
    id: string
    title: string
    language: Language
    category: Category
    publishedAt: string
    sourceName: string
    viewCount: number
    isBreaking: boolean
    isFeatured: boolean
  }[]
  sourceStatus: {
    name: string
    language: Language
    isActive: boolean
    lastFetched: string | null
    lastError: string | null
    errorCount: number
    articleCount: number
  }[]
}

const mockStats: StatsData = {
  totalArticles: 125847,
  articlesToday: 1247,
  totalSources: 156,
  activeSources: 142,
  totalUsers: 8934,
  breakingNews: 3,
  byLanguage: [
    { language: 'HI', count: 28450 },
    { language: 'EN', count: 25600 },
    { language: 'BN', count: 15200 },
    { language: 'TE', count: 12800 },
    { language: 'MR', count: 11500 },
    { language: 'TA', count: 9800 },
    { language: 'GU', count: 7200 },
    { language: 'KN', count: 6500 },
    { language: 'ML', count: 5800 },
    { language: 'UR', count: 4900 },
  ],
  byCategory: [
    { category: 'TOP_STORIES', count: 28500 },
    { category: 'INDIA', count: 22100 },
    { category: 'POLITICS', count: 15600 },
    { category: 'BUSINESS', count: 14200 },
    { category: 'SPORTS', count: 12800 },
    { category: 'ENTERTAINMENT', count: 11500 },
    { category: 'TECHNOLOGY', count: 8900 },
    { category: 'WORLD', count: 7200 },
    { category: 'HEALTH', count: 3100 },
    { category: 'SCIENCE', count: 2400 },
  ],
  recentArticles: [
    { id: '1', title: 'Major policy announcement expected today', language: 'HI', category: 'POLITICS', publishedAt: new Date().toISOString(), sourceName: 'NDTV India', viewCount: 15420, isBreaking: true, isFeatured: false },
    { id: '2', title: 'Stock market hits all-time high', language: 'EN', category: 'BUSINESS', publishedAt: new Date(Date.now() - 1800000).toISOString(), sourceName: 'Economic Times', viewCount: 8932, isBreaking: false, isFeatured: true },
    { id: '3', title: 'Cricket World Cup final preview', language: 'TA', category: 'SPORTS', publishedAt: new Date(Date.now() - 3600000).toISOString(), sourceName: 'Dinamalar', viewCount: 12500, isBreaking: false, isFeatured: false },
  ],
  sourceStatus: [
    { name: 'BBC Hindi', language: 'HI', isActive: true, lastFetched: new Date().toISOString(), lastError: null, errorCount: 0, articleCount: 1250 },
    { name: 'NDTV India', language: 'HI', isActive: true, lastFetched: new Date(Date.now() - 300000).toISOString(), lastError: null, errorCount: 0, articleCount: 980 },
    { name: 'Anandabazar Patrika', language: 'BN', isActive: true, lastFetched: new Date(Date.now() - 600000).toISOString(), lastError: null, errorCount: 0, articleCount: 850 },
    { name: 'Eenadu', language: 'TE', isActive: true, lastFetched: new Date(Date.now() - 900000).toISOString(), lastError: null, errorCount: 0, articleCount: 720 },
    { name: 'Maharashtra Times', language: 'MR', isActive: true, lastFetched: new Date(Date.now() - 1200000).toISOString(), lastError: null, errorCount: 0, articleCount: 680 },
  ],
}

export default function AdminDashboard() {
  const stats = mockStats

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Overview of your news platform</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Article
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard
          title="Total Articles"
          value={formatNumber(stats.totalArticles)}
          icon={Newspaper}
          trend="+12.5%"
          trendUp
        />
        <StatCard
          title="Today's Articles"
          value={formatNumber(stats.articlesToday)}
          icon={Clock}
          trend="+8.2%"
          trendUp
        />
        <StatCard
          title="RSS Sources"
          value={`${stats.activeSources}/${stats.totalSources}`}
          icon={Rss}
          trend={`${stats.totalSources - stats.activeSources} inactive`}
          trendUp={false}
        />
        <StatCard
          title="Total Users"
          value={formatNumber(stats.totalUsers)}
          icon={Users}
          trend="+5.1%"
          trendUp
        />
        <StatCard
          title="Breaking News"
          value={stats.breakingNews}
          icon={AlertTriangle}
          variant="destructive"
        />
        <StatCard
          title="Page Views (24h)"
          value="2.4M"
          icon={Eye}
          trend="+15.3%"
          trendUp
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Articles by Language */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Articles by Language</CardTitle>
            <Badge variant="outline">Top 10</Badge>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats.byLanguage.map((item, index) => {
                const lang = INDIAN_LANGUAGES.find(l => l.code === item.language)
                const percentage = (item.count / stats.totalArticles * 100).toFixed(1)
                return (
                  <div key={item.language} className="flex items-center gap-3">
                    <span className="w-6 text-right font-mono text-sm text-muted-foreground">{index + 1}.</span>
                    <div className="flex-1 flex items-center gap-2">
                      <span className="w-24 font-medium text-sm">{lang?.nativeName || item.language}</span>
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="w-20 text-right text-sm font-mono">{formatNumber(item.count)}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Articles by Category */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Articles by Category</CardTitle>
            <Badge variant="outline">All</Badge>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats.byCategory.map((item, index) => {
                const categoryColor = CATEGORY_COLORS[item.category]
                const percentage = (item.count / stats.totalArticles * 100).toFixed(1)
                return (
                  <div key={item.category} className="flex items-center gap-3">
                    <span className="w-6 text-right font-mono text-sm text-muted-foreground">{index + 1}.</span>
                    <Badge variant="outline" className={cn('w-28 text-xs justify-center', categoryColor)}>
                      {CATEGORY_LABELS[item.category]}
                    </Badge>
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%`, backgroundColor: categoryColor.replace('text-', 'bg-').replace('/30', '') }}
                      />
                    </div>
                    <span className="w-20 text-right text-sm font-mono">{formatNumber(item.count)}</span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Articles & Source Status */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Articles */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Articles</CardTitle>
            <Button variant="ghost" size="sm">View All</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats.recentArticles.map(article => {
                const categoryColor = CATEGORY_COLORS[article.category]
                return (
                  <div key={article.id} className="flex items-start gap-3 p-3 hover:bg-accent/50 rounded-lg transition-colors">
                    <div className="flex-shrink-0 w-20 h-14 bg-muted rounded-lg flex items-center justify-center">
                      {article.isBreaking && <span className="text-xs bg-destructive/10 text-destructive px-1.5 py-0.5 rounded">LIVE</span>}
                      {article.isFeatured && !article.isBreaking && <span className="text-xs bg-yellow-100 text-yellow-800 px-1.5 py-0.5 rounded">FEATURED</span>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className={cn('text-xs', categoryColor)}>
                          {CATEGORY_LABELS[article.category]}
                        </Badge>
                        <Badge variant="outline" className="text-xs text-muted-foreground">
                          {INDIAN_LANGUAGES.find(l => l.code === article.language)?.nativeName || article.language}
                        </Badge>
                      </div>
                      <h4 className="font-medium text-foreground line-clamp-1 mb-1">{article.title}</h4>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>{article.sourceName}</span>
                        <span>·</span>
                        <span>{timeAgo(article.publishedAt)}</span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {formatNumber(article.viewCount)}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Source Status */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>RSS Source Status</CardTitle>
            <Button variant="ghost" size="sm">
              <RefreshCw className="h-4 w-4 mr-1" />
              Refresh All
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats.sourceStatus.map(source => {
                const lang = INDIAN_LANGUAGES.find(l => l.code === source.language)
                return (
                  <div key={source.name} className="flex items-center justify-between p-3 hover:bg-accent/50 rounded-lg transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={cn('w-2 h-2 rounded-full', source.isActive ? 'bg-green-500' : 'bg-red-500')} />
                      <div>
                        <p className="font-medium text-sm">{source.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {lang?.nativeName || source.language} • {formatNumber(source.articleCount)} articles
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {source.lastError && (
                        <Badge variant="destructive" className="text-xs">Error</Badge>
                      )}
                      <span className="text-xs text-muted-foreground">
                        {source.lastFetched ? timeAgo(source.lastFetched) : 'Never'}
                      </span>
                      {source.errorCount > 0 && (
                        <Badge variant="warning" className="text-xs">{source.errorCount} errors</Badge>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function StatCard({ title, value, icon: Icon, trend, trendUp = true, variant }: {
  title: string
  value: string | number
  icon: React.ComponentType<{ className?: string }>
  trend?: string
  trendUp?: boolean
  variant?: 'default' | 'destructive'
}) {
  return (
    <Card className={cn(variant === 'destructive' && 'border-destructive/50')}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold text-foreground mt-1">{value}</p>
            {trend && (
              <p className={cn('text-sm mt-1 flex items-center gap-1', trendUp ? 'text-green-600' : 'text-red-600')}>
                <TrendingUp className={cn('h-3 w-3', !trendUp && 'rotate-180')} />
                {trend}
              </p>
            )}
          </div>
          <div className={cn('p-3 rounded-xl', variant === 'destructive' ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary')}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}