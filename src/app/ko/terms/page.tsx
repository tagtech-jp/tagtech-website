import type { Metadata } from 'next'
import TermsPage from '@/components/TermsPage'

export const metadata: Metadata = {
  title: '이용약관',
  description: 'tagtech 이용약관 — 스크레이핑·크롤링·텍스트/데이터 마이닝·AI/기계학습 이용 금지와 권리 유보',
  alternates: {
    canonical: '/ko/terms/',
    languages: { ja: '/terms/', en: '/en/terms/', zh: '/zh/terms/', 'zh-tw': '/zh-tw/terms/', ko: '/ko/terms/', 'x-default': '/terms/' },
  },
}

export default function Page() {
  return <TermsPage lang="ko" />
}
