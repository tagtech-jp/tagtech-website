import type { Metadata } from 'next'
import TermsPage from '@/components/TermsPage'

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'tagtech Terms of Use — no scraping, crawling, text/data mining, or AI/machine-learning training; all rights reserved',
  alternates: {
    canonical: '/en/terms/',
    languages: { ja: '/terms/', en: '/en/terms/', zh: '/zh/terms/', 'zh-tw': '/zh-tw/terms/', ko: '/ko/terms/', 'x-default': '/terms/' },
  },
}

export default function Page() {
  return <TermsPage lang="en" />
}
