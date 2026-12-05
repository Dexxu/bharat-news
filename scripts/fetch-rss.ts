import Parser from 'rss-parser'
import axios from 'axios'
import * as cheerio from 'cheerio'
import { prisma } from '../src/lib/db'
import { RSS_SOURCES, RssSourceConfig } from '../src/lib/rss-sources'
import { Language, Category, ArticleStatus } from '@prisma/client'
import { format, parseISO } from 'date-fns'
import { slugify } from '../src/lib/utils'

const parser = new Parser({
  customFields: {
    item: ['media:content', 'media:thumbnail', 'enclosure', 'content:encoded', 'dc:creator', 'category'],
  },
})

interface ParsedItem {
  title: string
  link: string
  pubDate: string
  content?: string
  contentSnippet?: string
  isoDate?: string
  categories?: string[]
  creator?: string
  'media:content'?: { $: { url: string } }[]
  'media:thumbnail'?: { $: { url: string } }[]
  enclosure?: { $: { url: string; type: string } }[]
  'content:encoded'?: string
}

function extractImage(item: ParsedItem): string | null {
  if (item['media:content']?.[0]?.$?.url) return item['media:content'][0].$.url
  if (item['media:thumbnail']?.[0]?.$?.url) return item['media:thumbnail'][0].$.url
  if (item.enclosure?.[0]?.$?.url && item.enclosure[0].$.type.startsWith('image/')) return item.enclosure[0].$.url

  if (item['content:encoded']) {
    const $ = cheerio.load(item['content:encoded'])
    const img = $('img').first()
    if (img.attr('src')) return img.attr('src')!
  }

  if (item.content) {
    const $ = cheerio.load(item.content)
    const img = $('img').first()
    if (img.attr('src')) return img.attr('src')!
  }

  return null
}

function extractContent(item: ParsedItem): string {
  if (item['content:encoded']) return item['content:encoded']
  if (item.content) return item.content
  return item.contentSnippet || ''
}

function cleanText(text: string): string {
  return text
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

function generateSlug(title: string, guid: string): string {
  const base = slugify(title)
  const suffix = guid.slice(-8)
  return `${base}-${suffix}`.slice(0, 200)
}

async function fetchFullContent(url: string): Promise<string | null> {
  try {
    const response = await axios.get(url, {
      timeout: 10000,
      headers: {
        'User-Agent': process.env.RSS_USER_AGENT || 'BharatNews/1.0',
      },
    })

    const $ = cheerio.load(response.data)

    // Try common article selectors
    const selectors = [
      'article',
      '[role="article"]',
      '.article-content',
      '.article-body',
      '.post-content',
      '.entry-content',
      '.content-body',
      '#article-content',
      '#content-body',
      '.news-content',
      '.story-content',
    ]

    for (const selector of selectors) {
      const element = $(selector).first()
      if (element.length && element.text().trim().length > 200) {
        // Remove unwanted elements
        element.find('script, style, iframe, .ad, .advertisement, .related, .social-share, .comments').remove()
        return element.html() || null
      }
    }

    // Fallback: get main content area
    const main = $('main').first()
    if (main.length && main.text().trim().length > 200) {
      main.find('script, style, iframe, .ad, .advertisement, .related, .social-share, .comments').remove()
      return main.html() || null
    }

    return null
  } catch (error) {
    console.error(`Failed to fetch full content from ${url}:`, error)
    return null
  }
}

async function processSource(source: RssSourceConfig) {
  console.log(`Fetching: ${source.name} (${source.language})`)

  try {
    const feed = await parser.parseURL(source.url)

    let newArticles = 0
    let updatedArticles = 0
    let errors = 0

    for (const item of feed.items.slice(0, 50)) {
      if (!item.link || !item.title) continue

      const guid = item.guid || item.link
      const publishedAt = item.isoDate ? parseISO(item.isoDate) : new Date(item.pubDate || Date.now())
      const imageUrl = extractImage(item as ParsedItem)
      const rawContent = extractContent(item as ParsedItem)
      const cleanContent = cleanText(rawContent)
      const excerpt = cleanContent.slice(0, 300) + (cleanContent.length > 300 ? '...' : '')
      const slug = generateSlug(item.title, guid)

      // Try to fetch full content for better quality
      let fullContent = cleanContent
      if (item.link && cleanContent.length < 500) {
        const fetched = await fetchFullContent(item.link)
        if (fetched && fetched.length > cleanContent.length) {
          fullContent = fetched
        }
      }

      // Determine category from RSS categories or source config
      let category = source.category || 'TOP_STORIES'
      if (item.categories && item.categories.length > 0) {
        const catMap: Record<string, Category> = {
          'india': 'INDIA',
          'national': 'INDIA',
          'world': 'WORLD',
          'international': 'WORLD',
          'politics': 'POLITICS',
          'business': 'BUSINESS',
          'economy': 'BUSINESS',
          'finance': 'BUSINESS',
          'technology': 'TECHNOLOGY',
          'tech': 'TECHNOLOGY',
          'sports': 'SPORTS',
          'cricket': 'SPORTS',
          'football': 'SPORTS',
          'entertainment': 'ENTERTAINMENT',
          'movies': 'ENTERTAINMENT',
          'bollywood': 'ENTERTAINMENT',
          'health': 'HEALTH',
          'science': 'SCIENCE',
          'lifestyle': 'LIFESTYLE',
          'education': 'EDUCATION',
          'environment': 'ENVIRONMENT',
          'opinion': 'OPINION',
          'editorial': 'OPINION',
        }

        for (const cat of item.categories) {
          const lower = cat.toLowerCase()
          if (catMap[lower]) {
            category = catMap[lower]
            break
          }
        }
      }

      try {
        const existing = await prisma.article.findUnique({ where: { guid } })

        if (existing) {
          // Update if newer or if content was incomplete
          if (publishedAt > existing.publishedAt || existing.content.length < fullContent.length) {
            await prisma.article.update({
              where: { guid },
              data: {
                title: item.title,
                content: fullContent,
                excerpt,
                imageUrl,
                imageAlt: item.title,
                category,
                publishedAt,
                updatedAt: new Date(),
              },
            })
            updatedArticles++
          }
        } else {
          await prisma.article.create({
            data: {
              guid,
              title: item.title,
              slug,
              excerpt,
              content: fullContent,
              imageUrl,
              imageAlt: item.title,
              sourceName: source.name,
              sourceUrl: item.link,
              authorName: item.creator || item['dc:creator'],
              language: source.language,
              category,
              status: 'PUBLISHED',
              publishedAt,
              tags: item.categories || [],
            },
          })
          newArticles++
        }
      } catch (dbError) {
        if ((dbError as any).code === 'P2002') {
          // Unique constraint violation - article already exists
          continue
        }
        console.error(`DB error for ${item.link}:`, dbError)
        errors++
      }
    }

    // Update source last fetched
    await prisma.rssSource.update({
      where: { url: source.url },
      data: {
        lastFetched: new Date(),
        lastError: null,
        errorCount: 0,
      },
    })

    console.log(`  ✓ ${source.name}: ${newArticles} new, ${updatedArticles} updated, ${errors} errors`)
    return { newArticles, updatedArticles, errors }
  } catch (error) {
    console.error(`  ✗ ${source.name} failed:`, error)

    await prisma.rssSource.update({
      where: { url: source.url },
      data: {
        lastError: (error as Error).message,
        errorCount: { increment: 1 },
      },
    })

    return { newArticles: 0, updatedArticles: 0, errors: 1 }
  }
}

async function fetchAllSources(priority?: number) {
  console.log('Starting RSS fetch...')
  const startTime = Date.now()

  const sources = priority ? RSS_SOURCES.filter(s => s.priority <= priority) : RSS_SOURCES

  let totalNew = 0
  let totalUpdated = 0
  let totalErrors = 0

  // Process sources in batches to avoid overwhelming servers
  const batchSize = 5
  for (let i = 0; i < sources.length; i += batchSize) {
    const batch = sources.slice(i, i + batchSize)
    await Promise.all(batch.map(processSource))

    // Small delay between batches
    if (i + batchSize < sources.length) {
      await new Promise(resolve => setTimeout(resolve, 2000))
    }
  }

  console.log(`\nCompleted in ${((Date.now() - startTime) / 1000).toFixed(1)}s`)
  console.log(`Total: ${totalNew} new, ${totalUpdated} updated, ${totalErrors} errors`)
}

async function initSources() {
  console.log('Initializing RSS sources in database...')

  for (const source of RSS_SOURCES) {
    await prisma.rssSource.upsert({
      where: { url: source.url },
      update: {
        name: source.name,
        language: source.language,
        category: source.category,
        fetchInterval: source.fetchInterval,
        priority: source.priority,
        isActive: true,
      },
      create: {
        name: source.name,
        url: source.url,
        language: source.language,
        category: source.category,
        fetchInterval: source.fetchInterval,
        priority: source.priority,
        isActive: true,
      },
    })
  }

  console.log('RSS sources initialized')
}

async function cleanupOldArticles(daysToKeep = 90) {
  const cutoffDate = new Date()
  cutoffDate.setDate(cutoffDate.getDate() - daysToKeep)

  const result = await prisma.article.deleteMany({
    where: {
      publishedAt: { lt: cutoffDate },
      status: 'ARCHIVED',
    },
  })

  console.log(`Cleaned up ${result.count} old archived articles`)
}

async function main() {
  const args = process.argv.slice(2)

  if (args.includes('--init')) {
    await initSources()
  } else if (args.includes('--cleanup')) {
    await cleanupOldArticles()
  } else {
    const priority = args.includes('--priority') ? parseInt(args[args.indexOf('--priority') + 1]) : undefined
    await fetchAllSources(priority)
  }

  await prisma.$disconnect()
}

main().catch(console.error)