import type { Metadata } from 'next'
import TermsPage from '@/components/TermsPage'

export const metadata: Metadata = {
  title: '利用規約',
  description: 'tagtech 利用規約 — スクレイピング・クローリング・テキスト/データマイニング・AI/機械学習への利用禁止と権利留保について',
  alternates: {
    canonical: '/terms/',
    languages: { ja: '/terms/', en: '/en/terms/', zh: '/zh/terms/', 'zh-tw': '/zh-tw/terms/', ko: '/ko/terms/', 'x-default': '/terms/' },
  },
}

export default function Page() {
  return <TermsPage lang="ja" />
}
