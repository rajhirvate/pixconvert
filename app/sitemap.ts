import type { MetadataRoute } from 'next'
import { TOOLS } from '@/lib/config'
import { ORG_URL } from '@/lib/schema'
import { getBlogPosts } from '@/lib/blog'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString()
  const staticRoutes = [
    '/',
    '/about',
    '/contact',
    '/blog',
    '/image-converters',
    '/legal/privacy',
    '/legal/terms',
  ]

  const toolRoutes = TOOLS.map((tool) => tool.route)
  const blogRoutes = getBlogPosts().map((post) => `/blog/${post.slug}`)

  return [...staticRoutes, ...toolRoutes, ...blogRoutes].map((path) => ({
    url: `${ORG_URL}${path}`,
    lastModified: now,
    changeFrequency: path === '/' ? 'daily' : 'weekly',
    priority: path === '/' ? 1 : 0.7,
  }))
}
