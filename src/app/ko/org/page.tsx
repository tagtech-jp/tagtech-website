import type { Metadata } from 'next'
import { Reveal } from '@/components/motion'

export const metadata: Metadata = {
  alternates: {
    canonical: '/ko/org/',
    languages: { ja: '/org/', en: '/en/org/', zh: '/zh/org/', 'zh-tw': '/zh-tw/org/', ko: '/ko/org/', 'x-default': '/org/' },
  },
  title: '조직',
  description:
    'tagtech의 조직 — 한 사람의 의사결정 아래 역할별로 나뉜 AI 에이전트들이 실무를 맡는 가상 조직입니다.',
  openGraph: {
    title: '조직 | tagtech',
    description: '한 사람의 의사결정과 역할별 AI 에이전트로 운영되는 가상 조직입니다.',
    url: 'https://tagtech.jp/ko/org/',
    locale: 'ko_KR',
  },
}

const cxos = [
  { abbr: 'CEO',  emoji: '👑', title: '최고경영자',           dept: '전사 전략과 의사결정' },
  { abbr: 'COO',  emoji: '🏃', title: '최고운영책임자',           dept: '사업 운영과 실행 관리' },
  { abbr: 'CTO',  emoji: '⚙️', title: '최고기술책임자',          dept: '엔지니어링과 인프라' },
  { abbr: 'CFO',  emoji: '💰', title: '최고재무책임자',           dept: '재무와 수익 관리' },
  { abbr: 'CMO',  emoji: '📢', title: '최고마케팅책임자',           dept: '마케팅과 소셜 미디어' },
  { abbr: 'CSO',  emoji: '♟️', title: '최고전략책임자',            dept: '사업 전략과 로드맵' },
  { abbr: 'CPO',  emoji: '🛠️', title: '최고제품책임자',             dept: '제품 설계' },
  { abbr: 'CCO',  emoji: '🎨', title: '최고크리에이티브책임자',            dept: '콘텐츠 제작과 품질' },
  { abbr: 'CHRO', emoji: '🫂', title: '최고인사책임자',     dept: '조직 설계와 AI 에이전트 관리' },
  { abbr: 'CLO',  emoji: '⚖️', title: '최고법무책임자',               dept: '법무와 컴플라이언스' },
  { abbr: 'CIO',  emoji: '📡', title: '최고정보책임자',         dept: '정보 수집과 미디어' },
  { abbr: 'CISO', emoji: '🛡️', title: '최고정보보안책임자', dept: '보안과 리스크 관리' },
  { abbr: 'CDO',  emoji: '📊', title: '최고데이터책임자',                dept: '데이터 분석과 시각화' },
  { abbr: 'CBO',  emoji: '💼', title: '최고사업개발책임자', dept: '사업 개발과 파트너십' },
  { abbr: 'CAO',  emoji: '🗂️', title: '최고행정책임자',      dept: '행정 업무와 조정' },
]

const layers = [
  { layer: '의사결정자', role: '사업 방향과 최종 결정', type: '사람 한 명' },
  { layer: 'CxO(역할 에이전트)', role: '영역별 방침과 품질 관리', type: 'AI 에이전트' },
  { layer: '실행 에이전트', role: '제작, 개발, 분석 등 실무', type: 'AI 에이전트' },
  { layer: '모니터링과 감사', role: '정체 감지, 자동 복구, 타협 없는 검토', type: 'AI 에이전트 + 자동화' },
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
            AI 에이전트 조직도
          </h1>
          <p className="text-body-lg leading-body-lg tracking-body-lg text-ash">
            tagtech는 한 사람의 의사결정 아래 역할별로 나뉜 AI
            에이전트들이 실무를 맡는 가상 조직으로 운영됩니다. 방송,
            영상 제작, 개발, 분석을 병행하기 위한 구조입니다.
          </p>
        </div>
      </Reveal>

      <section className="mb-20" aria-labelledby="layers-h">
        <Reveal>
          <h2 id="layers-h" className={`${h2} mb-5`}>조직 계층</h2>
          <div className="overflow-x-auto">
            <table className={`w-full ${body} border-collapse`}>
              <thead>
                <tr className={rowBorder}>
                  <th className={`${th} pr-4`}>계층</th>
                  <th className={`${th} pr-4`}>역할</th>
                  <th className={th}>유형</th>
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
          <h2 id="cxo-h" className={`${h2} mb-2`}>경영진(CxO) 역할</h2>
          <p className={`${body} text-smoke mb-5`}>
            각 역할은 자기 영역의 의사결정, 실행, 품질 관리를 일관되게 맡습니다.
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
          <h2 id="ops-h" className={`${h2} mb-4`}>운영 방식</h2>
          <div className="rounded-xl border border-slate-edge bg-charcoal-card p-6">
            <p className={`${body} text-ash mb-3`}>
              오류로 멈춘 작업을 자동으로 감지하고 복구하는 모니터링,
              산출물을 수치로 검사하는 QA 게이트, 지시와 결과를 관리하는
              장부 시스템을 결합해 사람은 결정에만 집중할 수 있게 합니다.
            </p>
            <p className={`${body} text-smoke border-l-2 border-slate-edge pl-3`}>
              외부 감사 역할은 타협 없는 검토를 맡는 독립적인 관점으로 내장되어 있습니다.
            </p>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
