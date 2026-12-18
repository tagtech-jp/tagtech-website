import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '隱私權政策',
  description:
    'tagtech 的隱私權政策——透過聯絡表單與 TagTech Growth Collector 收集的資訊、使用目的、服務提供者，以及保存與刪除方式',
  alternates: {
    canonical: '/zh-tw/privacy/',
    languages: { ja: '/privacy/', en: '/en/privacy/', zh: '/zh/privacy/', 'zh-tw': '/zh-tw/privacy/', ko: '/ko/privacy/', 'x-default': '/privacy/' },
  },
}

const body = 'text-body leading-body tracking-body text-ash'
const h2 = 'text-heading-sm leading-heading-sm font-semibold text-snow'
const h3 = 'text-body-lg leading-body-lg tracking-body-lg font-semibold text-snow'
const link = 'text-electric-iris underline-offset-4 hover:underline'

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className={link} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-5 sm:px-8 py-14 lg:py-24">
      <h1 className="text-display-sm leading-[1.15] tracking-display-sm lg:text-[3.25rem] lg:leading-[1.05] font-semibold text-snow mb-3">
        隱私權政策
      </h1>
      <p className="text-body leading-body tracking-body text-smoke mb-10">最後更新：2026年10月8日</p>
      <p className={`${body} mb-10`}>
        本頁為日文版隱私權政策的繁體中文翻譯。如有任何出入，以日文版為準。
      </p>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>營運者</h2>
        <p className={body}>tagtech（個人事業）</p>
        <p className={body}>
          聯絡方式：{' '}
          <Link href="/zh-tw/contact" className={link}>
            https://tagtech.jp/zh-tw/contact
          </Link>
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-4`}>收集的資訊</h2>

        <h3 className={`${h3} mb-2`}>聯絡表單</h3>
        <p className={`${body} mb-3`}>
          我們會透過本站的聯絡表單，收集以下資訊以便回覆您。
        </p>
        <ul className={`${body} list-disc pl-6 space-y-1 mb-3`}>
          <li>姓名</li>
          <li>電子郵件地址</li>
          <li>主旨與訊息內容</li>
        </ul>
        <p className={`${body} mb-6`}>
          此外，我們使用 Cloudflare, Inc. 的「Turnstile」來防止惡意的自動化送出。在 Turnstile 的運作過程中，IP 位址、瀏覽器資訊等資料會由 Cloudflare 處理（
          <ExternalLink href="https://www.cloudflare.com/privacypolicy/">Cloudflare 的隱私權政策</ExternalLink>
          ）。
        </p>

        <h3 className={`${h3} mb-2`}>TagTech Growth Collector</h3>
        <p className={`${body} mb-3`}>
          我們提供的工具「TagTech Growth Collector」會在取得 Google 帳戶授權的基礎上，收集以下我們所營運 YouTube 頻道的統計資料。
        </p>
        <ul className={`${body} list-disc pl-6 space-y-1 mb-3`}>
          <li>頻道訂閱人數</li>
          <li>總觀看時間（最近 365 天）</li>
          <li>Shorts 觀看次數（最近 90 天）</li>
        </ul>
        <p className={body}>
          我們不會收集可識別個別觀眾身分的資訊，也不會收集與收益相關的資訊。
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>使用目的</h2>
        <ul className={`${body} list-disc pl-6 space-y-1`}>
          <li>
            透過聯絡表單收集的資訊，僅用於回覆詢問及為此所需的聯繫。
          </li>
          <li>
            透過 Growth Collector 收集的資訊，僅用於掌握頻道成長狀況與制定內容製作決策。
          </li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>向第三方提供與委外處理</h2>
        <p className={`${body} mb-3`}>
          我們不會將收集的資訊提供或出售給第三方，也不會將其用於廣告或其他任何目的。
        </p>
        <p className={body}>
          為了接收詢問內容，我們使用電子郵件寄送服務「Resend」（Resend, Inc.）以及供我們接收通知的私人頻道（由 Discord Inc. 提供的「Discord」），並將相關處理委外給這些服務提供者。各提供者會依其隱私權政策處理資訊。
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>保存與刪除</h2>
        <p className={`${body} mb-3`}>
          詢問內容會作為回覆與處理的紀錄保存，並在處理完成且紀錄保存所需期間屆滿後刪除。當事人如需申請揭露、更正或刪除，可透過聯絡表單提出。
        </p>
        <p className={body}>
          Growth Collector 收集的資訊會儲存在由我們管理的 Cloudflare D1 資料庫中。您可以隨時從 Google 帳戶的應用程式連線設定撤銷存取權限（
          <ExternalLink href="https://myaccount.google.com/permissions">https://myaccount.google.com/permissions</ExternalLink>
          ）。撤銷後，我們會迅速刪除所儲存的資料。
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>存取資訊與 Cookie</h2>
        <p className={`${body} mb-3`}>
          本站使用 Cloudflare Web Analytics 與 Google Analytics（GA4）來掌握存取狀況並改善網站。Cloudflare Web Analytics 不使用 Cookie，也不會收集可識別個人身分的資訊（
          <ExternalLink href="https://www.cloudflare.com/privacypolicy/">Cloudflare 的隱私權政策</ExternalLink>
          ）。
        </p>
        <p className={`${body} mb-3`}>
          Google Analytics 使用 Cookie 收集瀏覽頁面、來源、裝置與瀏覽器資訊、大致地區等使用狀況，並傳送給 Google。關於 Google 如何收集與處理這些資料，請參閱
          <ExternalLink href="https://www.google.com/policies/privacy/partners/">Google 在合作夥伴網站或應用程式中的資料使用方式</ExternalLink>
          。我們不使用廣告 Cookie，也不將資料用於廣告目的。對於來自歐洲經濟區（EEA）、英國與瑞士的存取，未經同意我們不會進行以 Cookie 為基礎的測量。
        </p>
        <p className={`${body} mb-3`}>
          如需停止測量，請在瀏覽器設定中停用 Cookie，或使用
          <ExternalLink href="https://tools.google.com/dlpage/gaoptout">Google Analytics 不透露資訊瀏覽器外掛程式</ExternalLink>
          。
        </p>
        <p className={body}>
          為了網站傳遞與安全防護（機器人對策），IP 位址等通訊資訊會在 Cloudflare 的網路上處理，Cloudflare 也可能基於安全目的設定 Cookie。
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>Google API 服務使用者資料政策</h2>
        <p className={body}>
          我們的工具對從 Google API 接收之資訊的使用，以及向其他應用程式傳輸該資訊，均遵循「
          <ExternalLink href="https://developers.google.com/terms/api-services-user-data-policy">
            Google API 服務使用者資料政策
          </ExternalLink>
          」，包括其中的有限使用（Limited Use）要求。
        </p>
      </section>

      <section>
        <h2 className={`${h2} mb-3`}>聯絡我們</h2>
        <p className={body}>
          <Link href="/zh-tw/contact" className={link}>
            https://tagtech.jp/zh-tw/contact
          </Link>
        </p>
      </section>
    </main>
  )
}
