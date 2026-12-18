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
  'tagtechは、AIと一緒に楽しい毎日を作る個人事業です。金融YouTuber「星宮ゆい」をはじめ、ふわっちのランキングサイト「えるらん」、決算XBRLの情報サイト「個別の数字」、配信で勝ちたい人のための戦略アプリ「TagDeck」を柱に、占いサイト「朧月」とYouTube動画制作を手がけ、AIで面倒を引き受けて楽しい時間を取り戻すプロダクトを作ります。'

export const metadata: Metadata = {
  metadataBase: new URL('https://tagtech.jp'),
  title: {
    default: 'tagtech | AIと一緒に、楽しい毎日を。',
    template: '%s | tagtech',
  },
  description: SITE_DESC,
  keywords: [
    'TagDeck',
    'ふわっち イベント',
    '配信 分析',
    '金融YouTuber',
    '星宮ゆい',
    '朧月 占い',
    'tagtech',
  ],
  openGraph: {
    title: 'tagtech | AIと一緒に、楽しい毎日を。',
    description: SITE_DESC,
    url: 'https://tagtech.jp',
    siteName: 'tagtech',
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'tagtech | AIと一緒に、楽しい毎日を。',
    description: SITE_DESC,
  },
  other: {
    'tdm-reservation': '1',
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
        {/* Google tag (gtag.js) with Consent Mode v2: consent defaults first, then loader, then config (single inline script keeps order; Next hoists async script tags to head) */}
        <script dangerouslySetInnerHTML={{ __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  'ad_storage': 'denied',
  'ad_user_data': 'denied',
  'ad_personalization': 'denied',
  'analytics_storage': 'denied',
  'region': ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH']
});
gtag('consent', 'default', {
  'ad_storage': 'denied',
  'ad_user_data': 'denied',
  'ad_personalization': 'denied',
  'analytics_storage': 'granted'
});
var gaScript = document.createElement('script');
gaScript.async = true;
gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-R1BWEQRTGP';
document.head.appendChild(gaScript);
gtag('js', new Date());
gtag('config', 'G-R1BWEQRTGP');` }} />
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
