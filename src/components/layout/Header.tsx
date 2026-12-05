'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Bell, Moon, Sun, Globe, Search, Bookmark, User, LogOut, Settings, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { DropdownMenu, DropdownTrigger, DropdownContent, DropdownItem, DropdownSeparator, DropdownLabel } from '@/components/ui/Dropdown'
import { Avatar, AvatarGroup } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { useLanguage } from '@/contexts/language-context'
import { useNotifications } from '@/contexts/notification-context'
import { useSession, signOut } from 'next-auth/react'
import { INDIAN_LANGUAGES } from '@/lib/languages'
import { cn } from '@/lib/utils'

const MAJOR_LANGUAGES = ['HI', 'BN', 'TE', 'MR', 'TA', 'GU', 'UR', 'KN', 'OR', 'ML', 'PA', 'AS', 'EN']

const CATEGORIES = [
  { key: 'TOP_STORIES', label: 'Top Stories', href: '/' },
  { key: 'INDIA', label: 'India', href: '/category/india' },
  { key: 'WORLD', label: 'World', href: '/category/world' },
  { key: 'POLITICS', label: 'Politics', href: '/category/politics' },
  { key: 'BUSINESS', label: 'Business', href: '/category/business' },
  { key: 'TECHNOLOGY', label: 'Technology', href: '/category/technology' },
  { key: 'SPORTS', label: 'Sports', href: '/category/sports' },
  { key: 'ENTERTAINMENT', label: 'Entertainment', href: '/category/entertainment' },
  { key: 'HEALTH', label: 'Health', href: '/category/health' },
  { key: 'SCIENCE', label: 'Science', href: '/category/science' },
  { key: 'LIFESTYLE', label: 'Lifestyle', href: '/category/lifestyle' },
  { key: 'EDUCATION', label: 'Education', href: '/category/education' },
  { key: 'ENVIRONMENT', label: 'Environment', href: '/category/environment' },
  { key: 'OPINION', label: 'Opinion', href: '/category/opinion' },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { currentLanguage, setLanguage, languages, t } = useLanguage()
  const { notifications, unreadCount, isSupported, isSubscribed, subscribe, unsubscribe, requestPermission, markAllAsRead } = useNotifications()
  const { data: session } = useSession()
  const headerRef = useRef<HTMLHeaderElement>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const currentLang = languages.find(l => l.code === currentLanguage)

  return (
    <header
      ref={headerRef}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'bg-background/95 backdrop-blur-sm shadow-sm border-b border-border' : 'bg-background/80 backdrop-blur-sm'
      )}
    >
      {/* Breaking News Ticker */}
      <BreakingNewsTicker />

      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo & Navigation */}
          <div className="flex items-center gap-6">
            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-accent transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            {/* Logo */}
            <Link href={`/${currentLanguage.toLowerCase()}`} className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground font-bold text-lg">
                Bh
              </div>
              <span className="font-heading font-bold text-xl text-foreground hidden sm:block">
                Bharat News
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {CATEGORIES.map(cat => (
                <Link
                  key={cat.key}
                  href={cat.href}
                  className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-accent"
                >
                  {cat.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Center: Search */}
          <div className="hidden md:flex items-center flex-1 max-w-xl mx-8">
            <SearchBar />
          </div>

          {/* Right: Language, Notifications, User */}
          <div className="flex items-center gap-2">
            {/* Language Selector */}
            <LanguageSelector currentLang={currentLang} onLanguageChange={setLanguage} />

            {/* Search Mobile */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-accent transition-colors"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Notifications */}
            {isSupported && (
              <DropdownMenu>
                <DropdownTrigger aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}>
                  <span className="relative">
                    <Bell className="h-5 w-5" />
                    {unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-white text-xs font-medium flex items-center justify-center">
                        {unreadCount > 9 ? '9+' : unreadCount}
                      </span>
                    )}
                  </span>
                </DropdownTrigger>
                <DropdownContent align="end" className="w-80">
                  <div className="px-3 py-2 border-b border-border flex items-center justify-between">
                    <DropdownLabel>Notifications</DropdownLabel>
                    {unreadCount > 0 && (
                      <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                        Mark all read
                      </Button>
                    )}
                  </div>
                  {notifications.length === 0 ? (
                    <div className="px-3 py-6 text-center text-sm text-muted-foreground">
                      No notifications yet
                    </div>
                  ) : (
                    notifications.slice(0, 10).map(n => (
                      <DropdownItem
                        key={n.id}
                        className={cn('p-3', !n.read && 'bg-primary/5')}
                        onClick={() => n.read || fetch(`/api/notifications/${n.id}/read`, { method: 'POST' })}
                      >
                        <div className="flex gap-2">
                          <div className="flex-1 min-w-0">
                            <p className={cn('text-sm font-medium', !n.read && 'font-semibold')}>{n.title}</p>
                            <p className="text-xs text-muted-foreground line-clamp-1">{n.body}</p>
                          </div>
                        </div>
                      </DropdownItem>
                    ))
                  )}
                  <DropdownSeparator />
                  <DropdownItem
                    className="justify-center text-primary"
                    onClick={() => window.location.href = '/notifications'}
                  >
                    View all notifications
                  </DropdownItem>
                </DropdownContent>
              </DropdownMenu>
            )}

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* User Menu */}
            {session?.user ? (
              <UserMenu />
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/auth/signin">Sign In</Link>
                </Button>
                <Button size="sm" asChild>
                  <Link href="/auth/signup">Get Started</Link>
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border animate-slide-down">
            <div className="flex flex-col gap-2">
              <SearchBar />
              <div className="pt-2 border-t border-border" />
              {CATEGORIES.map(cat => (
                <Link
                  key={cat.key}
                  href={cat.href}
                  className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-accent"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {cat.label}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Mobile Search */}
        {searchOpen && (
          <div className="lg:hidden py-4 border-t border-border animate-slide-down">
            <SearchBar />
          </div>
        )}
      </div>
    </header>
  )
}

function BreakingNewsTicker() {
  // In a real app, fetch from BreakingNews model
  const breakingNews = [
    { id: 1, text: 'Breaking: Major policy announcement expected today', lang: 'EN' },
    { id: 2, text: 'ब्रेकिंग: आज बड़ी नीति घोषणा की उम्मीद', lang: 'HI' },
    { id: 3, text: 'ব্রেকিং: আজ বড় নীতি ঘোষণার আশা', lang: 'BN' },
  ]

  return (
    <div className="bg-saffron-600 text-white overflow-hidden py-1.5">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4">
          <span className="flex-shrink-0 px-2 py-0.5 bg-white/20 rounded text-xs font-bold uppercase tracking-wider">
            Live
          </span>
          <div className="flex-1 overflow-hidden">
            <div className="ticker-content flex whitespace-nowrap">
              {breakingNews.map(item => (
                <span key={item.id} className="mx-4 text-sm font-medium">
                  {item.text}
                </span>
              ))}
              {breakingNews.map(item => (
                <span key={`repeat-${item.id}`} className="mx-4 text-sm font-medium">
                  {item.text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function SearchBar() {
  return (
    <form className="relative w-full" role="search">
      <label htmlFor="header-search" className="sr-only">Search news</label>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" aria-hidden="true" />
      <input
        id="header-search"
        type="search"
        placeholder="Search news, topics, sources..."
        className="w-full pl-10 pr-4 py-2 text-sm bg-muted/50 border border-border rounded-lg placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
        autoComplete="off"
      />
    </form>
  )
}

function LanguageSelector({ currentLang, onLanguageChange }: { currentLang: typeof INDIAN_LANGUAGES[0], onLanguageChange: (code: string) => void }) {
  return (
    <DropdownMenu>
      <DropdownTrigger className="flex items-center gap-2 px-2 py-1.5">
        <span className="hidden sm:inline">{currentLang?.nativeName || currentLang?.name}</span>
        <Globe className="h-4 w-4" />
      </DropdownTrigger>
      <DropdownContent align="end" className="w-56 max-h-96 overflow-y-auto">
        <DropdownLabel className="px-3 py-2">Select Language</DropdownLabel>
        {MAJOR_LANGUAGES.map(code => {
          const lang = languages.find(l => l.code === code)
          if (!lang) return null
          return (
            <DropdownItem
              key={lang.code}
              className={cn('flex items-center gap-3', currentLang.code === lang.code && 'bg-primary/5 text-primary')}
              onClick={() => onLanguageChange(lang.code)}
            >
              <span className="font-medium">{lang.nativeName}</span>
              <span className="text-xs text-muted-foreground">{lang.name}</span>
            </DropdownItem>
          )
        })}
        <DropdownSeparator />
        <DropdownItem className="justify-center text-sm text-muted-foreground">
          {languages.length} languages available
        </DropdownItem>
      </DropdownContent>
    </DropdownMenu>
  )
}

function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('theme') as 'light' | 'dark' | null
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const initial = saved || (prefersDark ? 'dark' : 'light')
    setTheme(initial)
    document.documentElement.classList.toggle('dark', initial === 'dark')
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.classList.toggle('dark', newTheme === 'dark')
  }

  if (!mounted) return <div className="w-10 h-10" />

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg hover:bg-accent transition-colors"
      aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
    </button>
  )
}

function UserMenu() {
  const { data: session } = useSession()

  return (
    <DropdownMenu>
      <DropdownTrigger className="flex items-center gap-2 px-2 py-1">
        <Avatar
          src={session?.user?.image || undefined}
          fallback={session?.user?.name || session?.user?.email || 'U'}
          size="sm"
        />
        <span className="hidden sm:block text-sm font-medium">{session?.user?.name || 'User'}</span>
        <ChevronDown className="h-4 w-4 opacity-60" />
      </DropdownTrigger>
      <DropdownContent align="end" className="w-48">
        <DropdownLabel className="px-3 py-2">Account</DropdownLabel>
        <DropdownItem asChild>
          <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>Dashboard</Link>
        </DropdownItem>
        <DropdownItem asChild>
          <Link href="/bookmarks" onClick={() => setMobileMenuOpen(false)}>Bookmarks</Link>
        </DropdownItem>
        <DropdownItem asChild>
          <Link href="/subscriptions" onClick={() => setMobileMenuOpen(false)}>Newsletters</Link>
        </DropdownItem>
        <DropdownSeparator />
        <DropdownItem asChild>
          <Link href="/settings" onClick={() => setMobileMenuOpen(false)}>Settings</Link>
        </DropdownItem>
        <DropdownSeparator />
        <DropdownItem onClick={() => signOut({ callbackUrl: '/' })} className="text-destructive">
          <LogOut className="h-4 w-4 mr-2" />
          Sign Out
        </DropdownItem>
      </DropdownContent>
    </DropdownMenu>
  )
}

// Need to import setMobileMenuOpen from parent - using a workaround
let setMobileMenuOpen: (open: boolean) => void = () => {}