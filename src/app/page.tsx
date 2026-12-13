import type { Metadata } from 'next'
import Link from 'next/link'
import { loadDefaultJapaneseParser } from 'budoux'
import { Reveal, CountUp } from '@/components/motion'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  title: 'tagtech | AIと一緒に、楽しい毎日を。',
  description:
    'tagtechは、AIと一緒に楽しい毎日を作る個人事業です。ふわっちイベント作戦盤「TagDeck」、決算XBRLの情報サイト「個別の数字」、金融YouTuber「星宮ゆい」を柱に、占いサイト「朧月」とYouTube動画制作を手がけ、AIで面倒を引き受けて楽しい時間を取り戻すプロダクトを作ります。',
}

const budouxParser = loadDefaultJapaneseParser()

/** BudouXで文節分割し、文節境界でのみ改行できる形で描画する。
 *  BudouXが英単語の途中（YouTub/e等）や「」の途中で割る場合は結合し直す。 */
function Seg({ text }: { text: string }) {
  const raw = budouxParser.parse(text)
  const phrases: string[] = []
  for (const phrase of raw) {
    const prev = phrases[phrases.length - 1]
    const splitLatinWord =
      prev !== undefined && /[A-Za-z0-9]$/.test(prev) && /^[A-Za-z0-9]/.test(phrase)
    const openQuote =
      prev !== undefined &&
      (prev.match(/「/g)?.length ?? 0) > (prev.match(/」/g)?.length ?? 0)
    if (splitLatinWord || openQuote) {
      phrases[phrases.length - 1] = prev + phrase
    } else {
      phrases.push(phrase)
    }
  }
  // 長すぎる文節は、モバイルで溢れないよう自然な切れ目（・、助詞）で二次分割する
  const subSplit = (phrase: string): string[] => {
    if (phrase.length <= 10) return [phrase]
    const parts: string[] = []
    let rest = phrase
    while (rest.length > 10) {
      const window = rest.slice(0, 11)
      let cut = Math.max(window.lastIndexOf('・'), window.lastIndexOf('、'))
      if (cut < 2) {
        const m = window.match(/^.*[はがをにのでとへも]/)
        cut = m ? m[0].length - 1 : -1
      }
      if (cut < 2) break
      parts.push(rest.slice(0, cut + 1))
      rest = rest.slice(cut + 1)
    }
    parts.push(rest)
    return parts
  }
  const finalPhrases = phrases.flatMap(subSplit)
  return (
    <>
      {finalPhrases.map((phrase, i) => (
        <span key={i}>
          <span className="keep">{phrase}</span>
          {i < finalPhrases.length - 1 && <wbr />}
        </span>
      ))}
    </>
  )
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'TagDeck',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: 'https://tagdeck.jp',
      description:
        'ふわっちイベント作戦盤。目標ポイント・順位・残り時間から「あと何pt・どのペースか」を一目で示し、ペース分析・ボーダーライン予測・リスナー貢献・ライバル分析までを支援します。',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY' },
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'WebSite',
      name: '個別の数字',
      url: 'https://kobetsu.tagtech.jp',
      description:
        '決算発表と開示書類（EDINET・SEC EDGAR）のXBRL数字を、同業他社との並置とチャートで整理する情報サイト。出典と算式を明記し、投資助言ではなく事実の提示に徹します。',
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'SoftwareApplication',
      name: '朧月',
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'Web',
      url: 'https://oborozuki.jp',
      description: '12星座×今日の運勢ランキング、無料タロット占い、タロット78枚の意味解説を公開する占いサイト。',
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
  { to: 3, suffix: '', label: '公開中のプロダクト' },
  { to: 4, suffix: '', label: 'YouTubeチャンネル' },
  { to: 15, suffix: '', label: '競合チャンネルを日次計測' },
  { to: 30, suffix: '秒', label: 'で試せるTagDeckデモ' },
]

const pillars = [
  {
    name: '個別の数字',
    tagline: '決算XBRLの数字を並べる情報サイト',
    status: '公開中',
    desc: '決算発表と開示書類（EDINET・SEC EDGAR）のXBRL数字を、同業他社との並置とチャートで整理します。出典と算式を明記し、投資助言ではなく事実の提示に徹します。',
    links: [
      { label: 'サイトを見る', href: 'https://kobetsu.tagtech.jp/' },
      { label: 'YouTube', href: 'https://www.youtube.com/@kobetsu_no_suuji' },
      { label: 'note', href: 'https://note.com/hoshimiya_yui77' },
    ],
  },
  {
    name: '星宮ゆい',
    tagline: '金融YouTuber',
    status: 'YouTube公開中・配信準備中',
    desc: '銀髪ツインテールの金融YouTuberが、関西弁でスイーツ・邦楽ロック・最新ニュースを語ります。YouTubeで動画を公開中で、ライブ配信の準備を進めています。',
    links: [
      { label: '星宮ゆいのページ', href: 'https://yui.tagtech.jp/' },
      { label: 'YouTube', href: 'https://www.youtube.com/@hoshimiya_yui77' },
      { label: 'noteで読む🌰', href: 'https://note.com/hoshimiya_yui77' },
    ],
  },
  {
    name: 'TagDeck',
    tagline: 'ふわっちイベント作戦盤',
    status: 'オープンベータ・無料',
    desc: 'イベントの「あと何pt・どのペースか」を一目で示す作戦盤。ペース分析やボーダーライン予測、リスナー貢献の集計まで、配信の判断を数字で支えます。',
    links: [
      { label: 'TagDeckを開く', href: 'https://tagdeck.jp/' },
      { label: '機能の詳細', href: '/tagdeck' },
    ],
  },
]

const kobetsuFeatures = [
  {
    title: '同業並置',
    desc: '営業利益率・ROE・自己資本比率など核指標9件を、同業の中央値・四分位レンジと並べて表示。数値の大小は優劣を示しません。',
  },
  {
    title: '5期推移チャート',
    desc: '売上・利益・キャッシュフローと各指標の通期推移をチャート化。セグメント別の売上・利益率の内訳も見られます。',
  },
  {
    title: '解説カード',
    desc: 'セグメント別利益率、営業CFと純利益の比率、運転資本の回転日数、総還元率を「事実→同業並置→読み方→出典」の形で整理します。',
  },
  {
    title: '出典と算式の明記',
    desc: 'すべての数値に取得元の書類名・提出日・算式を付けます。開示書類の一次情報だけを使い、株価は表示しません。',
  },
]

const ticker = [
  'ふわっちイベント作戦盤',
  'ペース分析',
  'ボーダーライン予測',
  'リスナー貢献の可視化',
  '時間帯最適化',
  'ライバル分析',
  'what-ifシミュレーション',
  '離脱シグナル',
  'SE自動割り当て',
  '決算XBRLの同業並置',
  '5期推移チャート',
  '出典と算式の明記',
  '12星座の運勢ランキング',
  'タロット78枚の意味',
  '金融YouTuber 星宮ゆい',
  '動画制作パイプライン',
]

const tagdeckFeatures = [
  {
    title: '作戦盤',
    desc: '目標ポイント・現在順位・残り時間から「あと何pt・どのペースか」をその場で表示。イベント中の判断を数字で支えます。',
  },
  {
    title: 'ペース＆ボーダー分析',
    desc: '時間別のペース推移、ピーク、勢いと、終了時点のボーダーライン予測。着地シナリオまで見えます。',
  },
  {
    title: 'リスナー貢献',
    desc: '応援してくれたリスナーの貢献度、新規と常連の内訳、集中度、ギフト階層の分布を集計します。',
  },
  {
    title: '時間帯最適化',
    desc: 'JSTの時間帯ごとに配信効率を集計し、伸びやすい時間帯を見つけます。データが少ない場合はその旨を表示します。',
  },
  {
    title: 'ライバル分析',
    desc: '前後5順位のライバルとの差の推移と、逆転の見通しを追えます。',
  },
  {
    title: 'what-if＆離脱シグナル',
    desc: 'ペースと応援者を動かして着地を試算するwhat-ifと、最近応援のない常連を事実ベースで知らせる離脱シグナル。',
  },
]

const channels = [
  {
    name: 'AI試食会',
    handle: '@aishishokukai',
    href: 'https://www.youtube.com/@aishishokukai',
    desc: 'AIツールを実際に触って、料金・制限・使い勝手を辛口で検証する解説チャンネル。',
  },
  {
    name: 'AI副業ラボ',
    handle: '@aifukugyolab1022',
    href: 'https://www.youtube.com/@aifukugyolab1022',
    desc: '市況の事実報道と、個人事業主・副業向けAIツールの実践解説。売買判断はせず、数字と出典で伝えます。',
  },
  {
    name: '星宮ゆい',
    handle: '@hoshimiya_yui77',
    href: 'https://www.youtube.com/@hoshimiya_yui77',
    desc: '金融YouTuber・星宮ゆいの専用チャンネル。スイーツ深掘り、邦楽ロック解説、最新ニュース解説を制作中。',
  },
  {
    name: '個別の数字│決算XBRL',
    handle: '@kobetsu_no_suuji',
    href: 'https://www.youtube.com/@kobetsu_no_suuji',
    desc: '決算発表と開示書類の数字を、出典つきで並べるチャンネル。売買判断はせず、数字の提示と読み方の一般論のみを伝えます。',
  },
]

const pipeline = [
  { step: '台本', desc: '一次情報で裏取りし、検索型タイトルと冒頭フックを設計' },
  { step: '音声', desc: 'TTSでナレーション生成、モーラ単位で字幕と同期' },
  { step: '映像', desc: '数字を主役にしたデータビジュアルとBロールで構成' },
  { step: 'QAゲート', desc: '字幕の文節違反0・音声の二重化・無音区間を機械検査' },
  { step: '投稿', desc: 'PC完結でエンコードからアップロードまで自動化' },
]

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden px-5 sm:px-8 lg:px-10 pt-20 sm:pt-24 lg:pt-32 pb-16 lg:pb-28">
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
              <span className="keep">AIで</span><wbr/><span className="keep">楽しい</span><wbr/><span className="keep">暮らしを</span><wbr/><span className="keep">作る</span><wbr/><span className="keep">個人事業</span>
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="text-display-sm leading-[1.18] tracking-display-sm md:text-display md:leading-[1.08] md:tracking-display font-semibold text-snow mb-6 [text-wrap:balance]">
              <span className="keep">AIと</span><wbr/><span className="keep">一緒に、</span><wbr/><span className="keep grad-text"><span className="keep">楽しい</span><wbr/><span className="keep">毎日を。</span></span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-subheading leading-subheading tracking-subheading text-ash max-w-2xl mx-auto lg:mx-0 mb-10">
              <Seg text="配信も、占いも、数字の整理も。tagtechは、ふわっちイベント作戦盤「TagDeck」、決算XBRLの情報サイト「個別の数字」、金融YouTuber「星宮ゆい」を柱に、AIで面倒を引き受けて、楽しい時間を取り戻すためのプロダクトを作っています。" />
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3 mb-12 lg:mb-0">
              <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                <span className="keep"><span className="keep">TagDeckを</span></span><wbr/><span className="keep">30秒で</span><wbr/><span className="keep">試す →</span>
              </a>
              <a href="https://kobetsu.tagtech.jp/" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                <Seg text="個別の数字を見る" />
              </a>
              <a href="#pillars" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                <Seg text="3つの柱を見る" />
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
            <a href="#pillars" className={`${body} text-smoke hover:text-snow transition-colors`}>
              <Seg text="まず、3つの柱から" /> <span className="cue-bounce inline-block">↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Pillars ---------- */}
      <section id="pillars" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>Pillars</Eyebrow>
            <SectionTitle>
              <Seg text="tagtechの3つの柱" />
            </SectionTitle>
            <SectionLead>
              <Seg text="配信の現場、決算の数字、金融YouTuber。tagtechはこの3つを柱に、判断を数字で支えます。" />
            </SectionLead>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {pillars.map(({ name, tagline, status, desc, links }, i) => (
              <Reveal key={name} delay={i * 80}>
                <article className={`${card} h-full flex flex-col`}>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                      <Seg text={name} />
                    </h3>
                    <span className={`${chip} text-snow bg-electric-iris/20 shrink-0`}>
                      <Seg text={status} />
                    </span>
                  </div>
                  <p className={`${body} font-medium text-electric-iris mb-3`}>
                    <Seg text={tagline} />
                  </p>
                  <p className={`${body} text-ash mb-5`}>
                    <Seg text={desc} />
                  </p>
                  <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2">
                    {links.map(({ label, href }) =>
                      href.startsWith('/') ? (
                        <Link key={href} href={href} className={link}>
                          <Seg text={`${label} →`} />
                        </Link>
                      ) : (
                        <a key={href} href={href} className={link}>
                          <Seg text={`${label} →`} />
                        </a>
                      ),
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <NextCue href="#products" label="次は、プロダクトの詳細" />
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
              <span className="keep">プロダクト</span>
            </SectionTitle>
            <SectionLead>
              <Seg text="公開中の3つと、開発予定の1つ。どれも「判断を数字で支える」が軸です。" />
            </SectionLead>
          </Reveal>

          {/* TagDeck */}
          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 lg:p-10`}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow">
                  <span className="keep">TagDeck</span>{' '}
                  <span className="keep text-ash font-medium"><span className="keep"><span className="keep">— </span><wbr/><span className="keep"><span className="keep">ふわっちイベント作戦盤</span></span></span></span>
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/20`}><span className="keep"><span className="keep">オープンベータ・</span></span><wbr/><span className="keep">無料</span></span>
              </div>
              <p className={`${bodyLg} text-ash mb-6`}>
                <span className="keep">イベントで</span><wbr/><span className="keep">「あと</span><wbr/><span className="keep">何pt・</span><wbr/><span className="keep">どの</span><wbr/><span className="keep"><span className="keep"><span className="keep">ペースか」が</span></span></span><wbr/><span className="keep">一目で</span><wbr/><span className="keep">分かる</span><wbr/><span className="keep">作戦盤。</span><wbr/><span className="keep"><span className="keep"><span className="keep">ログイン不要の</span></span></span><wbr/><span className="keep">30秒デモで、</span><wbr/><span className="keep">実際の</span><wbr/><span className="keep">画面の</span><wbr/><span className="keep">動きを</span><wbr/><span className="keep">そのまま</span><wbr/><span className="keep">試せます。</span><wbr/><Seg text="PC・スマホ対応で、配信中はスマホから順位とボーダーを確認できます。" />
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 mb-6 lg:mb-8">
                {tagdeckFeatures.map(({ title, desc }) => (
                  <div key={title} className="rounded-lg border border-slate-edge bg-void/40 p-4 lg:p-5">
                    <h4 className={`${body} font-semibold text-snow mb-1`}>
                      <Seg text={title} />
                    </h4>
                    <p className="text-caption leading-caption tracking-caption text-ash">
                      <Seg text={desc} />
                    </p>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-electric-iris/40 bg-electric-iris/10 p-4 lg:p-6 mb-6 lg:mb-8">
                <h4 className={`${body} font-semibold text-snow mb-1`}>
                  <span className="keep">配信者だけでなく、</span><wbr/><span className="keep">応援する</span><wbr/><span className="keep">リスナー向けの</span><wbr/><span className="keep">公開プレビューも</span><wbr/><span className="keep">ベータ提供中です</span>
                </h4>
                <p className={`${body} text-ash`}>
                  <span className="keep">ログイン不要の</span><wbr/><span className="keep">公開プレビューを</span><wbr/><span className="keep">ベータ提供中です。</span><wbr/><span className="keep">推し配信者の</span><wbr/><span className="keep">イベント順位・</span><wbr/><span className="keep">ボーダーライン・</span><wbr/><span className="keep">残り</span><wbr/><span className="keep">時間を</span><wbr/><span className="keep">一緒に</span><wbr/><span className="keep">追えます。</span><wbr/><span className="keep">目標までの</span><wbr/><span className="keep">進捗が</span><wbr/><span className="keep">分かる</span><wbr/><span className="keep">リスナー向け応援ページも</span><wbr/><span className="keep">提供中です。</span><wbr/><span className="keep">複数プラットフォームを</span><wbr/><span className="keep">横断する</span><wbr/><span className="keep">フォローや</span><wbr/><span className="keep">通知は、</span><wbr/><span className="keep">今後の</span><wbr/><span className="keep">拡張と</span><wbr/><span className="keep">して</span><wbr/><span className="keep">検討中です。</span>
                </p>
                <p className={`${body} mt-3`}>
                  <a href="https://tagdeck.jp/preview" className="text-electric-iris underline underline-offset-4 hover:opacity-80"><span className="keep">公開プレビューを</span><wbr/><span className="keep">開く</span><wbr/><span className="keep"> →</span></a>
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                  <span className="keep"><span className="keep">TagDeckを</span></span><wbr/><span className="keep">開く</span><wbr/><span className="keep"> →</span>
                </a>
                <Link href="/tagdeck" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                  機能の詳細
                </Link>
              </div>
            </article>
          </Reveal>

          {/* 個別の数字 */}
          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 lg:p-10`}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow">
                  <Seg text="個別の数字" />{' '}
                  <span className="text-ash font-medium">
                    <Seg text="— 決算XBRL情報サイト" />
                  </span>
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/20`}>
                  <Seg text="公開中・無料" />
                </span>
              </div>
              <p className={`${bodyLg} text-ash mb-6`}>
                <Seg text="決算発表と開示書類（EDINET・SEC EDGAR）のXBRL数字を、同業他社との並置とチャートで整理する情報サイトです。銘柄ごとに核指標・5期推移・解説カードを並べ、すべての数値に出典と算式を明記します。" />
              </p>
              <div className="grid sm:grid-cols-2 gap-4 lg:gap-5 mb-6 lg:mb-8">
                {kobetsuFeatures.map(({ title, desc }) => (
                  <div key={title} className="rounded-lg border border-slate-edge bg-void/40 p-4 lg:p-5">
                    <h4 className={`${body} font-semibold text-snow mb-1`}>
                      <Seg text={title} />
                    </h4>
                    <p className="text-caption leading-caption tracking-caption text-ash">
                      <Seg text={desc} />
                    </p>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-slate-edge bg-void/40 p-4 lg:p-6 mb-6 lg:mb-8">
                <p className={`${body} text-ash`}>
                  <Seg text="本サイトは開示数値の整理であり、投資判断の推奨ではありません。売買の判断は扱わず、数字の提示と読み方の一般論のみをお伝えします。" />
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a href="https://kobetsu.tagtech.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                  <Seg text="個別の数字を開く →" />
                </a>
                <a href="https://www.youtube.com/@kobetsu_no_suuji" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                  <Seg text="YouTubeで見る" />
                </a>
                <a href="https://note.com/hoshimiya_yui77" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                  <Seg text="noteを読む" />
                </a>
              </div>
            </article>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {/* 朧月 */}
            <Reveal delay={80}>
              <article className={`${card} h-full`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                    朧月 <span className="text-ash font-medium"><span className="keep">— 占い</span><wbr/><span className="keep">サイト</span></span>
                  </h3>
                  <span className={`${chip} text-snow bg-electric-iris/20`}>公開中</span>
                </div>
                <p className={`${body} text-ash mb-4`}>
                  <span className="keep">12星座×毎日の</span><wbr/><span className="keep">運勢と</span><wbr/><span className="keep"><span className="keep"><span className="keep">タロット占いの</span></span></span><wbr/><span className="keep">サイト。</span><wbr/><span className="keep">無料の</span><wbr/><span className="keep">星座運勢と</span><wbr/><span className="keep">タロットで</span><wbr/><span className="keep">集客し、</span><wbr/><span className="keep">有料鑑定</span><wbr/><span className="keep"><span className="keep"><span className="keep">（¥2,980）を</span></span></span><wbr/><span className="keep">販売中。</span><wbr/><Seg text="PC・スマホどちらでも読みやすい表示に対応しています。" />
                </p>
                <a href="https://oborozuki.jp/" className={link}>
                  <span className="keep">朧月を</span><wbr/><span className="keep">開く</span><wbr/><span className="keep"> →</span>
                </a>
              </article>
            </Reveal>

            {/* 会計ツール */}
            <Reveal delay={160}>
              <article className={`${card} h-full`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                    <span className="keep"><span className="keep">ふわっち会計ツール</span></span>
                  </h3>
                  <span className={`${chip} text-ash bg-ash/12`}>開発予定</span>
                </div>
                <p className={`${body} text-ash mb-4`}>
                  <span className="keep">配信収入の</span><wbr/><span className="keep"><span className="keep"><span className="keep">ポイント台帳、</span></span></span><wbr/><span className="keep">自動仕訳、</span><wbr/><span className="keep">青色申告に</span><wbr/><span className="keep">必要な</span><wbr/><span className="keep">数字出しを</span><wbr/><span className="keep">まとめる、</span><wbr/><span className="keep"><span className="keep"><span className="keep">ふわっち配信者専用の</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">会計ツール。</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">TagDeckの</span></span></span><wbr/><span className="keep">次に</span><wbr/><span className="keep">作ります。</span>
                </p>
                <Link href="/contact" className={link}>
                  <span className="keep">興味が</span><wbr/><span className="keep">ある方は</span><wbr/><span className="keep">こちら →</span>
                </Link>
              </article>
            </Reveal>
          </div>

          <NextCue href="#projects" label="次は、この土台で動くプロジェクト" />
        </div>
      </section>

      {/* ---------- Projects ---------- */}
      <section id="projects" className="bg-obsidian-canvas py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>Projects</Eyebrow>
            <SectionTitle><span className="keep"><span className="keep">プロジェクト</span></span></SectionTitle>
            <SectionLead>
              <span className="keep"><span className="keep"><span className="keep">プロダクトの</span></span></span><wbr/><span className="keep">技術を、</span><wbr/><span className="keep">実際に</span><wbr/><span className="keep">配信と</span><wbr/><span className="keep">動画で</span><wbr/><span className="keep">回して</span><wbr/><span className="keep">検証する</span><wbr/><span className="keep">場です。</span>
            </SectionLead>
          </Reveal>

          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 text-center lg:text-left lg:p-10`}><div className="lg:grid lg:grid-cols-[1fr_auto] lg:gap-12 lg:items-center"><div>
              <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-3">
                <span className="keep"><span className="keep">金融YouTuberプロジェクト</span></span><wbr/><span className="keep"><span className="keep">「星宮ゆい」</span></span>
              </h3>
              <p className={`${body} text-ash mb-3`}>
                <span className="keep"><span className="keep"><span className="keep">銀髪ツインテールの</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">AIキャラクターが</span></span><wbr/><span className="keep">、</span></span><wbr/><span className="keep">関西弁で</span><wbr/><span className="keep"><span className="keep"><span className="keep">コメント雑談を</span></span></span><wbr/><span className="keep">する</span><wbr/><span className="keep"><span className="keep"><span className="keep">配信プロジェクト。</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">推しスイーツ1位は</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">モンブラン🌰</span></span></span>
              </p>
              <p className={`${body} text-ash mb-6`}>
                <span className="keep"><span className="keep"><span className="keep">コメントへの</span></span></span><wbr/><span className="keep">即時反応と</span><wbr/><span className="keep"><span className="keep"><span className="keep">リアルライブ感を、</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">tagtechの</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">AIサポート技術で</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">支えています。</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">TagDeckの</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">SE連携も、</span></span></span><wbr/><span className="keep">この</span><wbr/><span className="keep">配信で</span><wbr/><span className="keep"><span className="keep"><span className="keep">実証中です。</span></span></span>
              </p>
              </div><div><a href="https://yui.tagtech.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                <span className="keep">星宮ゆいの</span><wbr/><span className="keep">ページを</span><wbr/><span className="keep">見る</span><wbr/><span className="keep"> →</span>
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
                    <Seg text={desc} />
                  </p>
                  <a href={href} className={`${link} card-link`}>
                    <span className="keep"><span className="keep">YouTubeで</span></span><wbr/><span className="keep">見る</span><wbr/><span className="keep"> →</span>
                  </a>
                </article>
              </Reveal>
            ))}
          </div>

          <NextCue href="#works" label="次は、制作の裏側（成果物）" />
        </div>
      </section>

      {/* ---------- Works ---------- */}
      <section id="works" className="bg-obsidian-canvas py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>Works</Eyebrow>
            <SectionTitle><span className="keep">成果物・</span><wbr/><span className="keep">制作基盤</span></SectionTitle>
            <SectionLead>
              <span className="keep">公開中の</span><wbr/><span className="keep"><span className="keep"><span className="keep">ものだけを、</span></span></span><wbr/><span className="keep">数字と</span><wbr/><span className="keep">仕組みで</span><wbr/><span className="keep"><span className="keep"><span className="keep">紹介します。</span></span></span>
            </SectionLead>
          </Reveal>

          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 lg:p-10`}>
              <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-2">
                <span className="keep"><span className="keep">動画制作パイプライン</span></span>
              </h3>
              <p className={`${body} text-ash mb-6`}>
                <span className="keep">台本から</span><wbr/><span className="keep">投稿までを</span><wbr/><span className="keep">自動化し、</span><wbr/><span className="keep">4チャンネル分の</span><wbr/><span className="keep"><span className="keep">Shortsと</span></span><wbr/><span className="keep">長尺を</span><wbr/><span className="keep">毎日</span><wbr/><span className="keep"><span className="keep"><span className="keep">制作しています。</span></span></span><wbr/><span className="keep">品質は</span><wbr/><span className="keep"><span className="keep"><span className="keep">「安っぽくならない」を</span></span></span><wbr/><span className="keep">基準に、</span><wbr/><span className="keep">機械QAで</span><wbr/><span className="keep">守ります。</span>
              </p>
              <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
                {pipeline.map(({ step, desc }, i) => (
                  <li key={step} className="relative rounded-lg border border-slate-edge bg-void/40 p-4 lg:p-5">
                    <p className="text-caption leading-caption tracking-caption text-electric-iris font-semibold mb-1">
                      STEP {i + 1}
                    </p>
                    <h4 className={`${body} font-semibold text-snow mb-1`}>
                      <Seg text={step} />
                    </h4>
                    <p className="text-caption leading-caption tracking-caption text-ash">
                      <Seg text={desc} />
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
                  <span className="keep">配信・</span><wbr/><span className="keep"><span className="keep">YouTube分析基盤</span></span>
                </h3>
                <p className={`${body} text-ash`}>
                  <span className="keep"><span className="keep"><span className="keep">ふわっち配信の</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">順位・ボーダー・</span></span><wbr/><span className="keep"><span className="keep">バトル結果を</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">自動集計し、</span></span></span><wbr/><span className="keep">配信後に</span><wbr/><span className="keep"><span className="keep"><span className="keep">レポート化。</span></span></span><wbr/><span className="keep"><span className="keep">YouTubeは</span></span><wbr/><span className="keep"><span className="keep">自チャンネル4つと</span></span><wbr/><span className="keep"><span className="keep"><span className="keep">競合15チャンネルを</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">日次計測し、</span></span></span><wbr/><span className="keep">伸びた</span><wbr/><span className="keep">型を</span><wbr/><span className="keep">制作標準へ</span><wbr/><span className="keep"><span className="keep"><span className="keep">反映します。</span></span></span>
                </p>
              </article>
            </Reveal>
            <Reveal delay={160}>
              <article className={`${card} h-full`}>
                <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-2">
                  <span className="keep">配信支援の</span><wbr/><span className="keep">仕組み</span>
                </h3>
                <p className={`${body} text-ash`}>
                  <span className="keep">投げ銭で</span><wbr/><span className="keep"><span className="keep"><span className="keep">SE・映像が</span></span></span><wbr/><span className="keep">連動する</span><wbr/><span className="keep">仕組み、</span><wbr/><span className="keep"><span className="keep"><span className="keep">ニュース速報bot、</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">コメント連携までを</span></span></span><wbr/><span className="keep">自作し、</span><wbr/><span className="keep">実際の</span><wbr/><span className="keep">配信で</span><wbr/><span className="keep"><span className="keep"><span className="keep">運用しています。</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">TagDeckの</span></span></span><wbr/><span className="keep">機能は、</span><wbr/><span className="keep">この</span><wbr/><span className="keep">現場の</span><wbr/><span className="keep">課題から</span><wbr/><span className="keep"><span className="keep"><span className="keep">生まれています。</span></span></span>
                </p>
              </article>
            </Reveal>
          </div>

          <Reveal delay={80}>
            <article className={`${card} mt-6`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                  <span className="keep">裏キック団 </span><wbr/><span className="keep">公式サイト</span>
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/20`}>公開中</span>
              </div>
              <p className={`${body} text-ash mb-4`}>
                <span className="keep">配信者集団</span><wbr/><span className="keep"><span className="keep"><span className="keep">「裏キック団」の</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">公式サイト。</span></span></span><wbr/><span className="keep">ふわっちを</span><wbr/><span className="keep">主活動と</span><wbr/><span className="keep">する</span><wbr/><span className="keep">11名の</span><wbr/><span className="keep"><span className="keep"><span className="keep">メンバーが、</span></span></span><wbr/><span className="keep">Kickを</span><wbr/><span className="keep">盛り上げる</span><wbr/><span className="keep">ために</span><wbr/><span className="keep">集まった</span><wbr/><span className="keep">集団で、</span><wbr/><span className="keep"><span className="keep">活動内容・</span><wbr/><span className="keep"><span className="keep">メンバー・ルールを</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">掲載しています。</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">各メンバーの</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">ライブステータスは</span></span></span><wbr/><span className="keep">1分ごとに</span><wbr/><span className="keep"><span className="keep"><span className="keep">自動更新され、</span></span></span><wbr/><span className="keep">今誰が</span><wbr/><span className="keep">配信中か</span><wbr/><span className="keep">一目で</span><wbr/><span className="keep"><span className="keep"><span className="keep">分かります。</span></span></span>
              </p>
              <a href="https://urakick.tagtech.jp/" className={link}>
                <span className="keep">裏キック団 </span><wbr/><span className="keep"><span className="keep">公式サイトを</span></span><wbr/><span className="keep">開く</span><wbr/><span className="keep"> →</span>
              </a>
            </article>
          </Reveal>

          <NextCue href="#pricing" label="最後に、料金の話" />
        </div>
      </section>

      {/* ---------- Pricing ---------- */}
      <section id="pricing" className="py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>Pricing</Eyebrow>
            <SectionTitle>料金</SectionTitle>
          </Reveal>
          <Reveal delay={80}>
            <div className={`${card} max-w-2xl lg:max-w-3xl mx-auto text-center lg:p-12`}>
              <p className="text-heading leading-heading font-semibold text-snow mb-2">
                <span className="keep"><span className="keep"><span className="keep">オープンベータ期間中は</span></span></span><wbr/><span className="keep grad-text">全機能無料</span>
              </p>
              <p className={`${body} text-ash mb-6`}>
                <span className="keep"><span className="keep"><span className="keep">TagDeckは</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">現在オープンベータで</span></span><wbr/><span className="keep">、</span></span><wbr/><span className="keep">すべての</span><wbr/><span className="keep">機能を</span><wbr/><span className="keep">無料で</span><wbr/><span className="keep"><span className="keep"><span className="keep">公開しています。</span></span></span><wbr/><span className="keep">朧月の</span><wbr/><span className="keep">星座運勢と</span><wbr/><span className="keep"><span className="keep"><span className="keep">基本タロットは</span></span></span><wbr/><span className="keep">無料です。</span><wbr/><Seg text="個別の数字の銘柄ページも無料で公開しています。" /><wbr/><span className="keep"><span className="keep"><span className="keep">有料プランは</span></span></span><wbr/><span className="keep">内容が</span><wbr/><span className="keep">固まり</span><wbr/><span className="keep">次第、</span><wbr/><span className="keep">この</span><wbr/><span className="keep">ページで</span><wbr/><span className="keep"><span className="keep"><span className="keep">案内します。</span></span></span>
              </p>
              <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                <span className="keep">無料で</span><wbr/><span className="keep"><span className="keep">TagDeckを</span></span><wbr/><span className="keep">試す →</span>
              </a>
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
              <span className="keep">まずは</span><wbr/><span className="keep">30秒、</span><wbr/><span className="keep">作戦盤を</span><wbr/><span className="keep"><span className="keep"><span className="keep">触ってみてください。</span></span></span>
            </h2>
            <p className={`${bodyLg} text-ash max-w-xl mx-auto mb-8`}>
              <span className="keep">登録なしで</span><wbr/><span className="keep">デモが</span><wbr/><span className="keep">動きます。</span><wbr/><span className="keep">配信の</span><wbr/><span className="keep">判断が</span><wbr/><span className="keep">数字で</span><wbr/><span className="keep">見える</span><wbr/><span className="keep">感覚を、</span><wbr/><span className="keep">そのまま</span><wbr/><span className="keep"><span className="keep"><span className="keep">体験できます。</span></span></span>
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 max-w-md sm:max-w-none mx-auto">
              <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                <span className="keep"><span className="keep">TagDeckの</span></span><wbr/><span className="keep">デモを</span><wbr/><span className="keep">開く</span><wbr/><span className="keep"> →</span>
              </a>
              <Link href="/contact" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                <span className="keep"><span className="keep">お問い合わせ</span></span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
