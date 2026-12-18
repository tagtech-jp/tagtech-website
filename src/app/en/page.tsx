import type { Metadata } from 'next'
import Link from 'next/link'
import { Reveal, CountUp } from '@/components/motion'
import { Slideshow, LiteYouTube } from '@/components/slideshow'

const description =
  'tagtech is a solo business building a happier everyday together with AI. Its pillars are finance YouTuber Hoshimiya Yui, Eruran — a site for trending streams and rankings on Whowatch, a Japanese live-streaming platform — Kobetsu no Suuji, an information site for earnings XBRL data, and TagDeck, a strategy app for streamers who want to win. tagtech also runs the fortune-telling site Oborozuki and produces YouTube videos, building products that let AI take on the tedious work so people can win back time for the things they enjoy.'

export const metadata: Metadata = {
  title: { absolute: 'tagtech | A happier everyday, together with AI.' },
  description,
  alternates: {
    canonical: '/en/',
    languages: { ja: '/', en: '/en/', zh: '/zh/', 'zh-tw': '/zh-tw/', ko: '/ko/', 'x-default': '/' },
  },
  openGraph: {
    title: 'tagtech | A happier everyday, together with AI.',
    description,
    url: 'https://tagtech.jp/en/',
    locale: 'en_US',
    type: 'website',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'Hoshimiya Yui',
      url: 'https://yui.tagtech.jp',
      inLanguage: 'en',
      description:
        'The official page of Hoshimiya Yui, a silver-twintail, Kansai-dialect finance YouTuber. She explains market moves, earnings, and economic indicators from their sources and mechanisms, and also covers sweets, Japanese rock, and books.',
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'WebSite',
      name: 'Eruran',
      url: 'https://eruran.tagtech.jp',
      inLanguage: 'en',
      description:
        'A rankings site where you can see trending streams, overall rankings, and event-by-event rankings on Whowatch, a Japanese live-streaming platform, at a glance. Follow your favorite streamers and keep track of where events are heading.',
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'WebSite',
      name: 'Kobetsu no Suuji',
      url: 'https://kobetsu.tagtech.jp',
      inLanguage: 'en',
      description:
        'An information site that organizes XBRL figures from earnings releases and disclosure documents (EDINET and SEC EDGAR) with peer comparisons and charts. Sources and formulas are stated, and the site sticks to presenting facts rather than investment advice.',
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'TagDeck',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: 'https://tagdeck.jp',
      inLanguage: 'en',
      description:
        'A strategy app for streamers who want to win. It puts the numbers you need — to cut wasted streaming time, find your path to winning events, strengthen ties with listeners, and improve the profitability of your streaming — in a form you can grasp at a glance while you stream. Now in free open beta.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY' },
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Oborozuki',
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'Web',
      url: 'https://oborozuki.jp',
      inLanguage: 'en',
      description:
        'A fortune-telling site with a daily horoscope ranking for all 12 zodiac signs, free tarot readings, and explanations of the meanings of all 78 tarot cards.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY' },
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
  ],
}

const body = 'text-body leading-body tracking-body'
const bodyLg = 'text-body-lg leading-body-lg tracking-body-lg'
const card = 'lift bg-charcoal-card border border-slate-edge rounded-xl p-5 sm:p-6 lg:p-8'
const chip =
  'inline-block rounded-full px-[10px] py-1 text-caption leading-caption tracking-caption font-medium'
const link = `${body} text-electric-iris underline-offset-4 hover:underline`
const btnPrimary =
  'btn-tap rounded-full bg-snow px-7 py-3 font-medium text-void transition hover:opacity-90 hover:-translate-y-0.5'
const btnGhost =
  'btn-tap rounded-full border border-slate-edge px-7 py-3 font-medium text-snow transition hover:border-electric-iris hover:-translate-y-0.5'

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-caption leading-caption tracking-caption font-semibold text-electric-iris text-center lg:text-left mb-3 uppercase">
      {children}
    </p>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-heading leading-heading tracking-heading lg:text-[2rem] lg:leading-[1.2] font-semibold text-center lg:text-left text-snow mb-4">
      {children}
    </h2>
  )
}

function SectionLead({ children }: { children: React.ReactNode }) {
  return <p className={`${bodyLg} text-ash text-center lg:text-left max-w-2xl mx-auto lg:mx-0 mb-10 lg:mb-14`}>{children}</p>
}

function NextCue({ href, label }: { href: string; label: string }) {
  return (
    <div className="text-center lg:text-left mt-12 lg:mt-16">
      <a href={href} className={`${body} text-smoke hover:text-snow transition-colors`}>
        {label} <span className="cue-bounce inline-block">↓</span>
      </a>
    </div>
  )
}

const stats = [
  { to: 4, suffix: '', label: 'Products now live' },
  { to: 4, suffix: '', label: 'YouTube channels' },
  { to: 15, suffix: '', label: 'Rival channels measured daily' },
  { to: 30, suffix: 's', label: 'to try the TagDeck demo' },
]

const pillars = [
  {
    name: 'Hoshimiya Yui',
    img: '/images/products/yui-original.webp',
    imgAlt: 'Original artwork of Hoshimiya Yui',
    imgFit: 'contain',
    tagline: 'Finance YouTuber',
    status: 'Streaming & videos live',
    desc: 'A silver-twintail, Kansai-dialect finance YouTuber. She explains market moves, earnings, and economic indicators from their sources and mechanisms, and also covers sweets, Japanese rock, and books.',
    links: [
      { label: "Hoshimiya Yui's page", href: 'https://yui.tagtech.jp/' },
      { label: 'YouTube', href: 'https://www.youtube.com/@hoshimiya_yui77' },
      { label: 'Read on note🌰', href: 'https://note.com/hoshimiya_yui77' },
    ],
  },
  {
    name: 'Eruran',
    img: '/images/products/eruran-1.webp',
    imgFit: 'cover',
    imgAlt: 'The trending streams screen on Eruran',
    tagline: 'See which streams are heating up right now',
    status: 'Live',
    desc: 'Trending streams, overall rankings, and event-by-event rankings on Whowatch, a Japanese live-streaming platform — all at a glance. Follow your favorite streamers and keep track of where events are heading.',
    links: [{ label: 'Open Eruran', href: 'https://eruran.tagtech.jp/' }],
  },
  {
    name: 'Kobetsu no Suuji',
    img: '/images/products/kobetsu-1.webp',
    imgFit: 'cover',
    imgAlt: 'A peer-comparison chart screen on Kobetsu no Suuji',
    tagline: 'An information site lining up earnings XBRL figures',
    status: 'Live',
    desc: 'XBRL figures from earnings releases and disclosure documents (EDINET and SEC EDGAR), organized with peer comparisons and charts. Sources and formulas are stated, and the site sticks to presenting facts rather than investment advice.',
    links: [
      { label: 'Visit the site', href: 'https://kobetsu.tagtech.jp/' },
      { label: 'YouTube', href: 'https://www.youtube.com/@kobetsu_no_suuji' },
      { label: 'note', href: 'https://note.com/hoshimiya_yui77' },
    ],
  },
  {
    name: 'TagDeck',
    img: '/images/products/tagdeck-1.webp',
    imgFit: 'cover',
    imgAlt: 'The TagDeck landing page',
    tagline: 'A strategy app for streamers who want to win',
    status: 'Open beta · Free',
    desc: 'Cut wasted streaming time, find your path to winning events, strengthen ties with listeners, and improve the profitability of your streaming. TagDeck puts the numbers for all of that in a form you can grasp at a glance while you stream.',
    links: [
      { label: 'Open TagDeck', href: 'https://tagdeck.jp/' },
      { label: 'Learn more', href: '/en/tagdeck' },
    ],
  },
]

const kobetsuFeatures = [
  {
    title: 'Peer comparison',
    desc: 'Nine core metrics — including operating margin, ROE, and equity ratio — shown alongside the peer median and interquartile range. A larger or smaller number does not mean better or worse.',
  },
  {
    title: 'Five-year trend charts',
    desc: 'Full-year trends for revenue, profit, cash flow, and each metric, charted over five periods. You can also see the segment-by-segment breakdown of revenue and margins.',
  },
  {
    title: 'Explainer cards',
    desc: 'Segment margins, the ratio of operating cash flow to net income, working-capital turnover days, and total shareholder returns, organized as fact → peer comparison → how to read it → source.',
  },
  {
    title: 'Sources and formulas stated',
    desc: 'Every figure carries the name of the source document, its filing date, and the formula used. Only primary disclosure documents are used, and share prices are not shown.',
  },
]

const yuiTopics = [
  {
    title: 'Finance and markets, explained',
    desc: 'Earnings, economic indicators, and moves in interest rates and exchange rates, explained in Kansai dialect from their sources and mechanisms. No buy-or-sell judgments — just the facts and how to read them.',
  },
  {
    title: 'Sweets and Japanese rock',
    desc: 'Her number-one favorite sweet is mont blanc🌰. She also loves Japanese rock, including syrup16g, kurayamisaka, and plenty.',
  },
  {
    title: 'Reading and studying',
    desc: 'She loves books and research, and digs into the mechanisms behind anything that catches her interest. Explaining the latest news is a specialty, too.',
  },
]

const eruranTabs = [
  {
    title: 'Trending streams',
    desc: 'See the Whowatch streams that are heating up right now, all in one list.',
  },
  {
    title: 'Overall rankings',
    desc: 'Follow the Whowatch-wide rankings to spot the streamers with momentum.',
  },
  {
    title: 'By event',
    desc: 'Rankings for each event, so you can watch how the standings unfold.',
  },
]

/* Product image slides (assets: public/images/products/*.webp)
 * Hoshimiya Yui is shown as her original artwork itself (uncropped), large in a
 * square frame in the feature section below; the others are slides of real
 * screenshots (taken 2026-12-16, 1280x720 each). */
const eruranSlides = [
  { src: '/images/products/eruran-1.webp', alt: "Eruran's trending streams tab, with fast-rising words and summary cards" },
  { src: '/images/products/eruran-2.webp', alt: "Eruran's overall rankings tab, listing ranks and points" },
  { src: '/images/products/eruran-3.webp', alt: "Eruran's by-event tab, with a ranking card for each event" },
]
const kobetsuSlides = [
  { src: '/images/products/kobetsu-1.webp', alt: 'A stock page on Kobetsu no Suuji, with core peer-comparison metrics and trend charts' },
  { src: '/images/products/kobetsu-2.webp', alt: 'The Kobetsu no Suuji home page, with stock search and an explanation of the site' },
  { src: '/images/products/kobetsu-3.webp', alt: 'An earnings trend chart on Kobetsu no Suuji, showing net income and operating cash flow over time' },
]
const tagdeckSlides = [
  { src: '/images/products/tagdeck-1.webp', alt: 'The TagDeck landing page: a strategy app for streamers who want to win, with a 30-second demo' },
  { src: '/images/products/tagdeck-2.webp', alt: 'Cards explaining the four kinds of value TagDeck provides' },
  { src: '/images/products/tagdeck-3.webp', alt: "TagDeck's public preview, where entering a Whowatch ID is enough to see event standings" },
]
const oborozukiSlides = [
  { src: '/images/products/oborozuki-1.webp', alt: "The Oborozuki home page, with today's horoscope ranking for all 12 zodiac signs" },
  { src: '/images/products/oborozuki-2.webp', alt: "Oborozuki's daily tarot page (free, one card)" },
  { src: '/images/products/oborozuki-3.webp', alt: "Oborozuki's page for Libra's horoscope today" },
]
const urakickSlides = [
  { src: '/images/products/urakick-1.webp', alt: 'The Urakick-dan official site home page: The Back Kick Gang' },
  { src: '/images/products/urakick-2.webp', alt: 'The Urakick-dan official site members page, with cards for all 11 members' },
  { src: '/images/products/urakick-3.webp', alt: 'Activities and live status on the Urakick-dan official site' },
]

const ticker = [
  'Finance YouTuber Hoshimiya Yui🌰',
  'Eruran — trending stream rankings',
  'A strategy app for streamers who want to win',
  'Cut wasted streaming time',
  'Find your path to winning events',
  'Strengthen ties with listeners',
  'Improve streaming profitability',
  'Earnings XBRL peer comparison',
  'Five-year trend charts',
  'Sources and formulas stated',
  'Horoscope rankings for 12 zodiac signs',
  'Meanings of all 78 tarot cards',
  'Video production pipeline',
]

const tagdeckValues = [
  {
    title: 'Cut wasted streaming time',
    desc: 'Streaming efficiency is tallied by time slot, so you can focus your streams on the hours most likely to grow.',
  },
  {
    title: 'Find your path to winning events',
    desc: 'Your rank, the cutoff line, time remaining with a landing projection, and the gap to rivals show you what to do right now.',
  },
  {
    title: 'Strengthen ties with listeners',
    desc: "See each supporter's contributions and the regulars who have not supported lately, giving you a cue to reach out. Listeners keep a record of their support, too, so the relationship builds up.",
  },
  {
    title: 'Improve the profitability of your streaming',
    desc: 'What-if simulations that move your pace and your supporters let you project where you will land and what you will earn.',
  },
]

const channels = [
  {
    name: 'AI Shishokukai',
    handle: '@aishishokukai',
    href: 'https://www.youtube.com/@aishishokukai',
    desc: 'An explainer channel that actually tries AI tools and reviews their pricing, limits, and usability with a sharp eye.',
  },
  {
    name: 'AI Fukugyo Lab',
    handle: '@aifukugyolab1022',
    href: 'https://www.youtube.com/@aifukugyolab1022',
    desc: 'Factual market reporting plus practical AI-tool explainers for sole proprietors and side businesses. No buy-or-sell judgments — just numbers and sources.',
  },
  {
    name: 'Hoshimiya Yui',
    handle: '@hoshimiya_yui77',
    href: 'https://www.youtube.com/@hoshimiya_yui77',
    desc: "The dedicated channel of finance YouTuber Hoshimiya Yui. Deep dives into sweets, Japanese rock explainers, and latest-news explainers are in production.",
  },
  {
    name: 'Kobetsu no Suuji │ Earnings XBRL',
    handle: '@kobetsu_no_suuji',
    href: 'https://www.youtube.com/@kobetsu_no_suuji',
    desc: 'A channel lining up figures from earnings releases and disclosure documents, with sources. No buy-or-sell judgments — only the presentation of numbers and general notes on how to read them.',
  },
]

const pipeline = [
  { step: 'Script', desc: 'Fact-checked against primary sources, with a search-friendly title and an opening hook designed in' },
  { step: 'Voice', desc: 'Narration generated with TTS, subtitles synced at the mora level' },
  { step: 'Visuals', desc: 'Data visuals that put the numbers center stage, plus B-roll' },
  { step: 'QA gate', desc: 'Machine checks for subtitle phrase-break violations, doubled audio, and silent gaps' },
  { step: 'Publishing', desc: 'Everything from encoding to upload automated on a PC, end to end' },
]

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ---------- Crowdfunding announcement banner (top) ----------
          CAMPFIRE "coming soon" page, launching December 24.
          Do not use wording that suggests support is already open. Details below at #crowdfunding. */}
      <section
        aria-label="Crowdfunding launch announcement"
        className="border-b"
        style={{
          borderColor: 'rgba(255,138,30,0.55)',
          background:
            'linear-gradient(90deg, rgba(86,131,218,0.38) 0%, rgba(86,131,218,0.16) 45%, rgba(255,138,30,0.30) 100%), #0d1526',
        }}
      >
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10 py-5 lg:py-6 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8">
          <div className="flex-1 text-center lg:text-left">
            <p className="mb-2">
              <span className={`${chip} text-[#2a1503] font-semibold`} style={{ background: '#ff8a1e' }}>
                Coming soon
              </span>
            </p>
            <p className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow mb-1">
              Hoshimiya Yui 🌰 crowdfunding launches December 24
            </p>
            <p className={`${body} text-ash`}>
              Favorite the project on CAMPFIRE and you will be notified when it goes public. Support opens at the December 24 launch.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 shrink-0">
            <a
              href="https://camp-fire.jp/projects/1004715/view"
              target="_blank"
              rel="noopener noreferrer"
              className={`${body} ${btnPrimary} inline-block w-full sm:w-auto text-center font-semibold`}
            >
              Favorite it on CAMPFIRE →
            </a>
            <a href="#crowdfunding" className={`${body} ${btnGhost} inline-block w-full sm:w-auto text-center`}>
              Learn more
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden px-5 sm:px-8 lg:px-10 pt-14 sm:pt-16 lg:pt-24 pb-16 lg:pb-28">
        <div
          aria-hidden="true"
          className="aurora pointer-events-none absolute inset-y-0 left-1/2 w-[26%] blur-3xl"
          style={{
            background:
              'linear-gradient(180deg, rgba(86,131,218,0.6) 0%, #ff8964 55%, #ffffff 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="glow-pulse pointer-events-none absolute -bottom-[280px] left-1/2 size-[420px] -translate-x-1/2 rounded-full blur-3xl opacity-60"
          style={{
            background:
              'radial-gradient(circle, rgba(255,170,129,0.55) 0%, rgba(255,218,159,0.3) 45%, transparent 70%)',
          }}
        />
        <div className="relative max-w-[var(--page-max-width)] mx-auto"><div className="grid lg:grid-cols-[1.12fr_0.88fr] lg:gap-16 lg:items-center"><div className="text-center lg:text-left">
          <Reveal>
            <p className={`${body} font-medium text-electric-iris mb-4`}>
              A solo business building a happier life with AI
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="text-display-sm leading-[1.18] tracking-display-sm md:text-display md:leading-[1.08] md:tracking-display font-semibold text-snow mb-6 [text-wrap:balance]">
              A <span className="grad-text">happier everyday</span>, together with AI.
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-subheading leading-subheading tracking-subheading text-ash max-w-2xl mx-auto lg:mx-0 mb-10">
              Streaming, fortune-telling, and making sense of numbers. tagtech is built on four pillars — finance YouTuber Hoshimiya Yui, Eruran, a rankings site for Whowatch, a Japanese live-streaming platform, Kobetsu no Suuji, an information site for earnings XBRL data, and TagDeck, a strategy app for streamers who want to win — and builds products that let AI take on the tedious work so people can win back time for the things they enjoy.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3 mb-12 lg:mb-0">
              <a
                href="https://yui.tagtech.jp/"
                className={`${body} btn-tap rounded-full px-7 py-3 font-semibold text-void transition hover:opacity-90 hover:-translate-y-0.5 w-full sm:w-auto`}
                style={{ background: 'linear-gradient(135deg, #ffffff 0%, #c9d8f5 100%)' }}
              >
                See Hoshimiya Yui🌰 →
              </a>
              <a
                href="https://eruran.tagtech.jp/"
                className={`${body} btn-tap rounded-full px-7 py-3 font-semibold text-[#2a1503] transition hover:opacity-90 hover:-translate-y-0.5 w-full sm:w-auto`}
                style={{ background: 'linear-gradient(135deg, #ffb25e 0%, #ff8a1e 100%)' }}
              >
                See Eruran →
              </a>
              <a href="https://tagdeck.jp/" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                Try TagDeck in 30 seconds →
              </a>
              <a href="#pillars" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                See the pillars
              </a>
            </div>
          </Reveal>
          </div>
          <Reveal delay={400}>
            <div className="stats-panel p-6 sm:p-8 lg:p-10 mt-4 lg:mt-0"><dl className="grid grid-cols-2 gap-x-6 gap-y-8 text-center lg:text-left [text-shadow:0_1px_10px_rgba(0,0,0,0.85)]">
              {stats.map(({ to, suffix, label }) => (
                <div key={label}>
                  <dd className="text-heading leading-heading lg:text-[2.25rem] lg:leading-none font-semibold text-snow">
                    <CountUp to={to} suffix={suffix} />
                  </dd>
                  <dt className="text-caption leading-caption tracking-caption text-ash mt-1">
                    {label}
                  </dt>
                </div>
              ))}
            </dl></div>
          </Reveal></div>
          <div className="mt-12 lg:mt-16 text-center">
            <a href="#yui" className={`${body} text-smoke hover:text-snow transition-colors`}>
              First, Hoshimiya Yui <span className="cue-bounce inline-block">↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Hoshimiya Yui feature ---------- */}
      <section id="yui" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-caption leading-caption tracking-caption font-semibold text-electric-iris text-center lg:text-left mb-3 uppercase">
              Featured
            </p>
            <SectionTitle>
              Hoshimiya Yui🌰 — finance YouTuber
            </SectionTitle>
            <SectionLead>
              Silver twintails and Kansai dialect. She explains market moves, earnings, and economic indicators from their sources and mechanisms, in a way that is easy to follow — and connects them to the numbers of everyday life, down to the price of sweets.
            </SectionLead>
          </Reveal>

          <Reveal delay={80}>
            <article
              className="lift rounded-xl border bg-charcoal-card p-5 sm:p-6 lg:p-10"
              style={{
                borderColor: 'rgba(143,176,236,0.5)',
                background:
                  'linear-gradient(160deg, rgba(86,131,218,0.18) 0%, rgba(86,131,218,0.04) 45%, transparent 75%), #111111',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <h3 className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow">
                  Hoshimiya Yui{' '}
                  <span className="text-ash font-medium">
                    — finance YouTuber
                  </span>
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/25 font-semibold`}>
                  Streaming &amp; videos live
                </span>
              </div>

              {/* The original artwork is shown large, filling a square frame (a 16:9
                  frame would leave bands on the sides and make it look small).
                  On PC the artwork sits on the left with topic cards on the right;
                  on phones the artwork stacks large on top. */}
              <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8 items-stretch">
                <figure
                  className="relative aspect-square w-full overflow-hidden rounded-xl border bg-[#0a1a38]"
                  style={{ borderColor: 'rgba(143,176,236,0.35)' }}
                >
                  {/* Static export, so a plain img instead of next/image (WebP-optimized, artwork unmodified) */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/products/yui-original.webp"
                    alt="Original artwork of Hoshimiya Yui: silver twintails with a headset and a white shirt, against a starry sky with a crescent moon and city lights"
                    width={1080}
                    height={1080}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    draggable={false}
                    className="absolute inset-0 h-full w-full object-contain"
                  />
                </figure>

                <div className="grid gap-4 lg:gap-5 content-between">
                  {yuiTopics.map(({ title, desc }) => (
                    <div
                      key={title}
                      className="rounded-lg border bg-void/40 p-4 lg:p-5"
                      style={{ borderColor: 'rgba(143,176,236,0.35)' }}
                    >
                      <h4 className={`${body} font-semibold text-electric-iris mb-1`}>
                        {title}
                      </h4>
                      <p className="text-caption leading-caption tracking-caption text-ash">
                        {desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <LiteYouTube
                videoId="UKlD_p2_OdY"
                title="Hoshimiya Yui debut video"
                poster="/images/products/yui-original.webp"
                posterFit="contain"
                posterAlt="Original artwork of Hoshimiya Yui, poster for her debut video"
                className="mb-6 lg:mb-8"
                lang="en"
              />

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href="https://yui.tagtech.jp/"
                  className={`${bodyLg} btn-tap rounded-full px-9 py-4 font-semibold text-void text-center transition hover:opacity-90 hover:-translate-y-0.5 w-full sm:w-auto`}
                  style={{ background: 'linear-gradient(135deg, #ffffff 0%, #c9d8f5 100%)' }}
                >
                  Open Hoshimiya Yui&apos;s page →
                </a>
                <div className="flex flex-wrap justify-center sm:justify-start gap-x-5 gap-y-2">
                  <a href="https://x.com/hoshimiya_yui77" className={link}>
                    X →
                  </a>
                  <a href="https://www.youtube.com/@hoshimiya_yui77" className={link}>
                    YouTube →
                  </a>
                  <a href="https://whowatch.tv/profile/t:hoshimiya_yui77" className={link}>
                    Whowatch →
                  </a>
                </div>
              </div>
            </article>
          </Reveal>

          <NextCue href="#eruran" label="Next, Eruran" />
        </div>
      </section>

      {/* ---------- Eruran feature ---------- */}
      <section id="eruran" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-caption leading-caption tracking-caption font-semibold text-[#ffb25e] text-center lg:text-left mb-3 uppercase">
              Featured
            </p>
            <SectionTitle>
              Eruran — see which streams are heating up right now
            </SectionTitle>
            <SectionLead>
              Trending streams, overall rankings, and event-by-event rankings on Whowatch at a glance. Follow your favorite streamers and keep track of where events are heading, all on Eruran.
            </SectionLead>
          </Reveal>

          <Reveal delay={80}>
            <article
              className="lift rounded-xl border bg-charcoal-card p-5 sm:p-6 lg:p-10"
              style={{
                borderColor: 'rgba(255,138,30,0.45)',
                background:
                  'linear-gradient(160deg, rgba(255,138,30,0.14) 0%, rgba(255,138,30,0.03) 45%, transparent 75%), #111111',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <h3 className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow">
                  Eruran{' '}
                  <span className="text-ash font-medium">
                    — a Whowatch rankings site
                  </span>
                </h3>
                <span className={`${chip} text-[#2a1503] font-semibold`} style={{ background: '#ff8a1e' }}>
                  Live
                </span>
              </div>

              <Slideshow slides={eruranSlides} label="Eruran screenshots" className="mb-6 lg:mb-8" lang="en" />

              <div className="grid sm:grid-cols-3 gap-4 lg:gap-5 mb-6 lg:mb-8">
                {eruranTabs.map(({ title, desc }) => (
                  <div
                    key={title}
                    className="rounded-lg border bg-void/40 p-4 lg:p-5"
                    style={{ borderColor: 'rgba(255,138,30,0.35)' }}
                  >
                    <h4 className={`${body} font-semibold text-[#ffb25e] mb-1`}>
                      {title}
                    </h4>
                    <p className="text-caption leading-caption tracking-caption text-ash">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href="https://eruran.tagtech.jp/"
                  className={`${bodyLg} btn-tap rounded-full px-9 py-4 font-semibold text-[#2a1503] text-center transition hover:opacity-90 hover:-translate-y-0.5 w-full sm:w-auto`}
                  style={{ background: 'linear-gradient(135deg, #ffb25e 0%, #ff8a1e 100%)' }}
                >
                  Open Eruran →
                </a>
                <p className="text-caption leading-caption tracking-caption text-smoke text-center sm:text-left">
                  Data sources are credited, and a contact point is provided for removal requests.
                </p>
              </div>
              <div className="mt-6 pt-6 border-t" style={{ borderColor: 'rgba(255,138,30,0.35)' }}>
                <p className={`${body} text-ash mb-3`}>
                  A report summarizing ranking trends and related data for one Fuwatch event and one streamer. Available on BOOTH for ¥2,980, delivered within 48 hours after the target event ends or from a mid-event checkpoint.
                </p>
                <a
                  href="https://tagtech-digital.booth.pm/items/9428787"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${body} font-semibold text-[#ffb25e] underline underline-offset-4 hover:opacity-80`}
                >
                  View the product page on BOOTH →
                </a>
              </div>
            </article>
          </Reveal>

          <NextCue href="#pillars" label="Next, the pillars of tagtech" />
        </div>
      </section>

      {/* ---------- Pillars ---------- */}
      <section id="pillars" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>Pillars</Eyebrow>
            <SectionTitle>
              The pillars of tagtech
            </SectionTitle>
            <SectionLead>
              A finance YouTuber, Whowatch rankings, earnings figures, and the streaming floor itself. tagtech builds on these pillars to support decisions with numbers.
            </SectionLead>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map(({ name, img, imgAlt, imgFit, tagline, status, desc, links }, i) => (
              <Reveal key={name} delay={i * 80}>
                <article className={`${card} h-full flex flex-col`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img}
                    alt={imgAlt}
                    width={1280}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className={`mb-4 aspect-video w-full rounded-lg border border-slate-edge ${
                      imgFit === 'contain' ? 'object-contain bg-[#0a1a38]' : 'object-cover'
                    }`}
                  />
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                      {name}
                    </h3>
                    <span className={`${chip} text-snow bg-electric-iris/20 shrink-0`}>
                      {status}
                    </span>
                  </div>
                  <p className={`${body} font-medium text-electric-iris mb-3`}>
                    {tagline}
                  </p>
                  <p className={`${body} text-ash mb-5`}>
                    {desc}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2">
                    {links.map(({ label, href }) =>
                      href.startsWith('/') ? (
                        <Link key={href} href={href} className={link}>
                          {`${label} →`}
                        </Link>
                      ) : (
                        <a key={href} href={href} className={link}>
                          {`${label} →`}
                        </a>
                      ),
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <NextCue href="#products" label="Next, the products in detail" />
        </div>
      </section>

      {/* ---------- Ticker ---------- */}
      <div aria-hidden="true" className="border-y border-slate-edge bg-void py-3 overflow-hidden">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <div key={n} className="flex shrink-0 items-center gap-8 pr-8">
              {ticker.map((t) => (
                <span key={`${n}-${t}`} className="text-caption leading-caption tracking-caption text-smoke whitespace-nowrap">
                  {t} <span className="text-electric-iris">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- Products ---------- */}
      <section id="products" className="py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>Products</Eyebrow>
            <SectionTitle>
              Products
            </SectionTitle>
            <SectionLead>
              Four products now live, and one in the works. All of them share the same axis: supporting decisions with numbers.
            </SectionLead>
          </Reveal>

          {/* TagDeck */}
          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 lg:p-10`}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow">
                  TagDeck{' '}
                  <span className="text-ash font-medium">
                    — a strategy app for streamers who want to win
                  </span>
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/20`}>Open beta · Free</span>
              </div>
              <p className={`${bodyLg} text-ash mb-6`}>
                TagDeck is a strategy app for streamers who want to win. Cut wasted streaming time, find your path to winning events, strengthen ties with listeners, and improve the profitability of your streaming — TagDeck puts the numbers for all of that in a form you can grasp at a glance while you stream. A 30-second demo that needs no login lets you try the real screens as they are. It works on PC and phone, so during a stream you can check your rank and the cutoff line from your phone.
              </p>
              <Slideshow slides={tagdeckSlides} label="TagDeck screenshots" className="mb-6 lg:mb-8" lang="en" />
              <div className="grid sm:grid-cols-2 gap-4 lg:gap-5 mb-6 lg:mb-8">
                {tagdeckValues.map(({ title, desc }) => (
                  <div key={title} className="rounded-lg border border-slate-edge bg-void/40 p-4 lg:p-5">
                    <h4 className={`${body} font-semibold text-snow mb-1`}>
                      {title}
                    </h4>
                    <p className="text-caption leading-caption tracking-caption text-ash">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-electric-iris/40 bg-electric-iris/10 p-4 lg:p-6 mb-6 lg:mb-8">
                <h4 className={`${body} font-semibold text-snow mb-1`}>
                  Not just for streamers — a public preview for supporting listeners is in beta, too
                </h4>
                <p className={`${body} text-ash`}>
                  A public preview that needs no login is available in beta. You can follow your favorite streamer&apos;s event rank, the cutoff line, and the time remaining, together. A supporter page for listeners, showing progress toward the goal, is also available. On the supporter page you can check your own support record — cumulative points, number of events joined, and title badges — as a support passport, and during an event you can also see the contribution-points ranking (the top five plus your own rank, with no amounts shown). Cross-platform following and stream notifications are also live: you can follow from the supporter page with no sign-up, and a browser notification lets you know when a stream starts (browser permission required; at most one notification per streamer every three hours, up to ten per day). Where notifications are not supported, the “live now” indicator in your follow list keeps you posted. We have also added prize-difficulty estimates with past cutoff benchmarks, a link path from Eruran, automatic display-name fetching on supporter pages, and a step-by-step ID setup guide.
                </p>
                <p className={`${body} mt-3`}>
                  <a href="https://tagdeck.jp/preview" className="text-electric-iris underline underline-offset-4 hover:opacity-80">Open the public preview →</a>
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                  Open TagDeck →
                </a>
                <Link href="/en/tagdeck" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                  Learn more
                </Link>
              </div>
            </article>
          </Reveal>

          {/* Kobetsu no Suuji */}
          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 lg:p-10`}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow">
                  Kobetsu no Suuji{' '}
                  <span className="text-ash font-medium">
                    — an earnings XBRL information site
                  </span>
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/20`}>
                  Live · Free
                </span>
              </div>
              <p className={`${bodyLg} text-ash mb-6`}>
                An information site that organizes XBRL figures from earnings releases and disclosure documents (EDINET and SEC EDGAR) with peer comparisons and charts. For each stock it lines up core metrics, five-year trends, and explainer cards, with the source and formula stated for every figure.
              </p>
              <Slideshow slides={kobetsuSlides} label="Kobetsu no Suuji screenshots" className="mb-6 lg:mb-8" lang="en" />
              <div className="grid sm:grid-cols-2 gap-4 lg:gap-5 mb-6 lg:mb-8">
                {kobetsuFeatures.map(({ title, desc }) => (
                  <div key={title} className="rounded-lg border border-slate-edge bg-void/40 p-4 lg:p-5">
                    <h4 className={`${body} font-semibold text-snow mb-1`}>
                      {title}
                    </h4>
                    <p className="text-caption leading-caption tracking-caption text-ash">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-slate-edge bg-void/40 p-4 lg:p-6 mb-6 lg:mb-8">
                <p className={`${body} text-ash`}>
                  This site organizes disclosed figures and does not recommend investment decisions. It does not deal in buy-or-sell judgments, and shares only the presentation of numbers and general notes on how to read them.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a href="https://kobetsu.tagtech.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                  Open Kobetsu no Suuji →
                </a>
                <a href="https://www.youtube.com/@kobetsu_no_suuji" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                  Watch on YouTube
                </a>
                <a href="https://note.com/hoshimiya_yui77" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                  Read on note
                </a>
              </div>
            </article>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {/* Oborozuki */}
            <Reveal delay={80}>
              <article className={`${card} h-full`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                    Oborozuki <span className="text-ash font-medium">— a fortune-telling site</span>
                  </h3>
                  <span className={`${chip} text-snow bg-electric-iris/20`}>Live</span>
                </div>
                <p className={`${body} text-ash mb-4`}>
                  A site for daily horoscopes for all 12 zodiac signs and tarot readings. Free zodiac horoscopes and tarot draw visitors in, and paid readings (¥2,980) are on sale. The display is easy to read on both PC and phone.
                </p>
                <Slideshow slides={oborozukiSlides} label="Oborozuki screenshots" className="mb-4" lang="en" />
                <a href="https://oborozuki.jp/" className={link}>
                  Open Oborozuki →
                </a>
              </article>
            </Reveal>

            {/* Accounting tool */}
            <Reveal delay={160}>
              <article className={`${card} h-full`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                    Whowatch accounting tool
                  </h3>
                  <span className={`${chip} text-ash bg-ash/12`}>Planned</span>
                </div>
                <p className={`${body} text-ash mb-4`}>
                  An accounting tool built for Whowatch streamers, bringing together a points ledger for streaming income, automatic journal entries, and the figures needed for Japan&apos;s blue-form tax return. It is the next thing to build after TagDeck.
                </p>
                <Link href="/en/contact" className={link}>
                  Interested? Get in touch →
                </Link>
              </article>
            </Reveal>
          </div>

          <NextCue href="#projects" label="Next, the projects running on this foundation" />
        </div>
      </section>

      {/* ---------- Projects ---------- */}
      <section id="projects" className="bg-obsidian-canvas py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>Projects</Eyebrow>
            <SectionTitle>Projects</SectionTitle>
            <SectionLead>
              A place to put the products&apos; technology to the test in real streams and videos.
            </SectionLead>
          </Reveal>

          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 text-center lg:text-left lg:p-10`}><div className="lg:grid lg:grid-cols-[1fr_auto] lg:gap-12 lg:items-center"><div>
              <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-3">
                The finance YouTuber project &ldquo;Hoshimiya Yui&rdquo;
              </h3>
              <p className={`${body} text-ash mb-3`}>
                A streaming project where a silver-twintail AI character chats with comments in Kansai dialect. Her number-one favorite sweet is mont blanc🌰.
              </p>
              <p className={`${body} text-ash mb-6`}>
                Instant reactions to comments and a real live feel are supported by tagtech&apos;s AI support technology. TagDeck&apos;s sound-effect integration is being proven in these streams, too.
              </p>
              </div><div><a href="https://yui.tagtech.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                See Hoshimiya Yui&apos;s page →
              </a></div></div>
            </article>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {channels.map(({ name, handle, href, desc }, i) => (
              <Reveal key={handle} delay={i * 80}>
                <article className={`${card} card-flex h-full`}>
                  <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-1">
                    {name}
                  </h3>
                  <p className="text-caption leading-caption tracking-caption text-electric-iris mb-3">{handle}</p>
                  <p className={`${body} text-ash mb-4`}>
                    {desc}
                  </p>
                  <a href={href} className={`${link} card-link`}>
                    Watch on YouTube →
                  </a>
                </article>
              </Reveal>
            ))}
          </div>

          <NextCue href="#works" label="Next, behind the scenes (works)" />
        </div>
      </section>

      {/* ---------- Works ---------- */}
      <section id="works" className="bg-obsidian-canvas py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>Works</Eyebrow>
            <SectionTitle>Works and production foundation</SectionTitle>
            <SectionLead>
              Only what is already public, introduced through its numbers and mechanisms.
            </SectionLead>
          </Reveal>

          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 lg:p-10`}>
              <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-2">
                Video production pipeline
              </h3>
              <p className={`${body} text-ash mb-6`}>
                Everything from script to publishing is automated, producing Shorts and long-form videos for four channels every day. Quality is held to a &ldquo;never looks cheap&rdquo; standard, guarded by machine QA.
              </p>
              <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
                {pipeline.map(({ step, desc }, i) => (
                  <li key={step} className="relative rounded-lg border border-slate-edge bg-void/40 p-4 lg:p-5">
                    <p className="text-caption leading-caption tracking-caption text-electric-iris font-semibold mb-1">
                      STEP {i + 1}
                    </p>
                    <h4 className={`${body} font-semibold text-snow mb-1`}>
                      {step}
                    </h4>
                    <p className="text-caption leading-caption tracking-caption text-ash">
                      {desc}
                    </p>
                    {i < pipeline.length - 1 && (
                      <span aria-hidden="true" className="hidden lg:block absolute top-1/2 -right-3 text-electric-iris">
                        →
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </article>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            <Reveal delay={80}>
              <article className={`${card} h-full`}>
                <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-2">
                  Streaming and YouTube analytics foundation
                </h3>
                <p className={`${body} text-ash`}>
                  Ranks, cutoff lines, and battle results from Whowatch streams are tallied automatically and turned into a report after each stream. On YouTube, our own four channels and 15 rival channels are measured daily, and the patterns that grow are fed back into the production standard.
                </p>
              </article>
            </Reveal>
            <Reveal delay={160}>
              <article className={`${card} h-full`}>
                <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-2">
                  Streaming support systems
                </h3>
                <p className={`${body} text-ash`}>
                  Systems where donations trigger sound effects and visuals, a breaking-news bot, and comment integration — all built in-house and run in real streams. TagDeck&apos;s features are born from the problems found on this floor.
                </p>
              </article>
            </Reveal>
          </div>

          <Reveal delay={80}>
            <article className={`${card} mt-6`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                  Urakick-dan official site
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/20`}>Live</span>
              </div>
              <p className={`${body} text-ash mb-4`}>
                The official site of the streamer group Urakick-dan. Its 11 members, whose main activity is on Whowatch, came together to liven up Kick, and the site lists their activities, members, and rules. Each member&apos;s live status updates automatically every minute, so you can see at a glance who is streaming right now.
              </p>
              <Slideshow slides={urakickSlides} label="Urakick-dan official site screenshots" className="mb-4" lang="en" />
              <a href="https://urakick.tagtech.jp/" className={link}>
                Open the Urakick-dan official site →
              </a>
            </article>
          </Reveal>

          <NextCue href="#pricing" label="Finally, pricing" />
        </div>
      </section>

      {/* ---------- Pricing ---------- */}
      <section id="pricing" className="py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>Pricing</Eyebrow>
            <SectionTitle>Pricing</SectionTitle>
          </Reveal>
          <Reveal delay={80}>
            <div className={`${card} max-w-2xl lg:max-w-3xl mx-auto text-center lg:p-12`}>
              <p className="text-heading leading-heading font-semibold text-snow mb-2">
                During the open beta, <span className="grad-text">All features free</span>
              </p>
              <p className={`${body} text-ash mb-6`}>
                TagDeck is currently in open beta, with every feature available free of charge. Oborozuki&apos;s zodiac horoscopes and basic tarot are free. The stock pages on Kobetsu no Suuji are published free of charge, too. Once the paid plans take shape, they will be announced on this page.
              </p>
              <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                Try TagDeck free →
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Crowdfunding launching soon ----------
          CAMPFIRE "coming soon" page (confirmed 2026-12-17), launching 2026-12-24.
          Main button goes to the CAMPFIRE project page (favorite for a launch
          notification); the support survey is the secondary button. Before launch,
          do not use wording that suggests support is already open. */}
      <section id="crowdfunding" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>Crowdfunding</Eyebrow>
            <SectionTitle>
              Crowdfunding launches December 24
            </SectionTitle>
          </Reveal>
          <Reveal delay={80}>
            <div className={`${card} max-w-2xl lg:max-w-3xl mx-auto text-center lg:p-12`}>
              <span className={`${chip} text-snow bg-electric-iris/20 mb-4`}>
                Coming soon
              </span>
              <p className={`${body} text-ash mb-6`}>
                Under the theme &ldquo;Completing Hoshimiya Yui and streaming steadily,&rdquo; our CAMPFIRE crowdfunding campaign — with a ¥500,000 base goal (All-or-Nothing) and a ¥5,000,000 stretch goal — starts on Christmas Eve, December 24. The project page is in &ldquo;coming soon&rdquo; status, and there is also a ¥500 pure-support tier. Favorite the project and you will get an email notification when it goes public.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
                <a
                  href="https://camp-fire.jp/projects/1004715/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${body} ${btnPrimary} inline-block w-full sm:w-auto`}
                >
                  Favorite it on CAMPFIRE →
                </a>
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSfXc9hGtVQSKDyfUOenCeJDta2Xlo2yWWIPGgbmwvkKYW0p7Q/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${body} ${btnGhost} inline-block w-full sm:w-auto`}
                >
                  Answer the 1-minute support survey
                </a>
              </div>
              <p className="text-caption leading-caption tracking-caption text-smoke">
                Support opens at the December 24 launch. The start date may change depending on preparations.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="relative overflow-hidden border-t border-slate-edge py-16 sm:py-20 lg:py-28">
        <div
          aria-hidden="true"
          className="glow-pulse pointer-events-none absolute -top-[200px] left-1/2 size-[400px] -translate-x-1/2 rounded-full blur-2xl"
          style={{
            background: 'radial-gradient(circle, rgba(86,131,218,0.5) 0%, transparent 70%)',
          }}
        />
        <div className="relative max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="text-heading leading-heading tracking-heading lg:text-[2rem] lg:leading-[1.2] font-semibold text-snow mb-4">
              First, give TagDeck 30 seconds.
            </h2>
            <p className={`${bodyLg} text-ash max-w-xl mx-auto mb-8`}>
              The demo runs with no sign-up. Experience for yourself what it feels like when streaming decisions become visible in numbers.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 max-w-md sm:max-w-none mx-auto">
              <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                Open the TagDeck demo →
              </a>
              <Link href="/en/contact" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                Contact us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
