/**
 * RSS Feed Scheduler
 * Runs periodically to fetch news from all RSS sources
 */

const { PrismaClient } = require('@prisma/client')
const Parser = require('rss-parser')
const axios = require('axios')
const cheerio = require('cheerio')

const prisma = new PrismaClient()

const parser = new Parser({
  customFields: {
    item: ['media:content', 'media:thumbnail', 'enclosure', 'content:encoded', 'dc:creator', 'category'],
  },
})

// RSS Sources configuration (same as in rss-sources.ts)
const RSS_SOURCES = [
  // ... (import from the shared config in production)
]

async function fetchAndProcessSource(source) {
  console.log(`[${new Date().toISOString()}] Fetching: ${source.name}`)

  try {
    const feed = await parser.parseURL(source.url)
    let newCount = 0
    let updatedCount = 0

    for (const item of feed.items.slice(0, 50)) {
      if (!item.link || !item.title) continue

      const guid = item.guid || item.link
      const publishedAt = item.isoDate ? new Date(item.isoDate) : new Date(item.pubDate || Date.now())
      const imageUrl = extractImage(item)
      const content = extractContent(item)
      const excerpt = cleanText(content).slice(0, 300) + (content.length > 300 ? '...' : '')
      const slug = generateSlug(item.title, guid)

      // Determine category
      let category = source.category || 'TOP_STORIES'
      if (item.categories && item.categories.length > 0) {
        const catMap = {
          'india': 'INDIA', 'national': 'INDIA', 'world': 'WORLD', 'international': 'WORLD',
          'politics': 'POLITICS', 'business': 'BUSINESS', 'economy': 'BUSINESS', 'finance': 'BUSINESS',
          'technology': 'TECHNOLOGY', 'tech': 'TECHNOLOGY', 'sports': 'SPORTS', 'cricket': 'SPORTS',
          'entertainment': 'ENTERTAINMENT', 'movies': 'ENTERTAINMENT', 'bollywood': 'ENTERTAINMENT',
          'health': 'HEALTH', 'science': 'SCIENCE', 'lifestyle': 'LIFESTYLE', 'education': 'EDUCATION',
          'environment': 'ENVIRONMENT', 'opinion': 'OPINION', 'editorial': 'OPINION',
        }
        for (const cat of item.categories) {
          if (catMap[cat.toLowerCase()]) {
            category = catMap[cat.toLowerCase()]
            break
          }
        }
      }

      try {
        const existing = await prisma.article.findUnique({ where: { guid } })

        if (existing) {
          if (publishedAt > existing.publishedAt || existing.content.length < content.length) {
            await prisma.article.update({
              where: { guid },
              data: { title: item.title, content, excerpt, imageUrl, imageAlt: item.title, category, publishedAt, updatedAt: new Date() }
            })
            updatedCount++
          }
        } else {
          await prisma.article.create({
            data: { guid, title: item.title, slug, excerpt, content, imageUrl, imageAlt: item.title, sourceName: source.name, sourceUrl: item.link, authorName: item.creator || item['dc:creator'], language: source.language, category, status: 'PUBLISHED', publishedAt, tags: item.categories || [] }
          })
          newCount++
        }
      } catch (dbError) {
        if (dbError.code === 'P2002') continue
        console.error(`DB error for ${item.link}:`, dbError.message)
      }
    }

    await prisma.rssSource.update({
      where: { url: source.url },
      data: { lastFetched: new Date(), lastError: null, errorCount: 0 }
    })

    console.log(`  ✓ ${source.name}: ${newCount} new, ${updatedCount} updated`)
    return { newCount, updatedCount }
  } catch (error) {
    console.error(`  ✗ ${source.name} failed:`, error.message)
    await prisma.rssSource.update({
      where: { url: source.url },
      data: { lastError: error.message, errorCount: { increment: 1 } }
    })
    return { newCount: 0, updatedCount: 0 }
  }
}

function extractImage(item) {
  if (item['media:content']?.[0]?.$?.url) return item['media:content'][0].$.url
  if (item['media:thumbnail']?.[0]?.$?.url) return item['media:thumbnail'][0].$.url
  if (item.enclosure?.[0]?.$?.url && item.enclosure[0].$.type.startsWith('image/')) return item.enclosure[0].$.url
  if (item['content:encoded']) {
    const $ = cheerio.load(item['content:encoded'])
    const img = $('img').first()
    if (img.attr('src')) return img.attr('src')
  }
  if (item.content) {
    const $ = cheerio.load(item.content)
    const img = $('img').first()
    if (img.attr('src')) return img.attr('src')
  }
  return null
}

function extractContent(item) {
  return item['content:encoded'] || item.content || item.contentSnippet || ''
}

function cleanText(text) {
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

function generateSlug(title, guid) {
  const base = title.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '')
  const suffix = guid.slice(-8)
  return `${base}-${suffix}`.slice(0, 200)
}

async function runScheduler() {
  console.log('\n=== RSS Scheduler Started ===')
  const startTime = Date.now()

  // In production, load from database
  const sources = await prisma.rssSource.findMany({ where: { isActive: true } })

  let totalNew = 0
  let totalUpdated = 0

  // Process in batches of 5
  for (let i = 0; i < sources.length; i += 5) {
    const batch = sources.slice(i, i + 5)
    await Promise.all(batch.map(fetchAndProcessSource))

    if (i + 5 < sources.length) {
      await new Promise(resolve => setTimeout(resolve, 2000))
    }
  }

  console.log(`\nCompleted in ${((Date.now() - startTime) / 1000).toFixed(1)}s`)
  console.log(`Total: ${totalNew} new, ${totalUpdated} updated articles`)

  await prisma.$disconnect()
}

// Run if called directly
if (require.main === module) {
  runScheduler().catch(console.error)
}

module.exports = { runScheduler }