import Link from 'next/link'
import { Globe, Mail, Twitter, Facebook, Instagram, Youtube, Linkedin, Rss, ArrowUpRight } from 'lucide-react'
import { INDIAN_LANGUAGES, LANGUAGE_GROUPS } from '@/lib/languages'
import { cn } from '@/lib/utils'

const CATEGORIES = [
  { key: 'TOP_STORIES', label: 'Top Stories' },
  { key: 'INDIA', label: 'India' },
  { key: 'WORLD', label: 'World' },
  { key: 'POLITICS', label: 'Politics' },
  { key: 'BUSINESS', label: 'Business' },
  { key: 'TECHNOLOGY', label: 'Technology' },
  { key: 'SPORTS', label: 'Sports' },
  { key: 'ENTERTAINMENT', label: 'Entertainment' },
  { key: 'HEALTH', label: 'Health' },
  { key: 'SCIENCE', label: 'Science' },
  { key: 'LIFESTYLE', label: 'Lifestyle' },
  { key: 'EDUCATION', label: 'Education' },
  { key: 'ENVIRONMENT', label: 'Environment' },
  { key: 'OPINION', label: 'Opinion' },
]

const FOOTER_LINKS = {
  about: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Mission', href: '/mission' },
    { label: 'Editorial Standards', href: '/editorial-standards' },
    { label: 'Corrections Policy', href: '/corrections' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press Kit', href: '/press' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
    { label: 'Data Protection', href: '/data-protection' },
    { label: 'Accessibility', href: '/accessibility' },
  ],
  support: [
    { label: 'Help Center', href: '/help' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Feedback', href: '/feedback' },
    { label: 'Advertise', href: '/advertise' },
    { label: 'Syndication', href: '/syndication' },
    { label: 'API Docs', href: '/api-docs' },
  ],
  products: [
    { label: 'Mobile App', href: '/app' },
    { label: 'Newsletters', href: '/newsletters' },
    { label: 'Podcasts', href: '/podcasts' },
    { label: 'Video', href: '/video' },
    { label: 'RSS Feeds', href: '/rss' },
    { label: 'Widget', href: '/widget' },
  ],
}

const SOCIAL_LINKS = [
  { name: 'Twitter', href: 'https://twitter.com/bharatnews', icon: Twitter },
  { name: 'Facebook', href: 'https://facebook.com/bharatnews', icon: Facebook },
  { name: 'Instagram', href: 'https://instagram.com/bharatnews', icon: Instagram },
  { name: 'YouTube', href: 'https://youtube.com/bharatnews', icon: Youtube },
  { name: 'LinkedIn', href: 'https://linkedin.com/company/bharatnews', icon: Linkedin },
  { name: 'RSS', href: '/rss', icon: Rss },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-muted/30 border-t border-border">
      {/* Language Links Section */}
      <div className="container mx-auto px-4 py-6 border-b border-border">
        <div className="flex flex-wrap items-center gap-4">
          <span className="font-medium text-sm text-muted-foreground">Read in your language:</span>
          <div className="flex flex-wrap gap-2">
            {INDIAN_LANGUAGES.map(lang => (
              <Link
                key={lang.code}
                href={`/${lang.code.toLowerCase()}`}
                className="px-3 py-1 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-full transition-colors"
                hreflang={lang.code.toLowerCase()}
              >
                {lang.nativeName}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-primary-foreground font-bold text-xl">
                Bh
              </div>
              <span className="font-heading font-bold text-xl text-foreground">Bharat News</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs mb-6">
              India's most comprehensive multilingual news platform.
              Bringing you breaking news, analysis, and stories in all 22 official Indian languages.
            </p>
            <div className="flex items-center gap-4">
              {SOCIAL_LINKS.map(social => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Categories</h3>
            <ul className="space-y-2">
              {CATEGORIES.map(cat => (
                <li key={cat.key}>
                  <Link
                    href={`/category/${cat.key.toLowerCase().replace('_', '-')}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Languages by Region */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Languages</h3>
            <div className="space-y-3">
              {Object.entries(LANGUAGE_GROUPS).map(([region, codes]) => (
                <div key={region}>
                  <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                    {region.charAt(0).toUpperCase() + region.slice(1)} India
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {codes.map(code => {
                      const lang = INDIAN_LANGUAGES.find(l => l.code === code)
                      return lang ? (
                        <Link
                          key={lang.code}
                          href={`/${lang.code.toLowerCase()}`}
                          className="px-2 py-1 text-xs text-muted-foreground hover:text-foreground hover:bg-accent rounded transition-colors"
                          hreflang={lang.code.toLowerCase()}
                        >
                          {lang.nativeName}
                        </Link>
                      ) : null
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">About</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.about.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Legal</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.legal.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Support</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.support.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Products</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.products.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span>© {currentYear} Bharat News. All rights reserved.</span>
              <span className="mx-2">•</span>
              <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
              <span className="mx-2">•</span>
              <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
              <span className="mx-2">•</span>
              <Link href="/cookies" className="hover:text-foreground transition-colors">Cookies</Link>
            </div>

            <div className="flex items-center gap-4">
              {/* Newsletter Signup */}
              <form className="flex items-center gap-2" action="/newsletters/subscribe" method="POST">
                <label htmlFor="footer-email" className="sr-only">Email for newsletter</label>
                <input
                  id="footer-email"
                  type="email"
                  name="email"
                  placeholder="Your email"
                  className="px-3 py-2 text-sm bg-background border border-border rounded-lg w-48 placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button type="submit" className="px-3 py-2 text-sm bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                  Subscribe
                </button>
              </form>

              {/* Back to Top */}
              <a href="#top" className="p-2 rounded-lg hover:bg-accent transition-colors" aria-label="Back to top">
                <ArrowUpRight className="h-5 w-5 text-muted-foreground" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}