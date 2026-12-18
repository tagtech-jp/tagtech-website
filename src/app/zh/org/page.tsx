import type { Metadata } from 'next'
import { Reveal } from '@/components/motion'

export const metadata: Metadata = {
  alternates: {
    canonical: '/zh/org/',
    languages: { ja: '/org/', en: '/en/org/', zh: '/zh/org/', 'zh-tw': '/zh-tw/org/', ko: '/ko/org/', 'x-default': '/org/' },
  },
  title: '组织架构',
  description:
    'tagtech的组织——一个虚拟组织，由按角色分工的AI智能体在一名人类的决策之下处理实际工作。',
  openGraph: {
    title: '组织架构 | tagtech',
    description: '由一名人类的决策与按角色分工的AI智能体运行的虚拟组织。',
    url: 'https://tagtech.jp/zh/org/',
    locale: 'zh_CN',
  },
}

const cxos = [
  { abbr: 'CEO',  emoji: '👑', title: '首席执行官',           dept: '全公司战略与决策' },
  { abbr: 'COO',  emoji: '🏃', title: '首席运营官',           dept: '业务运营与执行管理' },
  { abbr: 'CTO',  emoji: '⚙️', title: '首席技术官',          dept: '工程与基础设施' },
  { abbr: 'CFO',  emoji: '💰', title: '首席财务官',           dept: '财务与收入管理' },
  { abbr: 'CMO',  emoji: '📢', title: '首席营销官',           dept: '营销与社交媒体' },
  { abbr: 'CSO',  emoji: '♟️', title: '首席战略官',            dept: '业务战略与路线图' },
  { abbr: 'CPO',  emoji: '🛠️', title: '首席产品官',             dept: '产品设计' },
  { abbr: 'CCO',  emoji: '🎨', title: '首席创意官',            dept: '内容制作与品质' },
  { abbr: 'CHRO', emoji: '🫂', title: '首席人力资源官',     dept: '组织设计与AI智能体管理' },
  { abbr: 'CLO',  emoji: '⚖️', title: '首席法务官',               dept: '法务与合规' },
  { abbr: 'CIO',  emoji: '📡', title: '首席信息官',         dept: '信息收集与媒体' },
  { abbr: 'CISO', emoji: '🛡️', title: '首席信息安全官', dept: '安全与风险管理' },
  { abbr: 'CDO',  emoji: '📊', title: '首席数据官',                dept: '数据分析与可视化' },
  { abbr: 'CBO',  emoji: '💼', title: '首席业务发展官', dept: '业务发展与合作伙伴关系' },
  { abbr: 'CAO',  emoji: '🗂️', title: '首席行政官',      dept: '行政工作与协调' },
]

const layers = [
  { layer: '决策者', role: '业务方向与最终决策', type: '一名人类' },
  { layer: 'CxO（角色智能体）', role: '各领域的方针与品质把控', type: 'AI智能体' },
  { layer: '执行智能体', role: '制作、开发、分析等实际工作', type: 'AI智能体' },
  { layer: '监测与审计', role: '停滞检测、自动恢复与毫不留情的审查', type: 'AI智能体 + 自动化' },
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
            AI智能体组织架构图
          </h1>
          <p className="text-body-lg leading-body-lg tracking-body-lg text-ash">
            tagtech以虚拟组织的形式运行：按角色分工的AI智能体在一名人类决策者的决策之下处理实际工作。这是一种让直播、视频制作、开发与分析并行运行的结构。
          </p>
        </div>
      </Reveal>

      <section className="mb-20" aria-labelledby="layers-h">
        <Reveal>
          <h2 id="layers-h" className={`${h2} mb-5`}>组织层级</h2>
          <div className="overflow-x-auto">
            <table className={`w-full ${body} border-collapse`}>
              <thead>
                <tr className={rowBorder}>
                  <th className={`${th} pr-4`}>层级</th>
                  <th className={`${th} pr-4`}>职责</th>
                  <th className={th}>类型</th>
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
          <h2 id="cxo-h" className={`${h2} mb-2`}>高管（CxO）角色</h2>
          <p className={`${body} text-smoke mb-5`}>
            每个角色一贯负责其领域的决策、执行与品质把控。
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
          <h2 id="ops-h" className={`${h2} mb-4`}>运营方式</h2>
          <div className="rounded-xl border border-slate-edge bg-charcoal-card p-6">
            <p className={`${body} text-ash mb-3`}>
              我们结合自动检测并恢复因错误停滞任务的监测、以数字检查交付物的质量关卡，以及管理指示与结果的台账系统，让人类只需专注于决策。
            </p>
            <p className={`${body} text-smoke border-l-2 border-slate-edge pl-3`}>
              外部审计角色作为独立视角内建其中，负责毫不留情的审查。
            </p>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
