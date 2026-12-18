import type { Metadata } from 'next'
import Link from 'next/link'
import { Reveal } from '@/components/motion'

export const metadata: Metadata = {
  alternates: {
    canonical: '/zh-tw/tagdeck/',
    languages: { ja: '/tagdeck/', en: '/en/tagdeck/', zh: '/zh/tagdeck/', 'zh-tw': '/zh-tw/tagdeck/', ko: '/ko/tagdeck/', 'x-default': '/tagdeck/' },
  },
  title: 'TagDeck——為想贏的直播主打造的策略 App',
  description:
    'TagDeck 是為想贏的直播主打造的策略 App。削減無效的直播時間、看清活動致勝之路、加深與觀眾的關係、提升直播收益。目前免費公開測試中，並提供 30 秒體驗版。',
  openGraph: {
    title: 'TagDeck——為想贏的直播主打造的策略 App',
    description:
      '為想贏的直播主打造的策略 App。目前免費公開測試中。',
    url: 'https://tagtech.jp/zh-tw/tagdeck/',
    locale: 'zh_TW',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'TagDeck',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: 'https://tagdeck.jp',
  inLanguage: 'zh-tw',
  description:
    '為想贏的直播主打造的策略 App。將削減無效直播時間、看清活動致勝之路、加深與觀眾關係、提升直播收益所需的數字，整理成直播中也能一眼掌握的形式。目前免費公開測試中。',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY' },
  publisher: { '@id': 'https://tagtech.jp/#org' },
}

const values = [
  {
    title: '削減無效的直播時間',
    desc: '依時段查看直播效率，把直播集中在更容易成長的時段。資料尚不足時，TagDeck 會明確告知。',
  },
  {
    title: '看清活動致勝之路',
    desc: '排名、晉級門檻、剩餘時間、最終落點預測，以及與對手的差距，讓你清楚知道現在該做什麼。',
  },
  {
    title: '加深與觀眾的關係',
    desc: '查看支持者的貢獻，以及最近沒有支持的常客，作為主動聯繫的契機。觀眾也會留下自己的支持紀錄，讓關係隨時間累積。',
  },
  {
    title: '提升直播收益',
    desc: '透過調整節奏與支持者人數的假設模擬，預測最終落點與預期收益。',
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

      {/* 主視覺 */}
      <Reveal>
        <div className="mb-20 text-center">
          <p className={`${body} font-medium text-electric-iris mb-3`}>
            為想贏的直播主打造的策略 App
          </p>
          <h1 className="text-display-sm leading-[1.15] tracking-display-sm lg:text-[3.25rem] lg:leading-[1.05] font-semibold text-snow mb-4">
            TagDeck
          </h1>
          <p className={`${bodyLg} text-ash max-w-2xl mx-auto mb-8`}>
            削減無效的直播時間、看清活動致勝之路、加深與觀眾的關係、提升直播收益。TagDeck 將這一切背後的數字，整理成直播中也能一眼掌握的形式。支援電腦與智慧型手機，直播中也能用手機查看排名與晉級門檻。
          </p>
          <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary}`}>
            開啟 30 秒體驗版 →
          </a>
          <p className="text-caption leading-caption tracking-caption text-smoke mt-4">
            無需登入 · 目前免費公開測試中
          </p>
        </div>
      </Reveal>

      {/* 價值 */}
      <section className="mb-20" aria-labelledby="values-h">
        <Reveal>
          <h2 id="values-h" className={h2}>
            為想贏的直播主提供的四種價值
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

      {/* 給觀眾 */}
      <section className="mb-20" aria-labelledby="listeners-h">
        <Reveal>
          <h2 id="listeners-h" className={h2}>
            給支持觀眾的公開預覽（測試中）
          </h2>
          <div className={`${card}`}>
            <p className={`${body} text-ash mb-3`}>
              TagDeck 是為想贏的直播主打造的策略 App，同時也為支持他們的觀眾提供無需登入的公開預覽（測試中）。一起追蹤喜歡的直播主在活動中的排名、晉級門檻與剩餘時間，在只差臨門一腳的時刻送上支持。我們也提供觀眾專用的支持頁面，可以查看目標達成進度。在支持頁面上，你可以把自己的支持紀錄——累計點數、參加活動次數與稱號徽章——當作支持護照來查看；活動期間也能看到貢獻點數排行榜（前五名與你自己的名次，不顯示金額）。
            </p>
            <p className={`${body} text-ash`}>
              跨平台追蹤與開播通知也已上線。你可以直接從支持頁面追蹤，無需註冊；開播時會透過瀏覽器通知提醒你（需允許瀏覽器通知；每位直播主每三小時最多通知一次，每天最多十次）。在不支援通知的環境中，可以查看追蹤清單裡的「直播中」標示。
            </p>
            <div className="mt-4">
              <a href="https://tagdeck.jp/preview" className={`${body} ${btnPrimary}`}>
                開啟公開預覽 →
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 平台 */}
      <section className="mb-20" aria-labelledby="platform-h">
        <Reveal>
          <h2 id="platform-h" className={h2}>
            支援平台
          </h2>
          <div className={`${card}`}>
            <p className={`${body} text-ash`}>
              活動分析目前專注於日本直播平台 Whowatch，依 Whowatch 的活動規格處理排名、點數與剩餘時間。其他平台的支援將視需求評估。
            </p>
          </div>
        </Reveal>
      </section>


      {/* 近期功能 */}
      <section className="mb-20" aria-labelledby="recent-h">
        <Reveal>
          <h2 id="recent-h" className={h2}>
            近期新增功能
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-5">
          {[
            {
              title: '獎品難度與過去晉級門檻基準',
              desc: '在活動畫面中，會運用過去活動累積的資料，顯示目標名次的過去晉級門檻基準，以及獎品的取得難度。累積資料不足時會明確標示。',
            },
            {
              title: '從 Eruran 連結過來',
              desc: '從涵蓋 Whowatch 與 Kick 排名及活動統計的 Eruran，可以前往 TagDeck 公開預覽，查看直播主的排名與晉級門檻。',
            },
            {
              title: '支持頁面自動顯示名稱',
              desc: '當支持頁面沒有已儲存的顯示名稱時，會自動從連結的平台取得直播主名稱。手動輸入的名稱絕不會被覆寫。',
            },
            {
              title: '逐步 ID 設定指南',
              desc: '平台連結畫面新增了三步驟設定指南與狀態清單，讓你能查看已註冊的 ID、連結狀態、監控狀態，以及下一步該做什麼。',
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

      {/* 價格 */}
      <section aria-labelledby="pricing-h">
        <Reveal>
          <h2 id="pricing-h" className={h2}>價格</h2>
          <div className={`${card} text-center`}>
            <p className="text-heading leading-heading font-semibold text-snow mb-2">
              公開測試期間，<span className="grad-text">所有功能免費</span>
            </p>
            <p className={`${body} text-ash mb-6`}>
              付費方案的細節確定後會在本頁公布。測試期間使用 TagDeck 不收取任何費用。
            </p>
            <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary}`}>
              開啟 TagDeck →
            </a>
            <p className={`${body} text-ash mt-6`}>
              有任何問題嗎？歡迎透過
              <Link href="/zh-tw/contact" className="text-electric-iris underline-offset-4 hover:underline">
                聯絡我們
              </Link>
              與我們聯繫。
            </p>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
