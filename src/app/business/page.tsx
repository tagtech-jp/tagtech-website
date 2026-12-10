import type { Metadata } from 'next'
import Link from 'next/link'
import { Reveal } from '@/components/motion'

export const metadata: Metadata = {
  alternates: { canonical: '/business/' },
  title: '事業構造',
  description:
    'tagtechの事業構造 — 柱1「配信＋YouTube」、柱2「個人事業主向けAIサービス」、柱3「TagDeck」の3本柱と、占いサイト「朧月」。',
  openGraph: {
    title: '事業構造 | tagtech',
    description: 'tagtechの3本柱: 配信＋YouTube、個人事業主向けAIサービス、TagDeck。',
    url: 'https://tagtech.jp/business/',
  },
}

const pillars = [
  {
    no: '柱1',
    name: '配信＋YouTube',
    desc: 'ふわっち配信と、YouTube 3チャンネル（AI試食会・AI副業ラボ・星宮ゆい）の動画制作。現場の課題を拾い、プロダクトへ還元します。',
    link: { href: 'https://www.youtube.com/@aishishokukai', label: 'AI試食会を見る →' },
  },
  {
    no: '柱2',
    name: '個人事業主向けAIサービス',
    desc: 'AI活用の相談セッションから、エージェント構築の支援まで。配信と動画制作で実証したやり方を、個人事業主の業務に合わせて提供します。',
    link: { href: 'https://note.com/erupi1022/n/n0aaf590f2d2d', label: '募集ページを見る →' },
  },
  {
    no: '柱3',
    name: 'TagDeck',
    desc: 'ふわっちイベント作戦盤。配信者の判断を数字で支えるプロダクトで、オープンベータ無料公開中。次にふわっち会計ツールを開発予定です。',
    link: { href: '/tagdeck', label: 'TagDeckの詳細 →' },
  },
]

const body = 'text-body leading-body tracking-body'
const bodyLg = 'text-body-lg leading-body-lg tracking-body-lg'
const h2 = 'text-heading-sm leading-heading-sm font-semibold text-snow mb-5'
const card = 'lift bg-charcoal-card border border-slate-edge rounded-xl p-6'
const linkCls = `${body} text-electric-iris underline-offset-4 hover:underline`

export default function BusinessPage() {
  return (
    <main className="max-w-[var(--page-max-width)] mx-auto px-4 py-16">
      <Reveal>
        <div className="mb-12">
          <h1 className="text-display-sm leading-display-sm tracking-display-sm font-semibold text-snow mb-3">
            事業構造
          </h1>
          <p className={`${bodyLg} text-ash`}>
            <span className="keep">tagtechは3本柱で回っています。</span>
            <span className="keep">現場で検証し、</span>
            <span className="keep">プロダクトにし、</span>
            <span className="keep">相談として届ける。</span>
          </p>
        </div>
      </Reveal>

      <section className="mb-20" aria-labelledby="pillars-h">
        <Reveal>
          <h2 id="pillars-h" className={h2}>3本柱</h2>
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
          <h2 id="loop-h" className={h2}>柱のつながり</h2>
          <div className={card}>
            <p className={`${body} text-ash mb-3`}>
              <span className="keep">配信の現場で「あと何ptか分からない」という課題に出会い、</span>
              <span className="keep">TagDeckが生まれました。</span>
              <span className="keep">YouTubeの解説動画は、</span>
              <span className="keep">AIツールの検証と、</span>
              <span className="keep">相談サービスの入口を兼ねます。</span>
            </p>
            <p className={`${body} text-ash`}>
              <span className="keep">AI配信者「星宮ゆい」は、</span>
              <span className="keep">コメント連携やSE連動といった技術の実証の場。</span>
              <span className="keep">占いサイト「朧月」は、</span>
              <span className="keep">公開プロダクトとして日々の運勢とタロットを提供しています。</span>
            </p>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="products-h">
        <Reveal>
          <h2 id="products-h" className={h2}>公開中のプロダクト</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <article className={card}>
              <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>TagDeck</h3>
              <p className={`${body} text-ash mb-4`}>
                ふわっちイベント作戦盤。オープンベータ・全機能無料。
              </p>
              <a href="https://tagdeck.jp/" className={linkCls}>
                TagDeckを開く →
              </a>
            </article>
            <article className={card}>
              <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>朧月</h3>
              <p className={`${body} text-ash mb-4`}>
                霞がかった月をモチーフにした日本語占いサービス。12星座別に総合運・恋愛運・仕事運・健康運を毎日更新し、タロットは今日の1枚引きから78枚のカード意味、有料の7枚引き鑑定まで用意しています。占い結果は娯楽目的の参考情報として提供しています。
              </p>
              <a href="https://oborozuki.jp/" className={linkCls}>
                朧月を開く →
              </a>
            </article>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
