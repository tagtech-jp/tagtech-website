import type { Metadata } from 'next'
import Link from 'next/link'
import { loadDefaultJapaneseParser } from 'budoux'
import { Reveal } from '@/components/motion'

export const metadata: Metadata = {
  alternates: {
    canonical: '/tagdeck/',
    languages: { ja: '/tagdeck/', en: '/en/tagdeck/', zh: '/zh/tagdeck/', 'zh-tw': '/zh-tw/tagdeck/', ko: '/ko/tagdeck/', 'x-default': '/tagdeck/' },
  },
  title: 'TagDeck — 配信で勝ちたい人のための戦略アプリ',
  description:
    'TagDeckは、配信で勝ちたい人のための戦略アプリ。無駄な配信時間を減らし、イベントの勝ち筋を把握し、リスナーとの関係を強化し、配信活動の収益性を改善します。オープンベータ無料公開中、30秒デモあり。',
  openGraph: {
    title: 'TagDeck — 配信で勝ちたい人のための戦略アプリ',
    description:
      '配信で勝ちたい人のための戦略アプリ。オープンベータ無料公開中。',
    url: 'https://tagtech.jp/tagdeck/',
  },
}

const budouxParser = loadDefaultJapaneseParser()

/** BudouXで文節分割し、文節境界でのみ改行できる形で描画する（トップページと同仕様）。 */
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
    const auxSplit =
      prev !== undefined &&
      (/^(して|し|します|ため|ために|こと|もの|よう|とき|ところ)/.test(phrase) ||
        /その$/.test(prev) ||
        /^[）。、」]/.test(phrase))
    if (splitLatinWord || openQuote || auxSplit) {
      phrases[phrases.length - 1] = prev + phrase
    } else {
      phrases.push(phrase)
    }
  }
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
      while (cut + 1 < rest.length && /[）。、」]/.test(rest[cut + 1])) cut += 1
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
  '@type': 'SoftwareApplication',
  name: 'TagDeck',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: 'https://tagdeck.jp',
  description:
    '配信で勝ちたい人のための戦略アプリ。無駄な配信時間を減らし、イベントの勝ち筋を把握し、リスナーとの関係を強化し、配信活動の収益性を改善するための数字を、配信中に一目で分かる形にします。オープンベータ無料公開中。',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY' },
  publisher: { '@id': 'https://tagtech.jp/#org' },
}

const values = [
  {
    title: '無駄な配信時間を減らす',
    desc: '時間帯ごとの配信効率を集計し、伸びやすい時間に配信を絞れます。データが少ない場合はその旨を表示します。',
  },
  {
    title: 'イベントの勝ち筋を把握する',
    desc: '順位・ボーダーライン・残り時間と着地予測、ライバルとの差から、いま何をすべきかが分かります。',
  },
  {
    title: 'リスナーとの関係を強化する',
    desc: '応援してくれた人の貢献と、最近応援のない常連が見えて、声かけのきっかけになります。リスナー側にも応援の記録が残り、関係が積み重なります。',
  },
  {
    title: '配信活動の収益性を改善する',
    desc: 'ペースと応援者を動かすwhat-if試算で、着地と収益の見通しを立てられます。',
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
            <Seg text="配信で勝ちたい人のための戦略アプリ" />
          </p>
          <h1 className="text-display-sm leading-[1.15] tracking-display-sm lg:text-[3.25rem] lg:leading-[1.05] font-semibold text-snow mb-4">
            TagDeck
          </h1>
          <p className={`${bodyLg} text-ash max-w-2xl mx-auto mb-8`}>
            <Seg text="無駄な配信時間を減らし、イベントの勝ち筋を把握し、リスナーとの関係を強め、配信の収益性を改善する。そのための数字を、配信中に一目で分かる形にします。PC・スマホ対応で、配信中はスマホから順位とボーダーを確認できます。" />
          </p>
          <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary}`}>
            30秒デモを開く →
          </a>
          <p className="text-caption leading-caption tracking-caption text-smoke mt-4">
            <span className="keep"><span className="keep">ログイン不要・</span></span><wbr/><span className="keep"><span className="keep">オープンベータ無料公開中</span></span>
          </p>
        </div>
      </Reveal>

      {/* Values */}
      <section className="mb-20" aria-labelledby="values-h">
        <Reveal>
          <h2 id="values-h" className={h2}>
            <Seg text="勝ちたい配信者のための、4つの価値" />
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-5">
          {values.map(({ title, desc }, i) => (
            <Reveal key={title} delay={(i % 2) * 80}>
              <div className={`${card} h-full`}>
                <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>
                  <Seg text={title} />
                </h3>
                <p className={`${body} text-ash`}>
                  <Seg text={desc} />
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* For listeners */}
      <section className="mb-20" aria-labelledby="listeners-h">
        <Reveal>
          <h2 id="listeners-h" className={h2}><span className="keep">応援する</span><wbr/><span className="keep">リスナー向けの</span><wbr/><span className="keep">公開プレビュー</span><wbr/><span className="keep">（ベータ提供中）</span></h2>
          <div className={`${card}`}>
            <p className={`${body} text-ash mb-3`}>
              <Seg text="TagDeckは配信で勝ちたい人のための戦略アプリですが、応援するリスナー向けに、ログイン不要の公開プレビューをベータ提供中です。推し配信者のイベント順位・ボーダーライン・残り時間を一緒に追って、「あと少しで届く」タイミングに応援を届けられます。目標までの進捗が分かるリスナー向け応援ページも提供中です。応援ページでは、自分の応援の記録（累計ポイント・参加イベント数・称号バッジ）を応援パスポートとして確認でき、イベント中は貢献ptランキング（上位5件と本人の順位、金額表示なし）も見られます。" />
            </p>
            <p className={`${body} text-ash`}>
              <Seg text="複数プラットフォームを横断するフォローと配信通知も提供中です。応援ページから登録不要でフォローでき、配信が始まるとブラウザの通知でお知らせします（通知にはブラウザの許可が必要です。同一配信者からの通知は3時間に最大1通、1日最大10通まで）。通知に対応していない環境では、フォロー一覧の『配信中』表示で確認できます。" />
            </p>
            <div className="mt-4">
              <a href="https://tagdeck.jp/preview" className={`${body} ${btnPrimary}`}>
                <span className="keep">公開プレビューを</span><wbr/><span className="keep">開く</span><wbr/><span className="keep"> →</span>
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Platform */}
      <section className="mb-20" aria-labelledby="platform-h">
        <Reveal>
          <h2 id="platform-h" className={h2}><span className="keep"><span className="keep">対応プラットフォーム</span></span></h2>
          <div className={`${card}`}>
            <p className={`${body} text-ash`}>
              <span className="keep">イベント分析は</span><wbr/><span className="keep">現在</span><wbr/><span className="keep">ふわっちに</span><wbr/><span className="keep"><span className="keep"><span className="keep">特化しています。</span></span></span><wbr/><span className="keep">ふわっちの</span><wbr/><span className="keep"><span className="keep"><span className="keep">イベント仕様に</span></span></span><wbr/><span className="keep">合わせて、</span><wbr/><span className="keep"><span className="keep"><span className="keep">順位・ポイント・</span></span><wbr/><span className="keep">残り</span></span><wbr/><span className="keep">時間を</span><wbr/><span className="keep">扱います。</span><wbr/><span className="keep"><span className="keep"><span className="keep">他プラットフォームへ</span></span><wbr/><span className="keep">の</span></span><wbr/><span className="keep">対応は、</span><wbr/><span className="keep">需要を</span><wbr/><span className="keep">見ながら</span><wbr/><span className="keep"><span className="keep"><span className="keep">検討します。</span></span></span>
            </p>
          </div>
        </Reveal>
      </section>


      {/* Recent features */}
      <section className="mb-20" aria-labelledby="recent-h">
        <Reveal>
          <h2 id="recent-h" className={h2}>
            <Seg text="最近の追加機能" />
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-5">
          {[
            {
              title: '入賞難易度と過去ボーダー目安',
              desc: 'イベント画面で、自分の過去イベントの蓄積データから、目標順位の過去ボーダー目安と入賞難易度を表示します。蓄積が足りない場合は、データ不足であることを明示します。',
            },
            {
              title: 'えるらんとの連携導線',
              desc: 'ふわっち・Kickのランキングやイベント統計を扱う「えるらん」から、TagDeckの公開プレビューへ移動して、配信者の順位やボーダーを確認できます。',
            },
            {
              title: '応援ページの表示名を自動取得',
              desc: '応援ページの配信者名は、保存済みの表示名がない場合に連携先から自動取得して表示します。手入力済みの名前は上書きしません。',
            },
            {
              title: 'ID設定の手順ガイド',
              desc: 'プラットフォーム連携画面に、設定の手順3ステップと現在の状態一覧を追加しました。登録ID・連携状態・監視状態と、次にやることが分かります。',
            },
          ].map(({ title, desc }, i) => (
            <Reveal key={title} delay={(i % 2) * 80}>
              <div className={`${card} h-full`}>
                <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>
                  <Seg text={title} />
                </h3>
                <p className={`${body} text-ash`}>
                  <Seg text={desc} />
                </p>
              </div>
            </Reveal>
          ))}
        </div>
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
