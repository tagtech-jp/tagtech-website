import type { Metadata } from 'next'
import Link from 'next/link'
import { Reveal } from '@/components/motion'

export const metadata: Metadata = {
  alternates: {
    canonical: '/zh/tagdeck/',
    languages: { ja: '/tagdeck/', en: '/en/tagdeck/', zh: '/zh/tagdeck/', 'zh-tw': '/zh-tw/tagdeck/', ko: '/ko/tagdeck/', 'x-default': '/tagdeck/' },
  },
  title: 'TagDeck——面向想赢的主播的策略应用',
  description:
    'TagDeck是面向想赢的主播的策略应用。减少无效直播时间，看清活动致胜路径，加深与观众的关系，提升直播收益。现正免费公开测试，附30秒演示。',
  openGraph: {
    title: 'TagDeck——面向想赢的主播的策略应用',
    description:
      '面向想赢的主播的策略应用。现正免费公开测试。',
    url: 'https://tagtech.jp/zh/tagdeck/',
    locale: 'zh_CN',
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
    '面向想赢的主播的策略应用。把减少无效直播时间、看清活动致胜路径、加深与观众的关系、提升直播收益所需的数字，整理成直播中也能一眼看懂的形式。现正免费公开测试。',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY' },
  publisher: { '@id': 'https://tagtech.jp/#org' },
}

const values = [
  {
    title: '减少无效直播时间',
    desc: '按时段查看直播效率，把直播集中在更容易增长的时段。数据尚不足时，TagDeck会明确告知。',
  },
  {
    title: '看清活动致胜路径',
    desc: '排行榜、晋级线、剩余时间、落点预测，以及与对手的差距，告诉你此刻该做什么。',
  },
  {
    title: '加深与观众的关系',
    desc: '查看支持你的人的贡献，以及最近没有支持的老观众，作为主动联系的契机。观众也会留下支持记录，关系由此不断累积。',
  },
  {
    title: '提升直播收益',
    desc: '通过调整节奏与支持者的假设模拟，预测最终落点与预期收入。',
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

      {/* 主视觉 */}
      <Reveal>
        <div className="mb-20 text-center">
          <p className={`${body} font-medium text-electric-iris mb-3`}>
            面向想赢的主播的策略应用
          </p>
          <h1 className="text-display-sm leading-[1.15] tracking-display-sm lg:text-[3.25rem] lg:leading-[1.05] font-semibold text-snow mb-4">
            TagDeck
          </h1>
          <p className={`${bodyLg} text-ash max-w-2xl mx-auto mb-8`}>
            减少无效直播时间，看清活动致胜路径，加深与观众的关系，提升直播收益。TagDeck把这一切背后的数字，整理成直播中也能一眼看懂的形式。电脑与手机均可使用，直播时也能用手机查看排行榜与晋级线。
          </p>
          <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary}`}>
            打开30秒演示 →
          </a>
          <p className="text-caption leading-caption tracking-caption text-smoke mt-4">
            无需登录 · 现正免费公开测试
          </p>
        </div>
      </Reveal>

      {/* 价值 */}
      <section className="mb-20" aria-labelledby="values-h">
        <Reveal>
          <h2 id="values-h" className={h2}>
            为想赢的主播带来的四种价值
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-5">
          {values.map(({ title, desc }, i) => (
            <Reveal key={title} delay={(i % 2) * 80}>
              <div className={`${card} h-full`}>
                <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>
                  {title}
                </h3>
                <p className={`${body} text-ash`}>{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 面向观众 */}
      <section className="mb-20" aria-labelledby="listeners-h">
        <Reveal>
          <h2 id="listeners-h" className={h2}>
            面向支持观众的公开预览版（测试中）
          </h2>
          <div className={`${card}`}>
            <p className={`${body} text-ash mb-3`}>
              TagDeck是面向想赢的主播的策略应用，同时也为支持他们的观众提供无需登录的公开预览版（测试中）。一同追踪喜欢的主播的活动名次、晋级线与剩余时间，在他们只差临门一脚时送上支持。我们还提供面向观众的支持页面，可查看目标进度。在支持页面上，你可以把自己的支持记录——累计积分、参与活动次数与称号徽章——当作支持护照来查看；活动期间还能看到贡献积分排行榜（前五名与你自己的名次，不显示金额）。
            </p>
            <p className={`${body} text-ash`}>
              跨平台关注与开播通知也已上线。无需注册即可从支持页面关注，开播时浏览器通知会提醒你（需要浏览器权限；每位主播每三小时最多通知一次，每天最多十次）。在不支持通知的环境下，可以查看关注列表中的“直播中”标识。
            </p>
            <div className="mt-4">
              <a href="https://tagdeck.jp/preview" className={`${body} ${btnPrimary}`}>
                打开公开预览版 →
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 平台 */}
      <section className="mb-20" aria-labelledby="platform-h">
        <Reveal>
          <h2 id="platform-h" className={h2}>
            支持的平台
          </h2>
          <div className={`${card}`}>
            <p className={`${body} text-ash`}>
              活动分析目前专注于日本直播平台Whowatch，按照Whowatch的活动规格处理排行榜、积分与剩余时间。其他平台的支持将根据需求考虑。
            </p>
          </div>
        </Reveal>
      </section>


      {/* 最近新增的功能 */}
      <section className="mb-20" aria-labelledby="recent-h">
        <Reveal>
          <h2 id="recent-h" className={h2}>
            最近新增的功能
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-5">
          {[
            {
              title: '奖品难度与往期晋级线基准',
              desc: '在活动画面中，利用往期活动积累的数据，展示目标名次的往期晋级线基准以及奖品的达成难度。积累数据不足时，会明确说明。',
            },
            {
              title: '来自Eruran的跳转路径',
              desc: '从涵盖Whowatch与Kick排行榜及活动统计的Eruran，可以跳转到TagDeck公开预览版，查看主播的名次与晋级线。',
            },
            {
              title: '支持页面显示名称自动获取',
              desc: '当没有保存的显示名称时，支持页面上的主播名称会自动从关联平台获取。手动输入的名称绝不会被覆盖。',
            },
            {
              title: '分步ID设置指南',
              desc: '平台关联画面现在会显示三步设置指南与状态列表，让你查看已注册的ID、关联状态、监测状态以及下一步该做什么。',
            },
          ].map(({ title, desc }, i) => (
            <Reveal key={title} delay={(i % 2) * 80}>
              <div className={`${card} h-full`}>
                <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>
                  {title}
                </h3>
                <p className={`${body} text-ash`}>
                  {desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 价格 */}
      <section aria-labelledby="pricing-h">
        <Reveal>
          <h2 id="pricing-h" className={h2}>价格</h2>
          <div className={`${card} text-center`}>
            <p className="text-heading leading-heading font-semibold text-snow mb-2">
              公开测试期间， <span className="grad-text">全部功能免费</span>
            </p>
            <p className={`${body} text-ash mb-6`}>
              付费方案的细节确定后，将在本页面公布。测试期间使用TagDeck不收取任何费用。
            </p>
            <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary}`}>
              打开TagDeck →
            </a>
            <p className={`${body} text-ash mt-6`}>
              如有疑问，欢迎通过{' '}
              <Link href="/zh/contact" className="text-electric-iris underline-offset-4 hover:underline">
                联系我们
              </Link>
              .
            </p>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
