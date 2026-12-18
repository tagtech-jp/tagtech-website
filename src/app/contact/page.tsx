import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  alternates: {
    canonical: '/contact/',
    languages: { ja: '/contact/', en: '/en/contact/', zh: '/zh/contact/', 'zh-tw': '/zh-tw/contact/', ko: '/ko/contact/', 'x-default': '/contact/' },
  },
  title: 'お問い合わせ',
  description: 'TagTech へのお問い合わせ',
}

export default function ContactPage() {
  return (
    <main className="max-w-2xl mx-auto px-5 sm:px-8 py-14 lg:py-24">
      <h1 className="text-display-sm leading-[1.15] tracking-display-sm lg:text-[3.25rem] lg:leading-[1.05] font-semibold text-snow mb-3"><span className="keep"><span className="keep">お問い合わせ</span></span></h1>
      <p className="text-body leading-body tracking-body text-ash mb-2">
        <span className="keep"><span className="keep">TagDeck に</span></span><wbr/><span className="keep">関する</span><wbr/><span className="keep">ご質問・</span><wbr/><span className="keep"><span className="keep">パートナーシップの</span></span><wbr/><span className="keep"><span className="keep">ご連絡など、</span></span><wbr/><span className="keep">お気軽に</span><wbr/><span className="keep"><span className="keep">お問い合わせ</span></span><wbr/><span className="keep">ください。</span>
      </p>
      <p className="text-body leading-body tracking-body text-smoke mb-8">
        メールでのご連絡:{' '}
        <a href="mailto:info@tagtech.jp" className="text-electric-iris underline-offset-4 hover:underline">
          info@tagtech.jp
        </a>
      </p>

      <ContactForm />
    </main>
  )
}
