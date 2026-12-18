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
  { path: '/terms', priority: 0.3 },
]

/* 多言語対応（2026-12-18）: 日本語（既定）・英語（/en/）・簡体字（/zh/）・
   繁体字（/zh-tw/）・韓国語（/ko/）の5言語を hreflang 相互参照付きで掲載する */
const LANGS = [
  { code: 'ja', prefix: '' },
  { code: 'en', prefix: '/en' },
  { code: 'zh', prefix: '/zh' },
  { code: 'zh-tw', prefix: '/zh-tw' },
  { code: 'ko', prefix: '/ko' },
] as const

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap(({ path, priority }) => {
    // match canonical/internal links (trailing slash); slash-less URLs 308-redirect
    const urlOf = (prefix: string) =>
      `${baseUrl}${prefix}${path === '' ? '/' : `${path}/`}`
    const languages: Record<string, string> = {}
    for (const { code, prefix } of LANGS) languages[code] = urlOf(prefix)
    languages['x-default'] = urlOf('')
    const alternates = { languages }
    return LANGS.map(({ prefix }) => ({
      url: urlOf(prefix),
      lastModified: new Date('2026-12-18'),
      changeFrequency: 'weekly' as const,
      priority,
      alternates,
    }))
  })
}
