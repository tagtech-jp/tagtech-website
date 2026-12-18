import type { Metadata } from 'next'
import { Reveal } from '@/components/motion'

export const metadata: Metadata = {
  alternates: {
    canonical: '/org/',
    languages: { ja: '/org/', en: '/en/org/', zh: '/zh/org/', 'zh-tw': '/zh-tw/org/', ko: '/ko/org/', 'x-default': '/org/' },
  },
  title: '組織体制',
  description:
    'tagtechの組織体制 — 人間1名の意思決定のもと、役割ごとに分かれたAIエージェントが実務を担う仮想組織の運営体制を公開します。',
  openGraph: {
    title: '組織体制 | tagtech',
    description: '人間1名の意思決定と、役割分担したAIエージェントによる仮想組織の運営体制。',
    url: 'https://tagtech.jp/org/',
  },
}

const cxos = [
  { abbr: 'CEO',  emoji: '👑', title: '最高経営責任者',           dept: '全社戦略・意思決定' },
  { abbr: 'COO',  emoji: '🏃', title: '最高執行責任者',           dept: '事業運営・実行管理' },
  { abbr: 'CTO',  emoji: '⚙️', title: '最高技術責任者',           dept: 'エンジニアリング・インフラ' },
  { abbr: 'CFO',  emoji: '💰', title: '最高財務責任者',           dept: '財務・収益管理' },
  { abbr: 'CMO',  emoji: '📢', title: '最高マーケティング責任者', dept: 'マーケティング・SNS' },
  { abbr: 'CSO',  emoji: '♟️', title: '最高戦略責任者',           dept: '事業戦略・ロードマップ' },
  { abbr: 'CPO',  emoji: '🛠️', title: '最高プロダクト責任者',     dept: 'プロダクト設計' },
  { abbr: 'CCO',  emoji: '🎨', title: '最高クリエイティブ責任者', dept: 'コンテンツ制作・品質' },
  { abbr: 'CHRO', emoji: '🫂', title: '最高人事責任者',           dept: '組織設計・AIエージェント管理' },
  { abbr: 'CLO',  emoji: '⚖️', title: '最高法務責任者',           dept: '法務・コンプライアンス' },
  { abbr: 'CIO',  emoji: '📡', title: '最高情報責任者',           dept: '情報収集・メディア' },
  { abbr: 'CISO', emoji: '🛡️', title: '最高情報セキュリティ責任者', dept: 'セキュリティ・リスク管理' },
  { abbr: 'CDO',  emoji: '📊', title: '最高データ責任者',         dept: 'データ分析・可視化' },
  { abbr: 'CBO',  emoji: '💼', title: '最高事業開発責任者',       dept: '事業開発・提携' },
  { abbr: 'CAO',  emoji: '🗂️', title: '最高管理責任者',           dept: '管理業務・調整' },
]

const layers = [
  { layer: '意思決定者', role: '事業の方向性・最終判断', type: '人間1名' },
  { layer: 'CxO（役割エージェント）', role: '領域ごとの方針・品質管理', type: 'AIエージェント' },
  { layer: '実行エージェント', role: '制作・開発・分析などの実務', type: 'AIエージェント' },
  { layer: '見張り・監査', role: '停止検知・自動復帰・忖度なしのレビュー', type: 'AIエージェント＋自動化' },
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
            <span className="keep"><span className="keep">AIエージェント組織図</span></span>
          </h1>
          <p className="text-body-lg leading-body-lg tracking-body-lg text-ash">
            <span className="keep"><span className="keep"><span className="keep">tagtechは、</span></span></span><wbr/><span className="keep">人間1名の</span><wbr/><span className="keep"><span className="keep"><span className="keep">意思決定のもと、</span></span></span><wbr/><span className="keep">役割ごとに</span><wbr/><span className="keep">分かれた</span><wbr/><span className="keep"><span className="keep"><span className="keep">AIエージェントが</span></span></span><wbr/><span className="keep">実務を</span><wbr/><span className="keep">担う</span><wbr/><span className="keep">仮想組織で</span><wbr/><span className="keep"><span className="keep"><span className="keep">運営しています。</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">配信・動画制作・</span></span><wbr/><span className="keep"><span className="keep">開発・分析を</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">並行して回す</span></span></span><wbr/><span className="keep">ための</span><wbr/><span className="keep">体制です。</span>
          </p>
        </div>
      </Reveal>

      <section className="mb-20" aria-labelledby="layers-h">
        <Reveal>
          <h2 id="layers-h" className={`${h2} mb-5`}>組織階層</h2>
          <div className="overflow-x-auto">
            <table className={`w-full ${body} border-collapse`}>
              <thead>
                <tr className={rowBorder}>
                  <th className={`${th} pr-4`}>階層</th>
                  <th className={`${th} pr-4`}>役割</th>
                  <th className={th}>種別</th>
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
          <h2 id="cxo-h" className={`${h2} mb-2`}><span className="keep">経営幹部</span><wbr/><span className="keep">（CxO）</span><wbr/><span className="keep">ロール</span></h2>
          <p className={`${body} text-smoke mb-5`}>
            <span className="keep">各ロールは</span><wbr/><span className="keep">担当領域の</span><wbr/><span className="keep"><span className="keep">意思決定・実行・</span></span><wbr/><span className="keep">品質管理を</span><wbr/><span className="keep">一貫して</span><wbr/><span className="keep">担います。</span>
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
          <h2 id="ops-h" className={`${h2} mb-4`}><span className="keep">運用の</span><wbr/><span className="keep">仕組み</span></h2>
          <div className="rounded-xl border border-slate-edge bg-charcoal-card p-6">
            <p className={`${body} text-ash mb-3`}>
              <span className="keep">タスクが</span><wbr/><span className="keep">エラーで</span><wbr/><span className="keep">止まったら</span><wbr/><span className="keep">自動で</span><wbr/><span className="keep">検知して</span><wbr/><span className="keep">復帰させる</span><wbr/><span className="keep">見張り、</span><wbr/><span className="keep">成果物を</span><wbr/><span className="keep">数字で</span><wbr/><span className="keep">検査する</span><wbr/><span className="keep"><span className="keep"><span className="keep">QAゲート、</span></span></span><wbr/><span className="keep">指示と</span><wbr/><span className="keep">結果を</span><wbr/><span className="keep">台帳で</span><wbr/><span className="keep">管理する</span><wbr/><span className="keep">仕組みを</span><wbr/><span className="keep"><span className="keep"><span className="keep">組み合わせ、</span></span></span><wbr/><span className="keep">人間は</span><wbr/><span className="keep">判断だけに</span><wbr/><span className="keep">集中できる</span><wbr/><span className="keep">形に</span><wbr/><span className="keep"><span className="keep"><span className="keep">しています。</span></span></span>
            </p>
            <p className={`${body} text-smoke border-l-2 border-slate-edge pl-3`}>
              <span className="keep">社外監査の</span><wbr/><span className="keep">役割は、</span><wbr/><span className="keep">忖度なしの</span><wbr/><span className="keep">レビューを</span><wbr/><span className="keep">担う</span><wbr/><span className="keep">独立した</span><wbr/><span className="keep">視点と</span><wbr/><span className="keep">して</span><wbr/><span className="keep"><span className="keep">組み込んでいます。</span></span>
            </p>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
