import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: {
    canonical: '/about/',
    languages: { ja: '/about/', en: '/en/about/', zh: '/zh/about/', 'zh-tw': '/zh-tw/about/', ko: '/ko/about/', 'x-default': '/about/' },
  },
  title: 'About',
  description: 'tagtechについて — ミッション・ビジョン・事業概要。AIと一緒に、楽しい毎日を作る個人事業です。',
  openGraph: {
    title: 'About | tagtech',
    description: 'tagtechについて — ミッション・ビジョン・事業概要。',
    url: 'https://tagtech.jp/about/',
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
        <h2 className={`${h2} mb-3`}>ミッション</h2>
        <p className="text-body-lg leading-body-lg tracking-body-lg text-ash border-l-4 border-electric-iris pl-4">
          <span className="keep">AIで</span><wbr/><span className="keep"><span className="keep">配信エコシステム全体を</span></span><wbr/><span className="keep">最適化し、</span><wbr/><span className="keep">配信者が</span><wbr/><span className="keep">孤独な</span><wbr/><span className="keep">戦いを</span><wbr/><span className="keep">しない</span><wbr/><span className="keep">世界を</span><wbr/><span className="keep">作る。</span>
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>ビジョン</h2>
        <p className="text-body-lg leading-body-lg tracking-body-lg text-ash border-l-4 border-slate-edge pl-4">
          <span className="keep">「配信を</span><wbr/><span className="keep">始めたら、</span><wbr/><span className="keep">まず</span><wbr/><span className="keep"><span className="keep">TagDeck」が</span></span><wbr/><span className="keep">当たり前に</span><wbr/><span className="keep">なる</span><wbr/><span className="keep">状態を</span><wbr/><span className="keep">3年以内に</span><wbr/><span className="keep">実現する。</span>
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-4`}>事業情報</h2>
        <dl className={`space-y-3 ${body}`}>
          <div className="flex gap-6">
            <dt className="w-28 shrink-0 text-smoke">屋号</dt>
            <dd className="text-snow font-medium">tagtech</dd>
          </div>
          <div className="flex gap-6">
            <dt className="w-28 shrink-0 text-smoke">事業形態</dt>
            <dd className="text-snow">個人事業主</dd>
          </div>
          <div className="flex gap-6">
            <dt className="w-28 shrink-0 text-smoke">開業</dt>
            <dd className="text-snow">2026年4月</dd>
          </div>
          <div className="flex gap-6">
            <dt className="w-28 shrink-0 text-smoke">事業内容</dt>
            <dd className="text-snow">
              <span className="keep"><span className="keep">配信者向けAIツール</span></span><wbr/><span className="keep"><span className="keep">「TagDeck」の</span></span><wbr/><span className="keep"><span className="keep">開発・運営、</span></span><wbr/><span className="keep">占い</span><wbr/><span className="keep">サイト</span><wbr/><span className="keep">「朧月」の</span><wbr/><span className="keep">運営、</span><wbr/><span className="keep">金融YouTuber</span><wbr/><span className="keep"><span className="keep">「星宮ゆい」の</span></span><wbr/><span className="keep"><span className="keep">配信プロジェクト、</span></span><wbr/><span className="keep">動画制作・</span><wbr/><span className="keep">分析基盤の</span><wbr/><span className="keep">開発</span>
            </dd>
          </div>
        </dl>
      </section>

      <section>
        <h2 className={`${h2} mb-3`}><span className="keep"><span className="keep">お問い合わせ</span></span></h2>
        <p className={`${body} text-ash`}>
          ご質問は{' '}
          <a href="/contact" className={link}>
            <span className="keep"><span className="keep">お問い合わせフォーム</span></span>
          </a>
          {' '}またはメール（
          <a href="mailto:info@tagtech.jp" className={link}>
            info@tagtech.jp
          </a>
          <span className="keep"><span className="keep">）にてお気軽に</span></span><wbr/><span className="keep">どうぞ。</span>
        </p>
      </section>
    </main>
  )
}
