import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  alternates: {
    canonical: '/ko/contact/',
    languages: { ja: '/contact/', en: '/en/contact/', zh: '/zh/contact/', 'zh-tw': '/zh-tw/contact/', ko: '/ko/contact/', 'x-default': '/contact/' },
  },
  title: '문의',
  description: 'tagtech 문의',
  openGraph: {
    title: '문의 | tagtech',
    description: 'tagtech 문의',
    url: 'https://tagtech.jp/ko/contact/',
    locale: 'ko_KR',
  },
}

export default function ContactPage() {
  return (
    <main className="max-w-2xl mx-auto px-5 sm:px-8 py-14 lg:py-24">
      <h1 className="text-display-sm leading-[1.15] tracking-display-sm lg:text-[3.25rem] lg:leading-[1.05] font-semibold text-snow mb-3">문의</h1>
      <p className="text-body leading-body tracking-body text-ash mb-2">
        TagDeck에 대한 질문, 제휴 문의 등 무엇이든 편하게 연락해 주세요.
      </p>
      <p className="text-body leading-body tracking-body text-smoke mb-8">
        이메일: {' '}
        <a href="mailto:info@tagtech.jp" className="text-electric-iris underline-offset-4 hover:underline">
          info@tagtech.jp
        </a>
      </p>

      <ContactForm lang="ko" />
    </main>
  )
}
