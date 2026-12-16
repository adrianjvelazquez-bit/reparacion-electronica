import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: 'Googlebot', allow: '/' },
      { userAgent: 'Googlebot-Image', allow: '/' },
      { userAgent: '*', allow: '/' },
    ],
    sitemap: 'https://www.reparacionelectronica.tech/sitemap.xml',
    host: 'https://www.reparacionelectronica.tech',
  }
}
