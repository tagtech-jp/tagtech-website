import type { Metadata } from 'next'
import Link from 'next/link'
import { Reveal } from '@/components/motion'

export const metadata: Metadata = {
  alternates: {
    canonical: '/en/business/',
    languages: { ja: '/business/', en: '/en/business/', zh: '/zh/business/', 'zh-tw': '/zh-tw/business/', ko: '/ko/business/', 'x-default': '/business/' },
  },
  title: 'Business Structure',
  description:
    'The business structure of tagtech — three pillars: “Streaming and Field Testing,” “TagDeck,” and “Oborozuki.”',
  openGraph: {
    title: 'Business Structure | tagtech',
    description: 'The three pillars of tagtech: streaming and field testing, TagDeck, and Oborozuki.',
    url: 'https://tagtech.jp/en/business/',
    locale: 'en_US',
  },
}

const pillars = [
  {
    no: 'Pillar 1',
    name: 'Streaming and Field Testing',
    desc: 'Streaming on Whowatch, a Japanese live-streaming platform, and video production for three YouTube channels (AI Shishokukai, AI Fukugyo Lab, and Hoshimiya Yui). We pick up real problems from the field and feed them back into our products. A video production pipeline and analytics infrastructure run that testing every day.',
    link: { href: 'https://www.youtube.com/@aishishokukai', label: 'Watch AI Shishokukai →' },
  },
  {
    no: 'Pillar 2',
    name: 'TagDeck',
    desc: 'The strategy app for streamers who want to win. It delivers the numbers to cut wasted streaming time, see your path to winning events, strengthen relationships with your listeners, and improve the profitability of your streaming. Now in free open beta. A Whowatch accounting tool is planned next.',
    link: { href: '/en/tagdeck', label: 'More about TagDeck →' },
  },
  {
    no: 'Pillar 3',
    name: 'Oborozuki',
    desc: 'A site for daily horoscopes across the 12 zodiac signs and tarot readings. Free zodiac horoscopes and tarot bring visitors in, and paid readings (year-end price ¥1,980, regular ¥2,980, through Jan 7, 2027) are on sale.',
    link: { href: 'https://oborozuki.jp/', label: 'Open Oborozuki →' },
  },
]

const body = 'text-body leading-body tracking-body'
const bodyLg = 'text-body-lg leading-body-lg tracking-body-lg'
const h2 = 'text-heading-sm leading-heading-sm font-semibold text-snow mb-5'
const card = 'lift bg-charcoal-card border border-slate-edge rounded-xl p-6'
const linkCls = `${body} text-electric-iris underline-offset-4 hover:underline`

export default function BusinessPage() {
  return (
    <main className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10 py-14 lg:py-20">
      <Reveal>
        <div className="mb-12">
          <h1 className="text-display-sm leading-[1.15] tracking-display-sm lg:text-[3.25rem] lg:leading-[1.05] font-semibold text-snow mb-3">
            Business Structure
          </h1>
          <p className={`${bodyLg} text-ash`}>
            tagtech runs on three pillars. Test in the field, turn it into a
            product, publish it, and refine it.
          </p>
        </div>
      </Reveal>

      <section className="mb-20" aria-labelledby="pillars-h">
        <Reveal>
          <h2 id="pillars-h" className={h2}>The Three Pillars</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map(({ no, name, desc, link }, i) => (
            <Reveal key={no} delay={i * 80}>
              <article className={`${card} h-full`}>
                <p className="text-caption leading-caption tracking-caption font-semibold text-electric-iris mb-2">
                  {no}
                </p>
                <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>{name}</h3>
                <p className={`${body} text-ash mb-4`}>{desc}</p>
                {link.href.startsWith('/') ? (
                  <Link href={link.href} className={linkCls}>
                    {link.label}
                  </Link>
                ) : (
                  <a href={link.href} className={linkCls}>
                    {link.label}
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mb-20" aria-labelledby="loop-h">
        <Reveal>
          <h2 id="loop-h" className={h2}>How the Pillars Connect</h2>
          <div className={card}>
            <p className={`${body} text-ash mb-3`}>
              TagDeck was born from a problem encountered while streaming:
              not knowing how many more points were needed. Our YouTube
              explainer videos are where we publish our testing of AI tools.
              The video production pipeline and analytics infrastructure are
              the production foundation that runs that testing every day.
            </p>
            <p className={`${body} text-ash`}>
              Hoshimiya Yui, a finance YouTuber, is a proving ground for
              technologies such as comment integration and sound-effect
              linkage. Oborozuki, our fortune-telling site, provides daily
              horoscopes and tarot as a public product.
            </p>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="products-h">
        <Reveal>
          <h2 id="products-h" className={h2}>Products Now Live</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <article className={card}>
              <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>TagDeck</h3>
              <p className={`${body} text-ash mb-4`}>
                The strategy app for streamers who want to win. Open beta,
                with all features free.
              </p>
              <a href="https://tagdeck.jp/" className={linkCls}>
                Open TagDeck →
              </a>
            </article>
            <article className={card}>
              <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>Oborozuki</h3>
              <p className={`${body} text-ash mb-4`}>
                A Japanese fortune-telling service themed around a hazy moon.
                It updates overall, love, work, and health fortunes daily for
                each of the 12 zodiac signs, and its tarot ranges from a
                daily one-card draw and the meanings of all 78 cards to paid
                seven-card readings. Fortune-telling results are provided as
                reference information for entertainment purposes.
              </p>
              <a href="https://oborozuki.jp/" className={linkCls}>
                Open Oborozuki →
              </a>
            </article>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
