import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: {
    canonical: '/en/about/',
    languages: { ja: '/about/', en: '/en/about/', zh: '/zh/about/', 'zh-tw': '/zh-tw/about/', ko: '/ko/about/', 'x-default': '/about/' },
  },
  title: 'About',
  description: 'About tagtech — mission, vision, and business overview. A sole proprietorship building enjoyable days together with AI.',
  openGraph: {
    title: 'About | tagtech',
    description: 'About tagtech — mission, vision, and business overview.',
    url: 'https://tagtech.jp/en/about/',
    locale: 'en_US',
  },
}

const body = 'text-body leading-body tracking-body'
const h2 = 'text-heading-sm leading-heading-sm font-semibold text-snow'
const link = 'text-electric-iris underline-offset-4 hover:underline'

export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto px-5 sm:px-8 py-14 lg:py-24">
      <h1 className="text-display-sm leading-[1.15] tracking-display-sm lg:text-[3.25rem] lg:leading-[1.05] font-semibold text-snow mb-8">About</h1>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>Mission</h2>
        <p className="text-body-lg leading-body-lg tracking-body-lg text-ash border-l-4 border-electric-iris pl-4">
          To optimize the entire streaming ecosystem with AI, and build a
          world where streamers do not have to fight alone.
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>Vision</h2>
        <p className="text-body-lg leading-body-lg tracking-body-lg text-ash border-l-4 border-slate-edge pl-4">
          Within three years, to make it a given that when you start
          streaming, TagDeck is the first thing you turn to.
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-4`}>Business Information</h2>
        <dl className={`space-y-3 ${body}`}>
          <div className="flex gap-6">
            <dt className="w-28 shrink-0 text-smoke">Trade name</dt>
            <dd className="text-snow font-medium">tagtech</dd>
          </div>
          <div className="flex gap-6">
            <dt className="w-28 shrink-0 text-smoke">Business form</dt>
            <dd className="text-snow">Sole proprietor</dd>
          </div>
          <div className="flex gap-6">
            <dt className="w-28 shrink-0 text-smoke">Founded</dt>
            <dd className="text-snow">April 2026</dd>
          </div>
          <div className="flex gap-6">
            <dt className="w-28 shrink-0 text-smoke">Business activities</dt>
            <dd className="text-snow">
              Development and operation of TagDeck, an AI tool for streamers;
              operation of Oborozuki, a fortune-telling site; the streaming
              project of Hoshimiya Yui, a finance YouTuber; and development
              of video production and analytics infrastructure
            </dd>
          </div>
        </dl>
      </section>

      <section>
        <h2 className={`${h2} mb-3`}>Contact</h2>
        <p className={`${body} text-ash`}>
          Questions are welcome via the{' '}
          <a href="/en/contact" className={link}>
            contact form
          </a>{' '}
          or by email (
          <a href="mailto:info@tagtech.jp" className={link}>
            info@tagtech.jp
          </a>
          ).
        </p>
      </section>
    </main>
  )
}
