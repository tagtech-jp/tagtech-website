import type { Metadata } from 'next'
import Link from 'next/link'
import { Reveal } from '@/components/motion'

export const metadata: Metadata = {
  alternates: { canonical: '/tagdeck/' },
  title: 'TagDeck — ふわっちイベント作戦盤',
  description:
    'TagDeckは、ふわっちのイベントで「あと何pt・どのペースか」が一目で分かる作戦盤。ペース分析・ボーダーライン予測・リスナー貢献・時間帯最適化・ライバル分析・what-if・離脱シグナルまで。オープンベータ無料公開中、30秒デモあり。',
  openGraph: {
    title: 'TagDeck — ふわっちイベント作戦盤',
    description:
      'ふわっちのイベントで「あと何pt・どのペースか」が一目で分かる作戦盤。オープンベータ無料公開中。',
    url: 'https://tagtech.jp/tagdeck/',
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
    'ふわっちイベント作戦盤。目標ポイント・順位・残り時間から「あと何pt・どのペースか」を示し、ペース分析・ボーダーライン予測・リスナー貢献・時間帯最適化・ライバル分析・what-if・離脱シグナルで配信判断を支援します。',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY' },
  publisher: { '@id': 'https://tagtech.jp/#org' },
}

const features = [
  {
    title: '作戦盤',
    desc: '目標ポイント・現在順位・残り時間から「あと何pt・どのペースか」をその場で表示。イベント中の判断を数字で支えます。',
  },
  {
    title: 'ペース分析',
    desc: '時間別のペース推移、ピーク、勢いと、着地シナリオを可視化。今のペースで届くかどうかが分かります。',
  },
  {
    title: 'ボーダーライン追跡',
    desc: '入賞ラインの推移と、終了時点の予測を表示。追うべき差が一目で分かります。',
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
    title: 'what-ifシミュレーション',
    desc: 'ペースと応援者をスライダーで動かして、着地を試算。実際の転換率もあわせて表示します。',
  },
  {
    title: '離脱シグナル',
    desc: '最近応援のない常連を、7日・14日・30日の区分で事実ベースに一覧表示。声かけのきっかけに。',
  },
  {
    title: 'SE自動割り当て連携',
    desc: 'イベントの節目に合わせたSE・演出の割り当てを支援し、配信の盛り上がりづくりを助けます。',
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
    <main className="max-w-[var(--page-max-width)] mx-auto px-4 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <Reveal>
        <div className="mb-20 text-center">
          <p className={`${body} font-medium text-electric-iris mb-3`}><span className="keep"><span className="keep">ふわっちイベント作戦盤</span></span></p>
          <h1 className="text-display-sm leading-display-sm tracking-display-sm font-semibold text-snow mb-4">
            TagDeck
          </h1>
          <p className={`${bodyLg} text-ash max-w-2xl mx-auto mb-8`}>
            <span className="keep">イベントで</span><wbr/><span className="keep">「あと</span><wbr/><span className="keep"><span className="keep"><span className="keep">何pt・どの</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">ペースか」が</span></span></span><wbr/><span className="keep">一目で</span><wbr/><span className="keep">分かる。</span><wbr/><span className="keep"><span className="keep"><span className="keep">目標ポイント・</span></span><wbr/><span className="keep">順位・残り</span></span><wbr/><span className="keep">時間から、</span><wbr/><span className="keep"><span className="keep"><span className="keep">いま取るべき</span></span></span><wbr/><span className="keep">配信判断を</span><wbr/><span className="keep">その</span><wbr/><span className="keep">場で</span><wbr/><span className="keep"><span className="keep"><span className="keep">確認できます。</span></span></span>
          </p>
          <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary}`}>
            30秒デモを開く →
          </a>
          <p className="text-caption leading-caption tracking-caption text-smoke mt-4">
            <span className="keep"><span className="keep">ログイン不要・</span></span><wbr/><span className="keep"><span className="keep">オープンベータ無料公開中</span></span>
          </p>
        </div>
      </Reveal>

      {/* Features */}
      <section className="mb-20" aria-labelledby="features-h">
        <Reveal>
          <h2 id="features-h" className={h2}>できること</h2>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ title, desc }, i) => (
            <Reveal key={title} delay={(i % 3) * 80}>
              <div className={`${card} h-full`}>
                <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>{title}</h3>
                <p className={`${body} text-ash`}>{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* For listeners */}
      <section className="mb-20" aria-labelledby="listeners-h">
        <Reveal>
          <h2 id="listeners-h" className={h2}><span className="keep">応援する</span><wbr/><span className="keep"><span className="keep">リスナー向けの</span></span><wbr/><span className="keep"><span className="keep">公開プレビュー</span></span><wbr/><span className="keep">（準備中）</span></h2>
          <div className={`${card}`}>
            <p className={`${body} text-ash mb-3`}>
              <span className="keep"><span className="keep"><span className="keep">TagDeckは</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">配信者向けの</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">作戦盤ですが、</span></span></span><wbr/><span className="keep">応援する</span><wbr/><span className="keep"><span className="keep"><span className="keep">リスナー向けに、</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">ログイン不要の</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">公開プレビューを</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">準備中です。</span></span></span><wbr/><span className="keep">公開後は、</span><wbr/><span className="keep"><span className="keep"><span className="keep">推し配信者の</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">イベント順位・</span></span><wbr/><span className="keep"><span className="keep">ボーダーライン・</span></span><wbr/><span className="keep">残り</span></span><wbr/><span className="keep">時間を</span><wbr/><span className="keep">一緒に</span><wbr/><span className="keep">追って、</span><wbr/><span className="keep">「あと</span><wbr/><span className="keep">少しで</span><wbr/><span className="keep"><span className="keep"><span className="keep">届く」タイミングに</span></span></span><wbr/><span className="keep">応援を</span><wbr/><span className="keep"><span className="keep"><span className="keep">届けられるように</span></span><wbr/><span className="keep">なります。</span></span><wbr/><span className="keep">目標までの</span><wbr/><span className="keep">進捗が</span><wbr/><span className="keep">分かる</span><wbr/><span className="keep"><span className="keep"><span className="keep">リスナー向け応援ページも</span></span><wbr/><span className="keep">、</span></span><wbr/><span className="keep">次段で</span><wbr/><span className="keep"><span className="keep"><span className="keep">提供予定です。</span></span></span>
            </p>
            <p className={`${body} text-ash`}>
              <span className="keep"><span className="keep"><span className="keep">複数プラットフォームを</span></span></span><wbr/><span className="keep">横断する</span><wbr/><span className="keep">フォローや</span><wbr/><span className="keep"><span className="keep"><span className="keep">配信通知は、</span></span></span><wbr/><span className="keep">今後の</span><wbr/><span className="keep">拡張と</span><wbr/><span className="keep">して</span><wbr/><span className="keep"><span className="keep"><span className="keep">検討中です。</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">公開までは、</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">ログイン不要の</span></span></span><wbr/><span className="keep">30秒デモで</span><wbr/><span className="keep">作戦盤の</span><wbr/><span className="keep">雰囲気を</span><wbr/><span className="keep"><span className="keep"><span className="keep">確かめてみてください。</span></span></span>
            </p>
          </div>
        </Reveal>
      </section>

      {/* Platform */}
      <section className="mb-20" aria-labelledby="platform-h">
        <Reveal>
          <h2 id="platform-h" className={h2}><span className="keep"><span className="keep">対応プラットフォーム</span></span></h2>
          <div className={`${card}`}>
            <p className={`${body} text-ash`}>
              <span className="keep">現在は</span><wbr/><span className="keep">ふわっちに</span><wbr/><span className="keep"><span className="keep"><span className="keep">特化しています。</span></span></span><wbr/><span className="keep">ふわっちの</span><wbr/><span className="keep"><span className="keep"><span className="keep">イベント仕様に</span></span></span><wbr/><span className="keep">合わせて、</span><wbr/><span className="keep"><span className="keep"><span className="keep">順位・ポイント・</span></span><wbr/><span className="keep">残り</span></span><wbr/><span className="keep">時間を</span><wbr/><span className="keep">扱います。</span><wbr/><span className="keep"><span className="keep"><span className="keep">他プラットフォームへ</span></span><wbr/><span className="keep">の</span></span><wbr/><span className="keep">対応は、</span><wbr/><span className="keep">需要を</span><wbr/><span className="keep">見ながら</span><wbr/><span className="keep"><span className="keep"><span className="keep">検討します。</span></span></span>
            </p>
          </div>
        </Reveal>
      </section>

      {/* Pricing */}
      <section aria-labelledby="pricing-h">
        <Reveal>
          <h2 id="pricing-h" className={h2}>料金</h2>
          <div className={`${card} text-center`}>
            <p className="text-heading leading-heading font-semibold text-snow mb-2">
              <span className="keep"><span className="keep"><span className="keep">オープンベータ期間中は</span></span></span><wbr/><span className="keep grad-text">全機能無料</span>
            </p>
            <p className={`${body} text-ash mb-6`}>
              <span className="keep"><span className="keep"><span className="keep">有料プランは</span></span></span><wbr/><span className="keep">内容が</span><wbr/><span className="keep">固まり</span><wbr/><span className="keep">次第、</span><wbr/><span className="keep">この</span><wbr/><span className="keep">ページで</span><wbr/><span className="keep"><span className="keep"><span className="keep">案内します。</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">ベータ期間中の</span></span></span><wbr/><span className="keep">利用に</span><wbr/><span className="keep">料金は</span><wbr/><span className="keep"><span className="keep"><span className="keep">かかりません。</span></span></span>
            </p>
            <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary}`}>
              <span className="keep"><span className="keep">TagDeckを</span></span><wbr/><span className="keep">開く</span><wbr/><span className="keep"> →</span>
            </a>
            <p className={`${body} text-ash mt-6`}>
              ご質問は{' '}
              <Link href="/contact" className="text-electric-iris underline-offset-4 hover:underline">
                <span className="keep"><span className="keep">お問い合わせ</span></span>
              </Link>{' '}
              からどうぞ。
            </p>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
