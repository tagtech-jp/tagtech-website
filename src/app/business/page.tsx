import type { Metadata } from 'next'
import Link from 'next/link'
import { Reveal } from '@/components/motion'

export const metadata: Metadata = {
  alternates: {
    canonical: '/business/',
    languages: { ja: '/business/', en: '/en/business/', zh: '/zh/business/', 'zh-tw': '/zh-tw/business/', ko: '/ko/business/', 'x-default': '/business/' },
  },
  title: '事業構造',
  description:
    'tagtechの事業構造 — 柱1「配信と現場検証」、柱2「TagDeck」、柱3「朧月」の3本柱。',
  openGraph: {
    title: '事業構造 | tagtech',
    description: 'tagtechの3本柱: 配信と現場検証、TagDeck、朧月。',
    url: 'https://tagtech.jp/business/',
  },
}

const pillars = [
  {
    no: '柱1',
    name: '配信と現場検証',
    desc: 'ふわっち配信と、YouTube 3チャンネル（AI試食会・AI副業ラボ・星宮ゆい）の動画制作。現場の課題を拾い、プロダクトへ還元します。動画制作パイプラインと分析基盤が、その検証を毎日回します。',
    link: { href: 'https://www.youtube.com/@aishishokukai', label: 'AI試食会を見る →' },
  },
  {
    no: '柱2',
    name: 'TagDeck',
    desc: '配信で勝ちたい人のための戦略アプリ。無駄な配信時間を減らし、イベントの勝ち筋を把握し、リスナーとの関係を強め、配信の収益性を改善するための数字を届けます。オープンベータ無料公開中。次にふわっち会計ツールを開発予定です。',
    link: { href: '/tagdeck', label: 'TagDeckの詳細 →' },
  },
  {
    no: '柱3',
    name: '朧月',
    desc: '12星座×毎日の運勢とタロット占いのサイト。無料の星座運勢とタロットで集客し、有料鑑定（年末価格¥1,980、通常¥2,980、〜2027年1月7日）を販売中です。',
    link: { href: 'https://oborozuki.jp/', label: '朧月を開く →' },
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
            事業構造
          </h1>
          <p className={`${bodyLg} text-ash`}>
            <span className="keep"><span className="keep"><span className="keep">tagtechは</span></span></span><wbr/><span className="keep">3本柱で</span><wbr/><span className="keep"><span className="keep"><span className="keep">回っています。</span></span></span><wbr/><span className="keep">現場で</span><wbr/><span className="keep">検証し、</span><wbr/><span className="keep"><span className="keep"><span className="keep">プロダクトにし、</span></span></span><wbr/><span className="keep">公開して</span><wbr/><span className="keep">磨く。</span>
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
          <h2 id="loop-h" className={h2}><span className="keep">柱の</span><wbr/><span className="keep">つながり</span></h2>
          <div className={card}>
            <p className={`${body} text-ash mb-3`}>
              <span className="keep">配信の</span><wbr/><span className="keep">現場で</span><wbr/><span className="keep">「あと</span><wbr/><span className="keep">何ptか</span><wbr/><span className="keep"><span className="keep"><span className="keep">分からない」と</span></span></span><wbr/><span className="keep">いう</span><wbr/><span className="keep">課題に</span><wbr/><span className="keep">出会い、</span><wbr/><span className="keep"><span className="keep"><span className="keep">TagDeckが</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">生まれました。</span></span></span><wbr/><span className="keep"><span className="keep">YouTubeの</span></span><wbr/><span className="keep">解</span><wbr/><span className="keep">説動画は、</span><wbr/><span className="keep"><span className="keep">AIツールの</span></span><wbr/><span className="keep">検証を</span><wbr/><span className="keep">公開する</span><wbr/><span className="keep">場です。</span><wbr/><span className="keep"><span className="keep"><span className="keep">動画制作パイプラインと</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">分析基盤は、</span></span></span><wbr/><span className="keep">その検証を</span><wbr/><span className="keep"><span className="keep"><span className="keep">毎日回すための</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">制作基盤です。</span></span></span>
            </p>
            <p className={`${body} text-ash`}>
              <span className="keep">金融YouTuber</span><wbr/><span className="keep"><span className="keep"><span className="keep">「星宮ゆい」は、</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">コメント連携や</span></span></span><wbr/><span className="keep">SE連動と</span><wbr/><span className="keep">いった</span><wbr/><span className="keep">技術の</span><wbr/><span className="keep">実証の</span><wbr/><span className="keep">場。</span><wbr/><span className="keep">占い</span><wbr/><span className="keep">サイト</span><wbr/><span className="keep"><span className="keep"><span className="keep">「朧月」は、</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">公開プロダクトと</span></span></span><wbr/><span className="keep">して</span><wbr/><span className="keep">日々の</span><wbr/><span className="keep">運勢と</span><wbr/><span className="keep">タロットを</span><wbr/><span className="keep"><span className="keep"><span className="keep">提供しています。</span></span></span>
            </p>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="products-h">
        <Reveal>
          <h2 id="products-h" className={h2}><span className="keep">公開中の</span><wbr/><span className="keep">プロダクト</span></h2>
          <div className="grid md:grid-cols-2 gap-6">
            <article className={card}>
              <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>TagDeck</h3>
              <p className={`${body} text-ash mb-4`}>
                <span className="keep"><span className="keep">配信で</span></span><wbr/><span className="keep"><span className="keep">勝ちたい</span></span><wbr/><span className="keep"><span className="keep">人の</span></span><wbr/><span className="keep"><span className="keep">ための</span></span><wbr/><span className="keep"><span className="keep">戦略アプリ。</span></span><wbr/><span className="keep"><span className="keep">オープンベータ・</span></span><wbr/><span className="keep"><span className="keep">全機能無料。</span></span>
              </p>
              <a href="https://tagdeck.jp/" className={linkCls}>
                <span className="keep"><span className="keep">TagDeckを</span></span><wbr/><span className="keep">開く</span><wbr/><span className="keep"> →</span>
              </a>
            </article>
            <article className={card}>
              <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>朧月</h3>
              <p className={`${body} text-ash mb-4`}>
                <span className="keep">霞がかった</span><wbr/><span className="keep">月を</span><wbr/><span className="keep">モチーフに</span><wbr/><span className="keep">した</span><wbr/><span className="keep">日本語占い</span><wbr/><span className="keep">サービス。</span><wbr/><span className="keep">12星座別に</span><wbr/><span className="keep"><span className="keep">総合運・恋愛運・</span></span><wbr/><span className="keep"><span className="keep">仕事運・健康運を</span></span><wbr/><span className="keep">毎日</span><wbr/><span className="keep">更新し、</span><wbr/><span className="keep">タロットは</span><wbr/><span className="keep">今日の</span><wbr/><span className="keep">1枚引きから</span><wbr/><span className="keep">78枚の</span><wbr/><span className="keep"><span className="keep">カード意味、</span></span><wbr/><span className="keep">有料の</span><wbr/><span className="keep">7枚引き鑑定まで</span><wbr/><span className="keep"><span className="keep">用意しています。</span></span><wbr/><span className="keep">占い</span><wbr/><span className="keep">結果は</span><wbr/><span className="keep">娯楽目的の</span><wbr/><span className="keep">参考情報と</span><wbr/><span className="keep">して</span><wbr/><span className="keep"><span className="keep">提供しています。</span></span>
              </p>
              <a href="https://oborozuki.jp/" className={linkCls}>
                <span className="keep">朧月を</span><wbr/><span className="keep">開く</span><wbr/><span className="keep"> →</span>
              </a>
            </article>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
