import type { Metadata } from 'next'
import Link from 'next/link'
import { Reveal } from '@/components/motion'

export const metadata: Metadata = {
  alternates: {
    canonical: '/en/tagdeck/',
    languages: { ja: '/tagdeck/', en: '/en/tagdeck/', zh: '/zh/tagdeck/', 'zh-tw': '/zh-tw/tagdeck/', ko: '/ko/tagdeck/', 'x-default': '/tagdeck/' },
  },
  title: 'TagDeck — The strategy app for streamers who want to win',
  description:
    'TagDeck is the strategy app for streamers who want to win. Cut wasted streaming time, see your path to winning events, strengthen relationships with your listeners, and improve the profitability of your streaming. Now in free open beta, with a 30-second demo.',
  openGraph: {
    title: 'TagDeck — The strategy app for streamers who want to win',
    description:
      'The strategy app for streamers who want to win. Now in free open beta.',
    url: 'https://tagtech.jp/en/tagdeck/',
    locale: 'en_US',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'TagDeck',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: 'https://tagdeck.jp',
  description:
    'The strategy app for streamers who want to win. It puts the numbers you need to cut wasted streaming time, see your path to winning events, strengthen relationships with your listeners, and improve the profitability of your streaming into a form you can grasp at a glance while live. Now in free open beta.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY' },
  publisher: { '@id': 'https://tagtech.jp/#org' },
}

const values = [
  {
    title: 'Cut wasted streaming time',
    desc: 'See streaming efficiency by time of day, so you can focus your streams on the hours when growth comes more easily. When there is not enough data yet, TagDeck says so.',
  },
  {
    title: 'See your path to winning events',
    desc: 'Rankings, borderlines, time remaining, landing projections, and the gap to your rivals show you what to do right now.',
  },
  {
    title: 'Strengthen relationships with your listeners',
    desc: 'See the contributions of the people who support you, and regulars who have not supported you recently, as a cue to reach out. Listeners also keep a record of their support, so the relationship builds up over time.',
  },
  {
    title: 'Improve the profitability of your streaming',
    desc: 'What-if simulations that adjust your pace and your supporters help you project where you will land and what you can expect to earn.',
  },
]

const body = 'text-body leading-body tracking-body'
const bodyLg = 'text-body-lg leading-body-lg tracking-body-lg'
const h2 = 'text-heading-sm leading-heading-sm font-semibold text-snow mb-6'
const card = 'lift bg-charcoal-card border border-slate-edge rounded-xl p-6'
const btnPrimary =
  'inline-block rounded-full bg-snow px-6 py-3 font-medium text-void transition hover:opacity-90 hover:-translate-y-0.5'

export default function TagDeckPage() {
  return (
    <main className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10 py-14 lg:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <Reveal>
        <div className="mb-20 text-center">
          <p className={`${body} font-medium text-electric-iris mb-3`}>
            The strategy app for streamers who want to win
          </p>
          <h1 className="text-display-sm leading-[1.15] tracking-display-sm lg:text-[3.25rem] lg:leading-[1.05] font-semibold text-snow mb-4">
            TagDeck
          </h1>
          <p className={`${bodyLg} text-ash max-w-2xl mx-auto mb-8`}>
            Cut wasted streaming time, see your path to winning events,
            strengthen relationships with your listeners, and improve the
            profitability of your streaming. TagDeck puts the numbers behind
            all of that into a form you can grasp at a glance while live. It
            works on PC and smartphone, so you can check rankings and
            borderlines from your phone during a stream.
          </p>
          <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary}`}>
            Open the 30-second demo →
          </a>
          <p className="text-caption leading-caption tracking-caption text-smoke mt-4">
            No login required · Now in free open beta
          </p>
        </div>
      </Reveal>

      {/* Values */}
      <section className="mb-20" aria-labelledby="values-h">
        <Reveal>
          <h2 id="values-h" className={h2}>
            Four kinds of value for streamers who want to win
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-5">
          {values.map(({ title, desc }, i) => (
            <Reveal key={title} delay={(i % 2) * 80}>
              <div className={`${card} h-full`}>
                <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>
                  {title}
                </h3>
                <p className={`${body} text-ash`}>{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* For listeners */}
      <section className="mb-20" aria-labelledby="listeners-h">
        <Reveal>
          <h2 id="listeners-h" className={h2}>
            A public preview for supporting listeners (now in beta)
          </h2>
          <div className={`${card}`}>
            <p className={`${body} text-ash mb-3`}>
              TagDeck is the strategy app for streamers who want to win, but
              for the listeners who support them, we also offer a public
              preview in beta that requires no login. Follow your favorite
              streamer’s event ranking, borderline, and time remaining
              together, and send your support at the moment when they are
              almost there. We also offer a support page for listeners where
              you can see progress toward the goal. On the support page, you
              can check your own support record — cumulative points, number
              of events joined, and title badges — as your support passport,
              and during an event you can also see the contribution points
              ranking (the top five and your own rank, with no monetary
              amounts shown).
            </p>
            <p className={`${body} text-ash`}>
              Cross-platform following and stream notifications are also
              live. You can follow from the support page with no sign-up, and
              a browser notification lets you know when a stream starts
              (browser permission is required; at most one notification per
              streamer every three hours, up to ten per day). Where
              notifications are not supported, you can check the “live now”
              indicator in your follow list.
            </p>
            <div className="mt-4">
              <a href="https://tagdeck.jp/preview" className={`${body} ${btnPrimary}`}>
                Open the public preview →
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Platform */}
      <section className="mb-20" aria-labelledby="platform-h">
        <Reveal>
          <h2 id="platform-h" className={h2}>
            Supported platforms
          </h2>
          <div className={`${card}`}>
            <p className={`${body} text-ash`}>
              Event analysis currently specializes in Whowatch, a Japanese
              live-streaming platform. It handles rankings, points, and time
              remaining in line with Whowatch’s event specifications. Support
              for other platforms will be considered based on demand.
            </p>
          </div>
        </Reveal>
      </section>


      {/* Recent features */}
      <section className="mb-20" aria-labelledby="recent-h">
        <Reveal>
          <h2 id="recent-h" className={h2}>
            Recently added features
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-5">
          {[
            {
              title: 'Prize difficulty and past cutoff benchmarks',
              desc: 'On the event screen, your accumulated data from past events is used to show past cutoff benchmarks for your target rank and how hard the prize is to reach. When there is not enough accumulated data, that is stated explicitly.',
            },
            {
              title: 'A link path from Eruran',
              desc: 'From Eruran, which covers Whowatch and Kick rankings and event statistics, you can move to the TagDeck public preview and check a streamer’s rank and cutoff line.',
            },
            {
              title: 'Automatic display names on support pages',
              desc: 'The streamer name on a support page is fetched automatically from the linked platform when no saved display name exists. Names entered manually are never overwritten.',
            },
            {
              title: 'Step-by-step ID setup guide',
              desc: 'The platform-linking screen now shows a three-step setup guide and a status list, so you can see your registered IDs, link status, monitoring status, and what to do next.',
            },
          ].map(({ title, desc }, i) => (
            <Reveal key={title} delay={(i % 2) * 80}>
              <div className={`${card} h-full`}>
                <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>
                  {title}
                </h3>
                <p className={`${body} text-ash`}>
                  {desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section aria-labelledby="pricing-h">
        <Reveal>
          <h2 id="pricing-h" className={h2}>Pricing</h2>
          <div className={`${card} text-center`}>
            <p className="text-heading leading-heading font-semibold text-snow mb-2">
              During the open beta, <span className="grad-text">all features are free</span>
            </p>
            <p className={`${body} text-ash mb-6`}>
              Paid plans will be announced on this page once their details are
              set. There is no charge for using TagDeck during the beta
              period.
            </p>
            <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary}`}>
              Open TagDeck →
            </a>
            <p className={`${body} text-ash mt-6`}>
              Questions? Get in touch via{' '}
              <Link href="/en/contact" className="text-electric-iris underline-offset-4 hover:underline">
                Contact
              </Link>
              .
            </p>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
