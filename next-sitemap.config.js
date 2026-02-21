/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://pixconvert.net',
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    additionalSitemaps: [
      'https://pixconvert.net/sitemap.xml',
    ],
  },
  exclude: ['/admin/*', '/api/*'],
  generateIndexSitemap: false,
  transform: async (config, path) => {
    // Custom transform for different page types
    if (path === '/') {
      return {
        loc: path,
        changefreq: 'daily',
        priority: 1.0,
        lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      }
    }

    if (path.includes('/jpg-to-png') || path.includes('/png-to-webp') || path.includes('/jpg-to-webp')) {
      return {
        loc: path,
        changefreq: 'weekly',
        priority: 0.9,
        lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      }
    }

    if (path.includes('/blog')) {
      return {
        loc: path,
        changefreq: 'weekly',
        priority: 0.8,
        lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      }
    }

    if (path.includes('/legal')) {
      return {
        loc: path,
        changefreq: 'monthly',
        priority: 0.5,
        lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
      }
    }

    return {
      loc: path,
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
    }
  },
}
