import { MetadataRoute } from 'next'
import { INDIAN_LANGUAGES } from '@/lib/languages'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://bharatnews.in'

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/auth/', '/auth/', '/dashboard/', '/settings/', '/bookmarks/'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/admin/', '/api/auth/', '/auth/', '/dashboard/', '/settings/', '/bookmarks/'],
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
        disallow: ['/admin/', '/api/auth/', '/auth/', '/dashboard/', '/settings/', '/bookmarks/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  }
}