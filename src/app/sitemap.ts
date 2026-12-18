import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

const baseUrl = 'https://tagtech.jp'

const routes = [
  { path: '', priority: 1.0 },
  { path: '/tagdeck', priority: 0.9 },
  { path: '/business', priority: 0.7 },
  { path: '/org', priority: 0.7 },
  { path: '/about', priority: 0.6 },
  { path: '/contact', priority: 0.6 },
  { path: '/privacy', priority: 0.3 },
]

/* 多言語対応（2026-12-18）: 日本語版と英語版（/en/ 配下）の両方を
   hreflang 相互参照付きで掲載する */
export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap(({ path, priority }) => {
    // match canonical/internal links (trailing slash); slash-less URLs 308-redirect
    const jaUrl = `${baseUrl}${path === '' ? '/' : `${path}/`}`
    const enUrl = `${baseUrl}/en${path === '' ? '/' : `${path}/`}`
    const alternates = {
      languages: {
        ja: jaUrl,
        en: enUrl,
        'x-default': jaUrl,
      },
    }
    return [
      {
        url: jaUrl,
        lastModified: new Date('2026-12-18'),
        changeFrequency: 'weekly' as const,
        priority,
        alternates,
      },
      {
        url: enUrl,
        lastModified: new Date('2026-12-18'),
        changeFrequency: 'weekly' as const,
        priority,
        alternates,
      },
    ]
  })
}
