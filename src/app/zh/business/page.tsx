import type { Metadata } from 'next'
import Link from 'next/link'
import { Reveal } from '@/components/motion'

export const metadata: Metadata = {
  alternates: {
    canonical: '/zh/business/',
    languages: { ja: '/business/', en: '/en/business/', zh: '/zh/business/', 'zh-tw': '/zh-tw/business/', ko: '/ko/business/', 'x-default': '/business/' },
  },
  title: '业务结构',
  description:
    'tagtech的业务结构——三大支柱：“直播与现场验证”“TagDeck”与“朦胧月”。',
  openGraph: {
    title: '业务结构 | tagtech',
    description: 'tagtech的三大支柱：直播与现场验证、TagDeck与朦胧月。',
    url: 'https://tagtech.jp/zh/business/',
    locale: 'zh_CN',
  },
}

const pillars = [
  {
    no: '支柱1',
    name: '直播与现场验证',
    desc: '在日本直播平台Whowatch直播，并为三个YouTube频道（AI试食会、AI副业实验室与星宫结衣）制作视频。我们从现场拾取真实问题，并反馈到产品中。视频制作流水线与分析基础设施每天都在运行这些验证。',
    link: { href: 'https://www.youtube.com/@aishishokukai', label: '观看AI试食会 →' },
  },
  {
    no: '支柱2',
    name: 'TagDeck',
    desc: '面向想赢的主播的策略应用。提供减少无效直播时间、看清活动致胜路径、加深与观众的关系、提升直播收益所需的数字。现正免费公开测试。接下来计划推出Whowatch记账工具。',
    link: { href: '/zh/tagdeck', label: '了解TagDeck详情 →' },
  },
  {
    no: '支柱3',
    name: '朦胧月',
    desc: '提供十二星座每日运势与塔罗占卜的网站。以免费的星座运势与塔罗吸引访客，并销售付费占卜（年末价格1,980日元，通常2,980日元，至2027年1月7日）。',
    link: { href: 'https://oborozuki.jp/', label: '打开朦胧月 →' },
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
            业务结构
          </h1>
          <p className={`${bodyLg} text-ash`}>
            tagtech以三大支柱运行。在现场验证，做成产品，发布出去，再不断打磨。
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
          <h2 id="loop-h" className={h2}>支柱之间如何连接</h2>
          <div className={card}>
            <p className={`${body} text-ash mb-3`}>
              TagDeck源于直播中遇到的一个问题：不知道还需要多少分。我们的YouTube解说视频，是发布AI工具验证成果的地方。视频制作流水线与分析基础设施，是每天运行这些验证的制作基础。
            </p>
            <p className={`${body} text-ash`}>
              财经YouTuber星宫结衣，是评论联动、音效联动等技术的验证场。我们的占卜网站朦胧月，作为公开产品提供每日运势与塔罗。
            </p>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="products-h">
        <Reveal>
          <h2 id="products-h" className={h2}>已上线的产品</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <article className={card}>
              <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>TagDeck</h3>
              <p className={`${body} text-ash mb-4`}>
                面向想赢的主播的策略应用。公开测试中，全部功能免费。
              </p>
              <a href="https://tagdeck.jp/" className={linkCls}>
                打开TagDeck →
              </a>
            </article>
            <article className={card}>
              <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>朦胧月</h3>
              <p className={`${body} text-ash mb-4`}>
                以朦胧月色为主题的日本占卜服务。每天更新十二星座各自的综合、爱情、工作与健康运势；塔罗从每日抽一张、全部78张牌的牌意，到付费七张牌占卜一应俱全。占卜结果作为娱乐参考信息提供。
              </p>
              <a href="https://oborozuki.jp/" className={linkCls}>
                打开朦胧月 →
              </a>
            </article>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
