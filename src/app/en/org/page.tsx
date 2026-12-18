import type { Metadata } from 'next'
import { Reveal } from '@/components/motion'

export const metadata: Metadata = {
  alternates: {
    canonical: '/en/org/',
    languages: { ja: '/org/', en: '/en/org/', zh: '/zh/org/', 'zh-tw': '/zh-tw/org/', ko: '/ko/org/', 'x-default': '/org/' },
  },
  title: 'Organization',
  description:
    'The organization of tagtech — a virtual organization in which AI agents divided by role handle the practical work under the decision-making of a single human.',
  openGraph: {
    title: 'Organization | tagtech',
    description: 'A virtual organization run by the decision-making of a single human and role-based AI agents.',
    url: 'https://tagtech.jp/en/org/',
    locale: 'en_US',
  },
}

const cxos = [
  { abbr: 'CEO',  emoji: '👑', title: 'Chief Executive Officer',           dept: 'Company-wide strategy and decision-making' },
  { abbr: 'COO',  emoji: '🏃', title: 'Chief Operating Officer',           dept: 'Business operations and execution management' },
  { abbr: 'CTO',  emoji: '⚙️', title: 'Chief Technology Officer',          dept: 'Engineering and infrastructure' },
  { abbr: 'CFO',  emoji: '💰', title: 'Chief Financial Officer',           dept: 'Finance and revenue management' },
  { abbr: 'CMO',  emoji: '📢', title: 'Chief Marketing Officer',           dept: 'Marketing and social media' },
  { abbr: 'CSO',  emoji: '♟️', title: 'Chief Strategy Officer',            dept: 'Business strategy and roadmap' },
  { abbr: 'CPO',  emoji: '🛠️', title: 'Chief Product Officer',             dept: 'Product design' },
  { abbr: 'CCO',  emoji: '🎨', title: 'Chief Creative Officer',            dept: 'Content production and quality' },
  { abbr: 'CHRO', emoji: '🫂', title: 'Chief Human Resources Officer',     dept: 'Organization design and AI agent management' },
  { abbr: 'CLO',  emoji: '⚖️', title: 'Chief Legal Officer',               dept: 'Legal affairs and compliance' },
  { abbr: 'CIO',  emoji: '📡', title: 'Chief Information Officer',         dept: 'Information gathering and media' },
  { abbr: 'CISO', emoji: '🛡️', title: 'Chief Information Security Officer', dept: 'Security and risk management' },
  { abbr: 'CDO',  emoji: '📊', title: 'Chief Data Officer',                dept: 'Data analysis and visualization' },
  { abbr: 'CBO',  emoji: '💼', title: 'Chief Business Development Officer', dept: 'Business development and partnerships' },
  { abbr: 'CAO',  emoji: '🗂️', title: 'Chief Administrative Officer',      dept: 'Administrative work and coordination' },
]

const layers = [
  { layer: 'Decision-maker', role: 'Business direction and final decisions', type: 'One human' },
  { layer: 'CxO (role agents)', role: 'Policy and quality control for each domain', type: 'AI agents' },
  { layer: 'Execution agents', role: 'Practical work such as production, development, and analysis', type: 'AI agents' },
  { layer: 'Monitoring and audit', role: 'Stall detection, automatic recovery, and unflinching review', type: 'AI agents + automation' },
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
            AI Agent Organization Chart
          </h1>
          <p className="text-body-lg leading-body-lg tracking-body-lg text-ash">
            tagtech is run as a virtual organization in which AI agents
            divided by role handle the practical work under the
            decision-making of a single human. It is a structure for running
            streaming, video production, development, and analysis in
            parallel.
          </p>
        </div>
      </Reveal>

      <section className="mb-20" aria-labelledby="layers-h">
        <Reveal>
          <h2 id="layers-h" className={`${h2} mb-5`}>Organizational Layers</h2>
          <div className="overflow-x-auto">
            <table className={`w-full ${body} border-collapse`}>
              <thead>
                <tr className={rowBorder}>
                  <th className={`${th} pr-4`}>Layer</th>
                  <th className={`${th} pr-4`}>Role</th>
                  <th className={th}>Type</th>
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
          <h2 id="cxo-h" className={`${h2} mb-2`}>Executive (CxO) Roles</h2>
          <p className={`${body} text-smoke mb-5`}>
            Each role consistently handles decision-making, execution, and
            quality control for its domain.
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
          <h2 id="ops-h" className={`${h2} mb-4`}>How Operations Work</h2>
          <div className="rounded-xl border border-slate-edge bg-charcoal-card p-6">
            <p className={`${body} text-ash mb-3`}>
              We combine monitoring that automatically detects and recovers
              tasks stalled by errors, QA gates that inspect deliverables
              numerically, and a ledger system that manages instructions and
              results, so that the human can concentrate on decisions alone.
            </p>
            <p className={`${body} text-smoke border-l-2 border-slate-edge pl-3`}>
              The external audit role is built in as an independent
              perspective responsible for unflinching review.
            </p>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
