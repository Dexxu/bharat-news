# Bharat News - India's Multilingual News Platform

A comprehensive, production-ready news platform delivering real-time news in all 22 official Indian languages. Built with Next.js 14, TypeScript, Prisma, and PostgreSQL/SQLite.

## 🌟 Features

### Core Features
- **22 Indian Languages**: Support for all official languages (Hindi, Bengali, Telugu, Marathi, Tamil, Gujarati, Urdu, Kannada, Odia, Malayalam, Punjabi, Assamese, Maithili, Santali, Kashmiri, Nepali, Sindhi, Dogri, Manipuri, Bodo, Konkani, Sanskrit) + English
- **RSS Aggregation**: 150+ RSS feeds from major Indian news sources (BBC, NDTV, Times of India, The Hindu, Indian Express, and regional publications)
- **Real-time Updates**: Automated fetching every 15-60 minutes with priority-based scheduling
- **Category-based Organization**: 14 categories (Top Stories, India, World, Politics, Business, Technology, Sports, Entertainment, Health, Science, Lifestyle, Education, Environment, Opinion)
- **Breaking News**: Live breaking news ticker and featured articles
- **Full-text Search**: Search across all languages with filters (category, language, date, relevance)

### User Features
- **Authentication**: Email/password, Google, GitHub OAuth via NextAuth.js
- **Personalization**: Language preference, category subscriptions, newsletter frequency
- **Bookmarks**: Save articles for later reading
- **Push Notifications**: Web Push API with VAPID for breaking news alerts
- **Dark/Light Mode**: System-aware theme with manual toggle
- **Responsive Design**: Mobile-first, works on all devices
- **PWA Support**: Installable, offline-capable with service worker

### Admin Features
- **Dashboard**: Real-time stats (articles, sources, users, views)
- **Content Management**: Article moderation, featured/breaking flags
- **Source Management**: Monitor 150+ RSS sources, error tracking, manual refresh
- **User Management**: Roles (Admin, Editor, Author, User), activity monitoring
- **Analytics**: Language/category distribution, source performance, engagement metrics

### Technical Features
- **SEO Optimized**: Server-side rendering, sitemap.xml, robots.txt, RSS feeds, Open Graph, Twitter Cards, hreflang
- **Performance**: Image optimization, code splitting, caching strategies, edge-ready
- **Accessibility**: WCAG 2.1 AA compliant, semantic HTML, RTL support for Urdu/Kashmiri/Sindhi
- **Internationalization**: Native language names, proper font loading per script
- **Security**: CSP headers, rate limiting, secure auth, SQL injection prevention

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router, Server Components)
- **Language**: TypeScript
- **Database**: Prisma ORM with SQLite (dev) / PostgreSQL (prod)
- **Authentication**: NextAuth.js v4
- **Styling**: Tailwind CSS
- **UI Components**: Custom accessible components (Radix-inspired)
- **RSS Parsing**: rss-parser with Cheerio for content extraction
- **Scheduling**: Node.js cron (node-cron) for automated fetching
- **Push Notifications**: web-push with VAPID keys
- **Email**: Nodemailer (SMTP)
- **Deployment**: Docker, Vercel, or any Node.js host

## 📦 Project Structure

```
bharat-news/
├── prisma/
│   └── schema.prisma          # Database schema
├── public/
│   ├── sw.js                  # Service worker
│   └── manifest.json          # PWA manifest
├── scripts/
│   ├── fetch-rss.ts           # RSS fetching script
│   └── scheduler.js           # Cron scheduler
├── src/
│   ├── app/
│   │   ├── [lang]/            # Language-specific routes
│   │   │   ├── page.tsx       # Homepage
│   │   │   ├── layout.tsx     # Language layout
│   │   │   ├── article/[slug]/ # Article pages
│   │   │   ├── category/[cat]/ # Category pages
│   │   │   └── search/        # Search page
│   │   ├── api/               # API routes
│   │   │   ├── auth/          # NextAuth endpoints
│   │   │   ├── bookmarks/     # Bookmark CRUD
│   │   │   ├── push/          # Push subscriptions
│   │   │   ├── notifications/ # Notification management
│   │   │   ├── search/        # Search API
│   │   │   ├── rss/           # RSS feed generation
│   │   │   └── sitemap/       # Sitemap generation
│   │   ├── admin/             # Admin dashboard
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Root redirect
│   ├── components/
│   │   ├── ui/                # Base UI components
│   │   ├── layout/            # Header, Footer
│   │   ├── news/              # Article cards, content
│   │   └── admin/             # Admin components
│   ├── contexts/
│   │   ├── language-context.tsx
│   │   └── notification-context.tsx
│   ├── lib/
│   │   ├── auth.ts            # NextAuth config
│   │   ├── db.ts              # Prisma client
│   │   ├── languages.ts       # Language definitions
│   │   ├── rss-sources.ts     # RSS source configs
│   │   └── utils.ts           # Utility functions
│   └── middleware.ts          # Next.js middleware
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.ts
├── .env.example
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- pnpm (recommended) or npm/yarn
- PostgreSQL (production) or SQLite (development)

### Installation

1. **Clone and install dependencies**
```bash
git clone <repository-url>
cd bharat-news
pnpm install
```

2. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. **Initialize database**
```bash
pnpm db:push
# Or for production with migrations:
pnpm prisma migrate deploy
```

4. **Initialize RSS sources**
```bash
pnpm rss:fetch --init
```

5. **Start development server**
```bash
pnpm dev
```

Visit `http://localhost:3000` - you'll be redirected to `/en` (English) or your browser's preferred language.

### RSS Feed Fetching

**Manual fetch (all sources):**
```bash
pnpm rss:fetch
```

**Fetch priority sources only:**
```bash
pnpm rss:fetch --priority 1
```

**Scheduled fetching (production):**
```bash
pnpm rss:schedule
```

This runs a cron job that fetches from all active sources based on their configured intervals.

## 🌐 Language Support

The platform supports all 22 official Indian languages with native scripts:

| Code | Language | Native Name | Script | RTL |
|------|----------|-------------|--------|-----|
| HI | Hindi | हिन्दी | Devanagari | No |
| BN | Bengali | বাংলা | Bengali | No |
| TE | Telugu | తెలుగు | Telugu | No |
| MR | Marathi | मराठी | Devanagari | No |
| TA | Tamil | தமிழ் | Tamil | No |
| GU | Gujarati | ગુજરાતી | Gujarati | No |
| UR | Urdu | اردو | Nastaliq | Yes |
| KN | Kannada | ಕನ್ನಡ | Kannada | No |
| OR | Odia | ଓଡ଼ିଆ | Odia | No |
| ML | Malayalam | മലയാളം | Malayalam | No |
| PA | Punjabi | ਪੰਜਾਬੀ | Gurmukhi | No |
| AS | Assamese | অসমীয়া | Assamese | No |
| MAI | Maithili | मैथिली | Devanagari | No |
| SAT | Santali | ᱥᱟᱱᱛᱟᱲᱤ | Ol Chiki | No |
| KS | Kashmiri | کٲشُر | Perso-Arabic | Yes |
| NE | Nepali | नेपाली | Devanagari | No |
| SD | Sindhi | سنڌي | Perso-Arabic | Yes |
| DOI | Dogri | डोगरी | Devanagari | No |
| MAN | Manipuri | মেইতেই লোন | Meitei Mayek | No |
| BOD | Bodo | बड़ो | Devanagari | No |
| KOK | Konkani | कोंकणी | Devanagari | No |
| SA | Sanskrit | संस्कृतम् | Devanagari | No |
| EN | English | English | Latin | No |

## 🔧 Configuration

### Environment Variables

```env
# Database
DATABASE_URL="postgresql://user:pass@localhost:5432/bharat_news"

# NextAuth
NEXTAUTH_URL="https://bharatnews.in"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"

# OAuth Providers
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
GITHUB_CLIENT_ID=""
GITHUB_CLIENT_SECRET ""

# Email (Newsletters)
EMAIL_FROM="Bharat News <noreply@bharatnews.in>"
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT="587"
EMAIL_USER=""
EMAIL_PASS=""

# Push Notifications
NEXT_PUBLIC_VAPID_PUBLIC_KEY=""
VAPID_PRIVATE_KEY=""

# Analytics
NEXT_PUBLIC_GA_ID="G-XXXXXXXXXX"
```

### RSS Sources

RSS sources are configured in `src/lib/rss-sources.ts`. Each source has:
- `name`: Display name
- `url`: RSS feed URL
- `language`: Language code
- `category`: Optional category filter
- `priority`: 1 (high) to 3 (low)
- `fetchInterval`: Minutes between fetches

To add a new source, add it to the `RSS_SOURCES` array and run `pnpm rss:fetch --init`.

## 📱 PWA Features

- **Installable**: Add to home screen on mobile/desktop
- **Offline Support**: Service worker caches articles for offline reading
- **Push Notifications**: Breaking news alerts via Web Push API
- **Background Sync**: Sync bookmarks when back online
- **Periodic Updates**: Background fetch for latest news

## 🚢 Deployment

### Docker

```dockerfile
# Build
docker build -t bharat-news .

# Run
docker run -d \
  -p 3000:3000 \
  -e DATABASE_URL=postgresql://... \
  -e NEXTAUTH_SECRET=... \
  -e NEXTAUTH_URL=https://yourdomain.com \
  bharat-news
```

### Vercel (Recommended)

1. Push to GitHub
2. Import in Vercel
3. Add environment variables
4. Deploy

### Traditional VPS

```bash
# Build
pnpm build

# Start with PM2
pm2 start ecosystem.config.js
```

## 🔒 Security

- **Authentication**: Secure JWT-based sessions with httpOnly cookies
- **Authorization**: Role-based access control (Admin, Editor, Author, User)
- **Rate Limiting**: API rate limiting on auth and search endpoints
- **CSP Headers**: Content Security Policy via middleware
- **SQL Injection**: Prisma parameterized queries
- **XSS Protection**: React's built-in escaping, sanitized RSS content
- **HTTPS Only**: Secure cookies, HSTS headers in production

## ♿ Accessibility

- Semantic HTML5 structure
- ARIA labels and roles
- Keyboard navigation support
- Focus management
- Color contrast ratios (WCAG AA)
- RTL language support
- Screen reader optimized
- Reduced motion support

## 🧪 Testing

```bash
# Type checking
pnpm tsc --noEmit

# Linting
pnpm lint

# Unit tests (when added)
pnpm test

# E2E tests (when added)
pnpm test:e2e
```

## 📊 Monitoring

- **Health Check**: `/api/health`
- **Metrics**: Article counts, fetch status, error rates in admin dashboard
- **Logs**: Structured logging for RSS fetching, errors
- **Sentry**: Error tracking (add DSN to env)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🙏 Acknowledgments

- News sources: BBC, NDTV, Times of India, The Hindu, Indian Express, and all regional publications
- Fonts: Google Fonts (Inter, Poppins, Noto Sans family)
- Icons: Lucide React
- Inspiration: Modern news platforms and Indian digital journalism

---

**Built with ❤️ for India's linguistic diversity**

*Bharat News - Empowering every Indian to read news in their mother tongue*