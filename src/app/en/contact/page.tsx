import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  alternates: {
    canonical: '/en/contact/',
    languages: { ja: '/contact/', en: '/en/contact/', zh: '/zh/contact/', 'zh-tw': '/zh-tw/contact/', ko: '/ko/contact/', 'x-default': '/contact/' },
  },
  title: 'Contact',
  description: 'Contact TagTech',
}

export default function ContactPage() {
  return (
    <main className="max-w-2xl mx-auto px-5 sm:px-8 py-14 lg:py-24">
      <h1 className="text-display-sm leading-[1.15] tracking-display-sm lg:text-[3.25rem] lg:leading-[1.05] font-semibold text-snow mb-3">Contact</h1>
      <p className="text-body leading-body tracking-body text-ash mb-2">
        Please feel free to contact us with questions about TagDeck,
        partnership inquiries, or anything else.
      </p>
      <p className="text-body leading-body tracking-body text-smoke mb-8">
        Email us at:{' '}
        <a href="mailto:info@tagtech.jp" className="text-electric-iris underline-offset-4 hover:underline">
          info@tagtech.jp
        </a>
      </p>

      <ContactForm lang="en" />
    </main>
  )
}
