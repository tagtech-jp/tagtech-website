import type { Metadata } from 'next'
import Link from 'next/link'
import { Reveal, CountUp } from '@/components/motion'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  title: 'tagtech | 配信者・個人事業主のためのAI事業',
  description:
    'tagtechは、ふわっちイベント作戦盤「TagDeck」、占いサイト「朧月」、AI配信者「星宮ゆい」、YouTube動画制作、個人事業主向けAI相談を手がける個人事業です。配信の判断を、数字で支えます。',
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
const card = 'lift bg-charcoal-card border border-slate-edge rounded-xl p-6'
const chip =
  'inline-block rounded-full px-[10px] py-1 text-caption leading-caption tracking-caption font-medium'
const link = `${body} text-electric-iris underline-offset-4 hover:underline`
const btnPrimary =
  'inline-block rounded-full bg-snow px-6 py-3 font-medium text-void transition hover:opacity-90 hover:-translate-y-0.5'
const btnGhost =
  'inline-block rounded-full border border-slate-edge px-6 py-3 font-medium text-snow transition hover:border-electric-iris hover:-translate-y-0.5'

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-caption leading-caption tracking-caption font-semibold text-electric-iris text-center mb-3 uppercase">
      {children}
    </p>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-heading leading-heading tracking-heading font-semibold text-center text-snow mb-4">
      {children}
    </h2>
  )
}

function SectionLead({ children }: { children: React.ReactNode }) {
  return <p className={`${bodyLg} text-ash text-center max-w-2xl mx-auto mb-12`}>{children}</p>
}

function NextCue({ href, label }: { href: string; label: string }) {
  return (
    <div className="text-center mt-14">
      <a href={href} className={`${body} text-smoke hover:text-snow transition-colors`}>
        {label} <span className="cue-bounce inline-block">↓</span>
      </a>
    </div>
  )
}

const stats = [
  { to: 2, suffix: '', label: '公開中のプロダクト' },
  { to: 3, suffix: '', label: 'YouTubeチャンネル' },
  { to: 15, suffix: '', label: '競合チャンネルを日次計測' },
  { to: 30, suffix: '秒', label: 'で試せるTagDeckデモ' },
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
  '12星座の運勢ランキング',
  'タロット78枚の意味',
  'AI配信者 星宮ゆい',
  '動画制作パイプライン',
  '個人事業主向けAI相談',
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
    desc: 'AI配信者・星宮ゆいの専用チャンネル。スイーツ深掘り、邦楽ロック解説、最新ニュース解説を制作中。',
  },
]

const menus = [
  {
    name: 'Light',
    price: '¥3,000',
    detail: '45分セッション',
    desc: 'AI活用の相談をまず試したい人向け。',
  },
  {
    name: 'Standard',
    price: '¥5,000',
    detail: '60分＋レポート',
    desc: '業務の棚卸しから導入手順まで、レポート付きで。',
  },
  {
    name: 'Premium',
    price: '¥10,000',
    detail: '90分＋1週間DM',
    desc: '導入の伴走まで。セッション後1週間のDM相談付き。',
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
      <section className="relative overflow-hidden px-4 pt-28 pb-20">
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
        <div className="relative max-w-[var(--page-max-width)] mx-auto text-center">
          <Reveal>
            <p className={`${body} font-medium text-electric-iris mb-4`}>
              <span className="keep">配信者・個人事業主のための</span>
              <span className="keep">AI事業</span>
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="text-display-sm leading-display-sm tracking-display-sm md:text-display md:leading-display md:tracking-display font-semibold text-snow mb-6">
              <span className="keep">配信の判断を、</span>
              <span className="keep grad-text">数字で支える。</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-subheading leading-subheading tracking-subheading text-ash max-w-2xl mx-auto mb-10">
              <span className="keep">tagtechは、</span>
              <span className="keep">ふわっちイベント作戦盤「TagDeck」を中心に、</span>
              <span className="keep">占いサイト「朧月」、</span>
              <span className="keep">AI配信者「星宮ゆい」、</span>
              <span className="keep">YouTube動画制作、</span>
              <span className="keep">個人事業主向けAI相談までを</span>
              <span className="keep">一人で回す個人事業です。</span>
              <span className="keep">感覚ではなく、</span>
              <span className="keep">実測と数字で作ります。</span>
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="flex flex-wrap justify-center gap-3 mb-16">
              <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary}`}>
                TagDeckを30秒で試す →
              </a>
              <a href="#products" className={`${body} ${btnGhost}`}>
                プロダクトを見る
              </a>
            </div>
          </Reveal>
          <Reveal delay={400}>
            <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto [text-shadow:0_1px_10px_rgba(0,0,0,0.85)]">
              {stats.map(({ to, suffix, label }) => (
                <div key={label}>
                  <dd className="text-heading leading-heading font-semibold text-snow">
                    <CountUp to={to} suffix={suffix} />
                  </dd>
                  <dt className="text-caption leading-caption tracking-caption text-ash mt-1">
                    {label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
          <div className="mt-14">
            <a href="#products" className={`${body} text-smoke hover:text-snow transition-colors`}>
              まずプロダクトから <span className="cue-bounce inline-block">↓</span>
            </a>
          </div>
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
      <section id="products" className="py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-4">
          <Reveal>
            <Eyebrow>Products</Eyebrow>
            <SectionTitle>
              <span className="keep">プロダクト</span>
            </SectionTitle>
            <SectionLead>
              <span className="keep">公開中の2つと、</span>
              <span className="keep">開発予定の1つ。</span>
              <span className="keep">どれも「判断を数字で支える」が軸です。</span>
            </SectionLead>
          </Reveal>

          {/* TagDeck */}
          <Reveal>
            <article className={`${card} mb-6`}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow">
                  <span className="keep">TagDeck</span>{' '}
                  <span className="keep text-ash font-medium">— ふわっちイベント作戦盤</span>
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/20`}>オープンベータ・無料</span>
              </div>
              <p className={`${bodyLg} text-ash mb-6`}>
                <span className="keep">イベントで</span>
                <span className="keep">「あと何pt・</span>
                <span className="keep">どのペースか」が</span>
                <span className="keep">一目で分かる作戦盤。</span>
                <span className="keep">ログイン不要の</span>
                <span className="keep">30秒デモで、</span>
                <span className="keep">実際の画面の動きを</span>
                <span className="keep">そのまま試せます。</span>
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {tagdeckFeatures.map(({ title, desc }) => (
                  <div key={title} className="rounded-lg border border-slate-edge bg-void/40 p-4">
                    <h4 className={`${body} font-semibold text-snow mb-1`}>{title}</h4>
                    <p className="text-caption leading-caption tracking-caption text-ash">{desc}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-electric-iris/40 bg-electric-iris/10 p-4 mb-6">
                <h4 className={`${body} font-semibold text-snow mb-1`}>
                  配信者だけでなく、応援するリスナー向けの公開プレビューも準備中です
                </h4>
                <p className={`${body} text-ash`}>
                  <span className="keep">ログイン不要の公開プレビューで、</span>
                  <span className="keep">推し配信者の</span>
                  <span className="keep">イベント順位・</span>
                  <span className="keep">ボーダーライン・</span>
                  <span className="keep">残り時間を</span>
                  <span className="keep">一緒に追えるよう、</span>
                  <span className="keep">現在開発中です（近日公開）。</span>
                  <span className="keep">目標までの進捗が分かる</span>
                  <span className="keep">リスナー向け応援ページも、</span>
                  <span className="keep">次段で提供予定です。</span>
                  <span className="keep">複数プラットフォームを</span>
                  <span className="keep">横断するフォローや</span>
                  <span className="keep">通知は、</span>
                  <span className="keep">今後の拡張として</span>
                  <span className="keep">検討中です。</span>
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary}`}>
                  TagDeckを開く →
                </a>
                <Link href="/tagdeck" className={`${body} ${btnGhost}`}>
                  機能の詳細
                </Link>
              </div>
            </article>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {/* 朧月 */}
            <Reveal delay={80}>
              <article className={`${card} h-full`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                    朧月 <span className="text-ash font-medium">— 占いサイト</span>
                  </h3>
                  <span className={`${chip} text-snow bg-electric-iris/20`}>公開中</span>
                </div>
                <p className={`${body} text-ash mb-4`}>
                  <span className="keep">12星座×毎日の運勢とタロット占いのサイト。</span>
                  <span className="keep">無料の星座運勢とタロットで集客し、</span>
                  <span className="keep">有料鑑定（¥2,980）を販売中。</span>
                </p>
                <a href="https://oborozuki.jp/" className={link}>
                  朧月を開く →
                </a>
              </article>
            </Reveal>

            {/* 会計ツール */}
            <Reveal delay={160}>
              <article className={`${card} h-full`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                    ふわっち会計ツール
                  </h3>
                  <span className={`${chip} text-ash bg-ash/12`}>開発予定</span>
                </div>
                <p className={`${body} text-ash mb-4`}>
                  <span className="keep">配信収入のポイント台帳、</span>
                  <span className="keep">自動仕訳、</span>
                  <span className="keep">青色申告に必要な数字出しをまとめる、</span>
                  <span className="keep">ふわっち配信者専用の会計ツール。</span>
                  <span className="keep">TagDeckの次に作ります。</span>
                </p>
                <Link href="/contact" className={link}>
                  興味がある方はこちら →
                </Link>
              </article>
            </Reveal>
          </div>

          <NextCue href="#projects" label="次は、この土台で動くプロジェクト" />
        </div>
      </section>

      {/* ---------- Projects ---------- */}
      <section id="projects" className="bg-obsidian-canvas py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-4">
          <Reveal>
            <Eyebrow>Projects</Eyebrow>
            <SectionTitle>プロジェクト</SectionTitle>
            <SectionLead>
              <span className="keep">プロダクトの技術を、</span>
              <span className="keep">実際に配信と動画で回して検証する場です。</span>
            </SectionLead>
          </Reveal>

          <Reveal>
            <article className={`${card} mb-6 text-center`}>
              <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-3">
                AI配信者プロジェクト「星宮ゆい」
              </h3>
              <p className={`${body} text-ash mb-3`}>
                <span className="keep">銀髪ツインテールのAIキャラクターが、</span>
                <span className="keep">関西弁でコメント雑談をする配信プロジェクト。</span>
                <span className="keep">推しスイーツ1位はモンブラン🌰</span>
              </p>
              <p className={`${body} text-ash mb-6`}>
                <span className="keep">コメントへの即時反応とリアルライブ感を、</span>
                <span className="keep">tagtechのAIサポート技術で支えています。</span>
                <span className="keep">TagDeckのSE連携も、</span>
                <span className="keep">この配信で実証中です。</span>
              </p>
              <a href="https://yui.tagtech.jp/" className={`${body} ${btnPrimary}`}>
                星宮ゆいのページを見る →
              </a>
            </article>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {channels.map(({ name, handle, href, desc }, i) => (
              <Reveal key={handle} delay={i * 80}>
                <article className={`${card} h-full`}>
                  <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-1">
                    {name}
                  </h3>
                  <p className="text-caption leading-caption tracking-caption text-electric-iris mb-3">{handle}</p>
                  <p className={`${body} text-ash mb-4`}>{desc}</p>
                  <a href={href} className={link}>
                    YouTubeで見る →
                  </a>
                </article>
              </Reveal>
            ))}
          </div>

          <NextCue href="#service" label="次は、個人事業主向けのAI相談" />
        </div>
      </section>

      {/* ---------- Service ---------- */}
      <section id="service" className="py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-4">
          <Reveal>
            <Eyebrow>Service</Eyebrow>
            <SectionTitle>個人事業主向けAI相談</SectionTitle>
            <SectionLead>
              <span className="keep">配信と動画制作で実証してきたAI活用を、</span>
              <span className="keep">個人事業主の業務にも。</span>
              <span className="keep">まずはセッション形式で、</span>
              <span className="keep">小さく始められます。</span>
            </SectionLead>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {menus.map(({ name, price, detail, desc }, i) => (
              <Reveal key={name} delay={i * 80}>
                <article className={`${card} h-full text-center`}>
                  <h3 className={`${body} font-semibold text-snow mb-2`}>{name}</h3>
                  <p className="text-heading leading-heading font-semibold text-snow mb-1">{price}</p>
                  <p className="text-caption leading-caption tracking-caption text-electric-iris mb-3">{detail}</p>
                  <p className={`${body} text-ash`}>{desc}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="text-center">
              <a href="https://note.com/erupi1022/n/n0aaf590f2d2d" className={`${body} ${btnPrimary}`}>
                募集ページで詳細を見る →
              </a>
              <p className="text-caption leading-caption tracking-caption text-smoke mt-4">
                <span className="keep">申込は募集ページから。</span>
                <span className="keep">月あたりの受付枠には上限があります。</span>
              </p>
            </div>
          </Reveal>

          <NextCue href="#works" label="次は、制作の裏側（成果物）" />
        </div>
      </section>

      {/* ---------- Works ---------- */}
      <section id="works" className="bg-obsidian-canvas py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-4">
          <Reveal>
            <Eyebrow>Works</Eyebrow>
            <SectionTitle>成果物・制作基盤</SectionTitle>
            <SectionLead>
              <span className="keep">公開中のものだけを、</span>
              <span className="keep">数字と仕組みで紹介します。</span>
            </SectionLead>
          </Reveal>

          <Reveal>
            <article className={`${card} mb-6`}>
              <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-2">
                動画制作パイプライン
              </h3>
              <p className={`${body} text-ash mb-6`}>
                <span className="keep">台本から投稿までを自動化し、</span>
                <span className="keep">3チャンネル分のShortsと長尺を毎日制作。</span>
                <span className="keep">品質は「安っぽくならない」を基準に、</span>
                <span className="keep">機械QAで守ります。</span>
              </p>
              <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {pipeline.map(({ step, desc }, i) => (
                  <li key={step} className="relative rounded-lg border border-slate-edge bg-void/40 p-4">
                    <p className="text-caption leading-caption tracking-caption text-electric-iris font-semibold mb-1">
                      STEP {i + 1}
                    </p>
                    <h4 className={`${body} font-semibold text-snow mb-1`}>{step}</h4>
                    <p className="text-caption leading-caption tracking-caption text-ash">{desc}</p>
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

          <div className="grid md:grid-cols-2 gap-6">
            <Reveal delay={80}>
              <article className={`${card} h-full`}>
                <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-2">
                  配信・YouTube分析基盤
                </h3>
                <p className={`${body} text-ash`}>
                  <span className="keep">ふわっち配信の順位・ボーダー・バトル結果を自動集計し、</span>
                  <span className="keep">配信後にレポート化。</span>
                  <span className="keep">YouTubeは自チャンネル3つと競合15チャンネルを日次計測し、</span>
                  <span className="keep">伸びた型を制作標準へ反映します。</span>
                </p>
              </article>
            </Reveal>
            <Reveal delay={160}>
              <article className={`${card} h-full`}>
                <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-2">
                  配信支援の仕組み
                </h3>
                <p className={`${body} text-ash`}>
                  <span className="keep">投げ銭でSE・映像が連動する仕組み、</span>
                  <span className="keep">ニュース速報bot、</span>
                  <span className="keep">コメント連携までを自作し、</span>
                  <span className="keep">実際の配信で運用しています。</span>
                  <span className="keep">TagDeckの機能は、</span>
                  <span className="keep">この現場の課題から生まれています。</span>
                </p>
              </article>
            </Reveal>
          </div>

          <Reveal delay={80}>
            <article className={`${card} mt-6`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                  裏キック団 公式サイト
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/20`}>公開中</span>
              </div>
              <p className={`${body} text-ash mb-4`}>
                <span className="keep">配信者集団「裏キック団」の公式サイト。</span>
                <span className="keep">ふわっちを主活動とする11名のメンバーが、</span>
                <span className="keep">Kickを盛り上げるために集まった集団で、</span>
                <span className="keep">活動内容・メンバー・ルールを掲載しています。</span>
                <span className="keep">各メンバーの</span>
                <span className="keep">ライブステータスは</span>
                <span className="keep">1分ごとに自動更新され、</span>
                <span className="keep">今誰が配信中か</span>
                <span className="keep">一目で分かります。</span>
              </p>
              <a href="https://urakick.vercel.app/" className={link}>
                裏キック団 公式サイトを開く →
              </a>
            </article>
          </Reveal>

          <NextCue href="#pricing" label="最後に、料金の話" />
        </div>
      </section>

      {/* ---------- Pricing ---------- */}
      <section id="pricing" className="py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-4">
          <Reveal>
            <Eyebrow>Pricing</Eyebrow>
            <SectionTitle>料金</SectionTitle>
          </Reveal>
          <Reveal delay={80}>
            <div className={`${card} max-w-2xl mx-auto text-center`}>
              <p className="text-heading leading-heading font-semibold text-snow mb-2">
                <span className="keep">オープンベータ期間中は</span>
                <span className="keep grad-text">全機能無料</span>
              </p>
              <p className={`${body} text-ash mb-6`}>
                <span className="keep">TagDeckは現在オープンベータで、</span>
                <span className="keep">すべての機能を無料で公開しています。</span>
                <span className="keep">朧月の星座運勢と基本タロットは無料です。</span>
                <span className="keep">有料プランは内容が固まり次第、</span>
                <span className="keep">このページで案内します。</span>
              </p>
              <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary}`}>
                無料でTagDeckを試す →
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="relative overflow-hidden border-t border-slate-edge py-24">
        <div
          aria-hidden="true"
          className="glow-pulse pointer-events-none absolute -top-[200px] left-1/2 size-[400px] -translate-x-1/2 rounded-full blur-2xl"
          style={{
            background: 'radial-gradient(circle, rgba(86,131,218,0.5) 0%, transparent 70%)',
          }}
        />
        <div className="relative max-w-[var(--page-max-width)] mx-auto px-4 text-center">
          <Reveal>
            <h2 className="text-heading leading-heading tracking-heading font-semibold text-snow mb-4">
              <span className="keep">まずは30秒、</span>
              <span className="keep">作戦盤を触ってみてください。</span>
            </h2>
            <p className={`${bodyLg} text-ash max-w-xl mx-auto mb-8`}>
              <span className="keep">登録なしでデモが動きます。</span>
              <span className="keep">配信の判断が数字で見える感覚を、</span>
              <span className="keep">そのまま体験できます。</span>
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary}`}>
                TagDeckのデモを開く →
              </a>
              <Link href="/contact" className={`${body} ${btnGhost}`}>
                お問い合わせ
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
