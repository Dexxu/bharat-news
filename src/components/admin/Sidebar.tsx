'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Newspaper,
  Rss,
  Users,
  Settings,
  BarChart2,
  Bell,
  Shield,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { useSession, signOut } from 'next-auth/react'

const NAV_ITEMS = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/articles', label: 'Articles', icon: Newspaper },
  { href: '/admin/sources', label: 'RSS Sources', icon: Rss },
  { href: '/admin/categories', label: 'Categories', icon: BarChart2 },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/notifications', label: 'Notifications', icon: Bell },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
  { href: '/admin/security', label: 'Security', icon: Shield },
]

export function Sidebar() {
  const pathname = usePathname()
  const { data: session } = useSession()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        'fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] bg-card border-r border-border transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}
      aria-label="Admin sidebar"
    >
      <nav className="flex h-full flex-col p-4" aria-label="Admin navigation">
        {/* Brand */}
        {!collapsed && (
          <div className="mb-6 px-2 py-3">
            <Link href="/admin" className="flex items-center gap-2 font-heading font-bold text-xl text-foreground">
              <span className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                Bh
              </span>
              <span>Bharat News Admin</span>
            </Link>
            <p className="text-xs text-muted-foreground mt-1">Content Management System</p>
          </div>
        )}

        {/* Navigation */}
        <ul className="flex-1 space-y-1" role="list">
          {NAV_ITEMS.map(item => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
            const Icon = item.icon

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                    isActive
                      ? 'bg-primary/10 text-primary font-medium'
                      : 'text-muted-foreground hover:bg-accent hover:text-foreground',
                    collapsed && 'justify-center'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon className={cn('h-5 w-5 flex-shrink-0', isActive && 'text-primary')} aria-hidden="true" />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Collapse Toggle */}
        <div className="border-t border-border pt-4">
          <Button
            variant="ghost"
            className="w-full justify-center"
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!collapsed}
          >
            {collapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
          </Button>
        </div>

        {/* User Info */}
        {!collapsed && session?.user && (
          <div className="border-t border-border pt-4 mt-auto">
            <div className="flex items-center gap-3 px-2">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
                {(session.user as any).name?.charAt(0).toUpperCase() || (session.user as any).email?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{(session.user as any).name || 'Admin'}</p>
                <p className="text-xs text-muted-foreground truncate">{(session.user as any).email}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="w-full mt-3 justify-start gap-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
              onClick={() => signOut({ callbackUrl: '/en' })}
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </div>
        )}

        {collapsed && session?.user && (
          <div className="border-t border-border pt-2 mt-auto">
            <Button
              variant="ghost"
              size="icon"
              className="mx-auto text-muted-foreground hover:text-destructive hover:bg-destructive/10"
              onClick={() => signOut({ callbackUrl: '/en' })}
              aria-label="Sign out"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        )}
      </nav>
    </aside>
  )
}