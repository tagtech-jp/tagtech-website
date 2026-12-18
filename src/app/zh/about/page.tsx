import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: {
    canonical: '/zh/about/',
    languages: { ja: '/about/', en: '/en/about/', zh: '/zh/about/', 'zh-tw': '/zh-tw/about/', ko: '/ko/about/', 'x-default': '/about/' },
  },
  title: '关于我们',
  description: '关于tagtech——使命、愿景与业务概要。一家与AI一起打造快乐日常的个人事业。',
  openGraph: {
    title: '关于我们 | tagtech',
    description: '关于tagtech——使命、愿景与业务概要。',
    url: 'https://tagtech.jp/zh/about/',
    locale: 'zh_CN',
  },
}

const body = 'text-body leading-body tracking-body'
const h2 = 'text-heading-sm leading-heading-sm font-semibold text-snow'
const link = 'text-electric-iris underline-offset-4 hover:underline'

export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto px-5 sm:px-8 py-14 lg:py-24">
      <h1 className="text-display-sm leading-[1.15] tracking-display-sm lg:text-[3.25rem] lg:leading-[1.05] font-semibold text-snow mb-8">关于我们</h1>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>使命</h2>
        <p className="text-body-lg leading-body-lg tracking-body-lg text-ash border-l-4 border-electric-iris pl-4">
          用AI优化整个直播生态，打造一个主播不必独自奋战的世界。
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>愿景</h2>
        <p className="text-body-lg leading-body-lg tracking-body-lg text-ash border-l-4 border-slate-edge pl-4">
          三年之内，让“开始直播时首先想到TagDeck”成为理所当然。
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-4`}>业务信息</h2>
        <dl className={`space-y-3 ${body}`}>
          <div className="flex gap-6">
            <dt className="w-28 shrink-0 text-smoke">商号</dt>
            <dd className="text-snow font-medium">tagtech</dd>
          </div>
          <div className="flex gap-6">
            <dt className="w-28 shrink-0 text-smoke">经营形态</dt>
            <dd className="text-snow">个人事业主（个体经营）</dd>
          </div>
          <div className="flex gap-6">
            <dt className="w-28 shrink-0 text-smoke">创立</dt>
            <dd className="text-snow">2026年4月</dd>
          </div>
          <div className="flex gap-6">
            <dt className="w-28 shrink-0 text-smoke">业务内容</dt>
            <dd className="text-snow">
              面向主播的AI工具TagDeck的开发与运营；占卜网站朦胧月的运营；财经YouTuber星宫结衣的直播项目；以及视频制作与分析基础设施的开发
            </dd>
          </div>
        </dl>
      </section>

      <section>
        <h2 className={`${h2} mb-3`}>联系我们</h2>
        <p className={`${body} text-ash`}>
          如有疑问，欢迎通过{' '}
          <a href="/zh/contact" className={link}>
            联系表单
          </a>{' '}
          与我们联系，或发送邮件至（
          <a href="mailto:info@tagtech.jp" className={link}>
            info@tagtech.jp
          </a>
          ）。
        </p>
      </section>
    </main>
  )
}
