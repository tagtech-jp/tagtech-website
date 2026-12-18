import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: {
    canonical: '/zh-tw/about/',
    languages: { ja: '/about/', en: '/en/about/', zh: '/zh/about/', 'zh-tw': '/zh-tw/about/', ko: '/ko/about/', 'x-default': '/about/' },
  },
  title: '關於我們',
  description: '關於 tagtech——使命、願景與事業概要。與 AI 一起打造更快樂每一天的個人事業。',
  openGraph: {
    title: '關於我們 | tagtech',
    description: '關於 tagtech——使命、願景與事業概要。',
    url: 'https://tagtech.jp/zh-tw/about/',
    locale: 'zh_TW',
  },
}

const body = 'text-body leading-body tracking-body'
const h2 = 'text-heading-sm leading-heading-sm font-semibold text-snow'
const link = 'text-electric-iris underline-offset-4 hover:underline'

export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto px-5 sm:px-8 py-14 lg:py-24">
      <h1 className="text-display-sm leading-[1.15] tracking-display-sm lg:text-[3.25rem] lg:leading-[1.05] font-semibold text-snow mb-8">關於我們</h1>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>使命</h2>
        <p className="text-body-lg leading-body-lg tracking-body-lg text-ash border-l-4 border-electric-iris pl-4">
          用 AI 優化整個直播生態系，打造一個讓直播主不必獨自奮戰的世界。
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>願景</h2>
        <p className="text-body-lg leading-body-lg tracking-body-lg text-ash border-l-4 border-slate-edge pl-4">
          在三年內，讓「開始直播時第一個想到的就是 TagDeck」成為理所當然。
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-4`}>事業資訊</h2>
        <dl className={`space-y-3 ${body}`}>
          <div className="flex gap-6">
            <dt className="w-28 shrink-0 text-smoke">商號</dt>
            <dd className="text-snow font-medium">tagtech</dd>
          </div>
          <div className="flex gap-6">
            <dt className="w-28 shrink-0 text-smoke">經營型態</dt>
            <dd className="text-snow">個人事業主</dd>
          </div>
          <div className="flex gap-6">
            <dt className="w-28 shrink-0 text-smoke">創業</dt>
            <dd className="text-snow">2026年4月</dd>
          </div>
          <div className="flex gap-6">
            <dt className="w-28 shrink-0 text-smoke">事業內容</dt>
            <dd className="text-snow">
              直播主專用 AI 工具 TagDeck 的開發與營運；占卜網站朧月（Oborozuki）的營運；財經 YouTuber 星宮由依（Hoshimiya Yui）的直播專案；以及影片製作與數據分析基礎建設的開發
            </dd>
          </div>
        </dl>
      </section>

      <section>
        <h2 className={`${h2} mb-3`}>聯絡我們</h2>
        <p className={`${body} text-ash`}>
          如有任何問題，歡迎透過
          <a href="/zh-tw/contact" className={link}>
            聯絡表單
          </a>
          或電子郵件（
          <a href="mailto:info@tagtech.jp" className={link}>
            info@tagtech.jp
          </a>
          ）與我們聯繫。
        </p>
      </section>
    </main>
  )
}
