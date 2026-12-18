import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  alternates: {
    canonical: '/zh/contact/',
    languages: { ja: '/contact/', en: '/en/contact/', zh: '/zh/contact/', 'zh-tw': '/zh-tw/contact/', ko: '/ko/contact/', 'x-default': '/contact/' },
  },
  title: '联系我们',
  description: '联系tagtech',
}

export default function ContactPage() {
  return (
    <main className="max-w-2xl mx-auto px-5 sm:px-8 py-14 lg:py-24">
      <h1 className="text-display-sm leading-[1.15] tracking-display-sm lg:text-[3.25rem] lg:leading-[1.05] font-semibold text-snow mb-3">联系我们</h1>
      <p className="text-body leading-body tracking-body text-ash mb-2">
        无论是关于TagDeck的问题、合作咨询，还是其他任何事项，都欢迎随时联系我们。
      </p>
      <p className="text-body leading-body tracking-body text-smoke mb-8">
        邮箱：{' '}
        <a href="mailto:info@tagtech.jp" className="text-electric-iris underline-offset-4 hover:underline">
          info@tagtech.jp
        </a>
      </p>

      <ContactForm lang="zh" />
    </main>
  )
}
