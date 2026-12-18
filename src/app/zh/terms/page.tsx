import type { Metadata } from 'next'
import TermsPage from '@/components/TermsPage'

export const metadata: Metadata = {
  title: '使用条款',
  description: 'tagtech 使用条款 — 禁止抓取、爬取、文本/数据挖掘与AI/机器学习训练，权利保留',
  alternates: {
    canonical: '/zh/terms/',
    languages: { ja: '/terms/', en: '/en/terms/', zh: '/zh/terms/', 'zh-tw': '/zh-tw/terms/', ko: '/ko/terms/', 'x-default': '/terms/' },
  },
}

export default function Page() {
  return <TermsPage lang="zh" />
}
