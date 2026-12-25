import type { Metadata } from 'next'
import Link from 'next/link'
import { Reveal } from '@/components/motion'

export const metadata: Metadata = {
  alternates: {
    canonical: '/zh-tw/business/',
    languages: { ja: '/business/', en: '/en/business/', zh: '/zh/business/', 'zh-tw': '/zh-tw/business/', ko: '/ko/business/', 'x-default': '/business/' },
  },
  title: '事業架構',
  description:
    'tagtech 的事業架構——三大支柱：「直播與現場驗證」、「TagDeck」與「朧月」。',
  openGraph: {
    title: '事業架構 | tagtech',
    description: 'tagtech 的三大支柱：直播與現場驗證、TagDeck 與朧月。',
    url: 'https://tagtech.jp/zh-tw/business/',
    locale: 'zh_TW',
  },
}

const pillars = [
  {
    no: '支柱 1',
    name: '直播與現場驗證',
    desc: '在日本直播平台 Whowatch 上直播，並為三個 YouTube 頻道（AI試食會、AI副業實驗室與星宮結衣）製作影片。我們從現場撿起真實的問題，再回饋到產品之中。影片製作流程與數據分析基礎建設每天都在推動這場驗證。',
    link: { href: 'https://www.youtube.com/@aishishokukai', label: '觀看 AI試食會 →' },
  },
  {
    no: '支柱 2',
    name: 'TagDeck',
    desc: '為想贏的直播主打造的策略 App。提供削減無效直播時間、看清活動致勝之路、加深與觀眾的關係、提升直播收益所需的數字。目前免費公開測試中。下一步預計推出 Whowatch 專用記帳工具。',
    link: { href: '/zh-tw/tagdeck', label: '進一步了解 TagDeck →' },
  },
  {
    no: '支柱 3',
    name: '朧月（Oborozuki）',
    desc: '提供 12 星座每日運勢與塔羅占卜的網站。以免費的星座運勢與塔羅吸引訪客，並販售付費占卜（年末價格 1,980 日圓，通常 2,980 日圓，至 2027 年 1 月 7 日）。',
    link: { href: 'https://oborozuki.jp/', label: '開啟朧月 →' },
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
            事業架構
          </h1>
          <p className={`${bodyLg} text-ash`}>
            tagtech 以三大支柱運作。在現場驗證、做成產品、公開推出，再不斷打磨。
          </p>
        </div>
      </Reveal>

      <section className="mb-20" aria-labelledby="pillars-h">
        <Reveal>
          <h2 id="pillars-h" className={h2}>三大支柱</h2>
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
          <h2 id="loop-h" className={h2}>支柱之間如何連結</h2>
          <div className={card}>
            <p className={`${body} text-ash mb-3`}>
              TagDeck 誕生於直播現場的一個困擾：不知道還差多少點數。我們的 YouTube 解說影片，是公開 AI 工具實測成果的場所。影片製作流程與數據分析基礎建設，則是每天推動這場驗證的製作根基。
            </p>
            <p className={`${body} text-ash`}>
              財經 YouTuber 星宮結衣是留言串接、音效連動等技術的驗證場。占卜網站朧月則作為公開產品，提供每日運勢與塔羅占卜。
            </p>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="products-h">
        <Reveal>
          <h2 id="products-h" className={h2}>已上線的產品</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <article className={card}>
              <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>TagDeck</h3>
              <p className={`${body} text-ash mb-4`}>
                為想贏的直播主打造的策略 App。公開測試中，所有功能免費。
              </p>
              <a href="https://tagdeck.jp/" className={linkCls}>
                開啟 TagDeck →
              </a>
            </article>
            <article className={card}>
              <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>朧月（Oborozuki）</h3>
              <p className={`${body} text-ash mb-4`}>
                以朦朧月色為主題的日本占卜服務。每天更新 12 星座的整體、戀愛、工作與健康運勢；塔羅則從每日一張抽牌、78 張牌義解說，到付費的七張牌占卜一應俱全。占卜結果僅作為娛樂參考資訊提供。
              </p>
              <a href="https://oborozuki.jp/" className={linkCls}>
                開啟朧月 →
              </a>
            </article>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
