import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  alternates: {
    canonical: '/zh-tw/contact/',
    languages: { ja: '/contact/', en: '/en/contact/', zh: '/zh/contact/', 'zh-tw': '/zh-tw/contact/', ko: '/ko/contact/', 'x-default': '/contact/' },
  },
  title: '聯絡我們',
  description: '聯絡 tagtech',
}

export default function ContactPage() {
  return (
    <main className="max-w-2xl mx-auto px-5 sm:px-8 py-14 lg:py-24">
      <h1 className="text-display-sm leading-[1.15] tracking-display-sm lg:text-[3.25rem] lg:leading-[1.05] font-semibold text-snow mb-3">聯絡我們</h1>
      <p className="text-body leading-body tracking-body text-ash mb-2">
        無論是關於 TagDeck 的問題、合作洽詢，或其他任何事項，都歡迎隨時與我們聯繫。
      </p>
      <p className="text-body leading-body tracking-body text-smoke mb-8">
        電子郵件：{' '}
        <a href="mailto:info@tagtech.jp" className="text-electric-iris underline-offset-4 hover:underline">
          info@tagtech.jp
        </a>
      </p>

      <ContactForm lang="zh-tw" />
    </main>
  )
}
