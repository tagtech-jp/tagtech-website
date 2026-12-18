import type { Metadata } from 'next'
import TermsPage from '@/components/TermsPage'

export const metadata: Metadata = {
  title: '使用條款',
  description: 'tagtech 使用條款 — 禁止抓取、爬取、文本/資料探勘與AI/機器學習訓練，權利保留',
  alternates: {
    canonical: '/zh-tw/terms/',
    languages: { ja: '/terms/', en: '/en/terms/', zh: '/zh/terms/', 'zh-tw': '/zh-tw/terms/', ko: '/ko/terms/', 'x-default': '/terms/' },
  },
}

export default function Page() {
  return <TermsPage lang="zh-tw" />
}
