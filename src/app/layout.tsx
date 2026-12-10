import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { ScrollProgress } from '@/components/motion'
import './globals.css'

const inter = Inter({
  variable: '--font-inter-var',
  subsets: ['latin'],
})

const SITE_DESC =
  'tagtechは、配信者・個人事業主のためのAI事業。ふわっちイベント作戦盤「TagDeck」、占いサイト「朧月」、AI配信者「星宮ゆい」、YouTube動画制作、個人事業主向けAI相談までを、実測と数字で支えます。'

export const metadata: Metadata = {
  metadataBase: new URL('https://tagtech.jp'),
  title: {
    default: 'tagtech | 配信者・個人事業主のためのAI事業',
    template: '%s | tagtech',
  },
  description: SITE_DESC,
  keywords: [
    'TagDeck',
    'ふわっち イベント',
    '配信 分析',
    'AI配信者',
    '星宮ゆい',
    '朧月 占い',
    '個人事業主 AI相談',
    'tagtech',
  ],
  openGraph: {
    title: 'tagtech | 配信者・個人事業主のためのAI事業',
    description: SITE_DESC,
    url: 'https://tagtech.jp',
    siteName: 'tagtech',
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'tagtech | 配信者・個人事業主のためのAI事業',
    description: SITE_DESC,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://tagtech.jp/#org',
      name: 'tagtech',
      url: 'https://tagtech.jp',
      email: 'info@tagtech.jp',
      description: SITE_DESC,
      sameAs: [
        'https://x.com/tagtech_jp',
        'https://www.youtube.com/@aishishokukai',
        'https://www.youtube.com/@aifukugyolab1022',
        'https://www.youtube.com/@hoshimiya_yui77',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://tagtech.jp/#website',
      name: 'tagtech',
      url: 'https://tagtech.jp',
      inLanguage: 'ja',
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ScrollProgress />
        <Nav />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  )
}
