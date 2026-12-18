import type { Metadata } from 'next'
import { Reveal } from '@/components/motion'

export const metadata: Metadata = {
  alternates: {
    canonical: '/zh-tw/org/',
    languages: { ja: '/org/', en: '/en/org/', zh: '/zh/org/', 'zh-tw': '/zh-tw/org/', ko: '/ko/org/', 'x-default': '/org/' },
  },
  title: '組織架構',
  description:
    'tagtech 的組織架構——由一位人類負責決策、依角色分工的 AI 代理人處理實際業務的虛擬組織。',
  openGraph: {
    title: '組織架構 | tagtech',
    description: '由一位人類的決策與依角色分工的 AI 代理人運作的虛擬組織。',
    url: 'https://tagtech.jp/zh-tw/org/',
    locale: 'zh_TW',
  },
}

const cxos = [
  { abbr: 'CEO',  emoji: '👑', title: '執行長',           dept: '全公司策略與決策' },
  { abbr: 'COO',  emoji: '🏃', title: '營運長',           dept: '事業營運與執行管理' },
  { abbr: 'CTO',  emoji: '⚙️', title: '技術長',          dept: '工程與基礎建設' },
  { abbr: 'CFO',  emoji: '💰', title: '財務長',           dept: '財務與收益管理' },
  { abbr: 'CMO',  emoji: '📢', title: '行銷長',           dept: '行銷與社群媒體' },
  { abbr: 'CSO',  emoji: '♟️', title: '策略長',            dept: '事業策略與藍圖規劃' },
  { abbr: 'CPO',  emoji: '🛠️', title: '產品長',             dept: '產品設計' },
  { abbr: 'CCO',  emoji: '🎨', title: '創意長',            dept: '內容製作與品質' },
  { abbr: 'CHRO', emoji: '🫂', title: '人資長',     dept: '組織設計與 AI 代理人管理' },
  { abbr: 'CLO',  emoji: '⚖️', title: '法務長',               dept: '法務與合規' },
  { abbr: 'CIO',  emoji: '📡', title: '資訊長',         dept: '資訊收集與媒體' },
  { abbr: 'CISO', emoji: '🛡️', title: '資安長', dept: '安全與風險管理' },
  { abbr: 'CDO',  emoji: '📊', title: '數據長',                dept: '數據分析與視覺化' },
  { abbr: 'CBO',  emoji: '💼', title: '事業發展長', dept: '事業開發與合作夥伴關係' },
  { abbr: 'CAO',  emoji: '🗂️', title: '行政長',      dept: '行政業務與協調' },
]

const layers = [
  { layer: '決策者', role: '事業方向與最終決策', type: '一位人類' },
  { layer: 'CxO（角色代理人）', role: '各領域的方針與品質管理', type: 'AI 代理人' },
  { layer: '執行代理人', role: '製作、開發、分析等實際業務', type: 'AI 代理人' },
  { layer: '監控與稽核', role: '停滯偵測、自動恢復與毫不留情的審查', type: 'AI 代理人＋自動化' },
]

const body = 'text-body leading-body tracking-body'
const h2 = 'text-heading-sm leading-heading-sm font-semibold text-snow'
const th = 'text-left py-3 font-medium text-ash'
const rowBorder = 'border-b border-slate-edge'

export default function OrgPage() {
  return (
    <main className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10 py-14 lg:py-20">
      <Reveal>
        <div className="mb-10">
          <h1 className="text-display-sm leading-[1.15] tracking-display-sm lg:text-[3.25rem] lg:leading-[1.05] font-semibold text-snow mb-3">
            AI 代理人組織圖
          </h1>
          <p className="text-body-lg leading-body-lg tracking-body-lg text-ash">
            tagtech 以虛擬組織的形式運作：由一位人類負責決策，依角色分工的 AI 代理人處理實際業務。這是一套能讓直播、影片製作、開發與分析並行推進的架構。
          </p>
        </div>
      </Reveal>

      <section className="mb-20" aria-labelledby="layers-h">
        <Reveal>
          <h2 id="layers-h" className={`${h2} mb-5`}>組織層級</h2>
          <div className="overflow-x-auto">
            <table className={`w-full ${body} border-collapse`}>
              <thead>
                <tr className={rowBorder}>
                  <th className={`${th} pr-4`}>層級</th>
                  <th className={`${th} pr-4`}>職責</th>
                  <th className={th}>類型</th>
                </tr>
              </thead>
              <tbody>
                {layers.map(({ layer, role, type }) => (
                  <tr key={layer} className={rowBorder}>
                    <td className="py-3 pr-4 font-medium text-snow">{layer}</td>
                    <td className="py-3 pr-4 text-ash">{role}</td>
                    <td className="py-3 text-ash">{type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      <section className="mb-20" aria-labelledby="cxo-h">
        <Reveal>
          <h2 id="cxo-h" className={`${h2} mb-2`}>高階主管（CxO）角色</h2>
          <p className={`${body} text-smoke mb-5`}>
            每個角色一貫負責其領域的決策、執行與品質管理。
          </p>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {cxos.map(({ abbr, emoji, title, dept }, i) => (
            <Reveal key={abbr} delay={(i % 3) * 60}>
              <div className="lift rounded-xl border border-slate-edge bg-charcoal-card px-4 py-3 h-full">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-base">{emoji}</span>
                  <span className={`${body} font-semibold text-snow`}>{abbr}</span>
                </div>
                <p className={`${body} text-ash`}>{title}</p>
                <p className="text-caption leading-caption tracking-caption text-smoke mt-1">{dept}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="ops-h">
        <Reveal>
          <h2 id="ops-h" className={`${h2} mb-4`}>營運方式</h2>
          <div className="rounded-xl border border-slate-edge bg-charcoal-card p-6">
            <p className={`${body} text-ash mb-3`}>
              我們結合了能自動偵測並恢復因錯誤而停滯之任務的監控、以數值檢驗成果的 QA 關卡，以及管理指示與結果的台帳系統，讓人類能專注於決策本身。
            </p>
            <p className={`${body} text-smoke border-l-2 border-slate-edge pl-3`}>
              外部稽核角色以獨立視角內建於組織中，負責毫不留情的審查。
            </p>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
