import type { Metadata } from 'next'
import Link from 'next/link'
import { Reveal, CountUp } from '@/components/motion'
import { Slideshow, LiteYouTube } from '@/components/slideshow'

const description =
  'tagtech是一家与AI一起打造更快乐日常的个人事业。支柱包括财经YouTuber星宫结衣（Hoshimiya Yui）、日本直播平台Whowatch的热门直播与排行榜网站Eruran、财报XBRL信息网站个别数字（Kobetsu no Suuji），以及面向想赢的主播的策略应用TagDeck。tagtech还运营占卜网站朦胧月（Oborozuki）并制作YouTube视频，打造让AI承担繁琐工作、把时间还给人们去享受所爱之事的产品。'

export const metadata: Metadata = {
  title: { absolute: 'tagtech | 与AI一起，享受更快乐的每一天。' },
  description,
  alternates: {
    canonical: '/zh/',
    languages: { ja: '/', en: '/en/', zh: '/zh/', 'zh-tw': '/zh-tw/', ko: '/ko/', 'x-default': '/' },
  },
  openGraph: {
    title: 'tagtech | 与AI一起，享受更快乐的每一天。',
    description,
    url: 'https://tagtech.jp/zh/',
    locale: 'zh_CN',
    type: 'website',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: '星宫结衣',
      url: 'https://yui.tagtech.jp',
      inLanguage: 'zh',
      description:
        '银色双马尾、说关西腔的财经YouTuber星宫结衣（Hoshimiya Yui）的官方页面。她从出处与机制出发讲解行情走势、财报与经济指标，也聊甜点、日本摇滚与书籍。',
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'WebSite',
      name: 'Eruran',
      url: 'https://eruran.tagtech.jp',
      inLanguage: 'zh',
      description:
        '排行榜网站，可一目了然地查看日本直播平台Whowatch的热门直播、综合排行榜与各活动排行榜。关注喜欢的主播，随时掌握活动走向。',
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'WebSite',
      name: '个别数字',
      url: 'https://kobetsu.tagtech.jp',
      inLanguage: 'zh',
      description:
        '将财报与披露文件（EDINET、SEC EDGAR）中的XBRL数字通过同行比较与图表加以整理的信息网站。注明出处与计算公式，只呈现事实，不提供投资建议。',
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'TagDeck',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: 'https://tagdeck.jp',
      inLanguage: 'zh',
      description:
        '面向想赢的主播的策略应用。把减少无效直播时间、看清活动致胜路径、加深与观众的联系、提升直播收益所需的数字，整理成直播中也能一眼看懂的形式。现正免费公开测试。',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY' },
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'SoftwareApplication',
      name: '朦胧月',
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'Web',
      url: 'https://oborozuki.jp',
      inLanguage: 'zh',
      description:
        '占卜网站，提供十二星座每日运势排行榜、免费塔罗占卜，以及全部78张塔罗牌的牌意解说。',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY' },
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
  ],
}

const body = 'text-body leading-body tracking-body'
const bodyLg = 'text-body-lg leading-body-lg tracking-body-lg'
const card = 'lift bg-charcoal-card border border-slate-edge rounded-xl p-5 sm:p-6 lg:p-8'
const chip =
  'inline-block rounded-full px-[10px] py-1 text-caption leading-caption tracking-caption font-medium'
const link = `${body} text-electric-iris underline-offset-4 hover:underline`
const btnPrimary =
  'btn-tap rounded-full bg-snow px-7 py-3 font-medium text-void transition hover:opacity-90 hover:-translate-y-0.5'
const btnGhost =
  'btn-tap rounded-full border border-slate-edge px-7 py-3 font-medium text-snow transition hover:border-electric-iris hover:-translate-y-0.5'

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-caption leading-caption tracking-caption font-semibold text-electric-iris text-center lg:text-left mb-3 uppercase">
      {children}
    </p>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-heading leading-heading tracking-heading lg:text-[2rem] lg:leading-[1.2] font-semibold text-center lg:text-left text-snow mb-4">
      {children}
    </h2>
  )
}

function SectionLead({ children }: { children: React.ReactNode }) {
  return <p className={`${bodyLg} text-ash text-center lg:text-left max-w-2xl mx-auto lg:mx-0 mb-10 lg:mb-14`}>{children}</p>
}

function NextCue({ href, label }: { href: string; label: string }) {
  return (
    <div className="text-center lg:text-left mt-12 lg:mt-16">
      <a href={href} className={`${body} text-smoke hover:text-snow transition-colors`}>
        {label} <span className="cue-bounce inline-block">↓</span>
      </a>
    </div>
  )
}

const stats = [
  { to: 4, suffix: '', label: '已上线产品' },
  { to: 4, suffix: '', label: 'YouTube频道' },
  { to: 15, suffix: '', label: '每日监测的同类频道' },
  { to: 30, suffix: '秒', label: '即可体验TagDeck演示' },
]

const pillars = [
  {
    name: '星宫结衣',
    img: '/images/products/yui-original.webp',
    imgAlt: '星宫结衣的原画',
    imgFit: 'contain',
    tagline: '财经YouTuber',
    status: '直播与视频更新中',
    desc: '银色双马尾、说关西腔的财经YouTuber。从出处与机制出发讲解行情走势、财报与经济指标，也聊甜点、日本摇滚与书籍。',
    links: [
      { label: "星宫结衣的页面", href: 'https://yui.tagtech.jp/' },
      { label: 'YouTube', href: 'https://www.youtube.com/@hoshimiya_yui77' },
      { label: '在note阅读🌰', href: 'https://note.com/hoshimiya_yui77' },
    ],
  },
  {
    name: 'Eruran',
    img: '/images/products/eruran-1.webp',
    imgFit: 'cover',
    imgAlt: 'Eruran的热门直播画面',
    tagline: '一眼看清此刻正火的直播',
    status: '已上线',
    desc: '日本直播平台Whowatch的热门直播、综合排行榜与各活动排行榜，一目了然。关注喜欢的主播，随时掌握活动走向。',
    links: [{ label: '打开Eruran', href: 'https://eruran.tagtech.jp/' }],
  },
  {
    name: '个别数字',
    img: '/images/products/kobetsu-1.webp',
    imgFit: 'cover',
    imgAlt: '个别数字的同行比较图表画面',
    tagline: '罗列财报XBRL数字的信息网站',
    status: '已上线',
    desc: '将财报与披露文件（EDINET、SEC EDGAR）中的XBRL数字通过同行比较与图表加以整理。注明出处与计算公式，只呈现事实，不提供投资建议。',
    links: [
      { label: '访问网站', href: 'https://kobetsu.tagtech.jp/' },
      { label: 'YouTube', href: 'https://www.youtube.com/@kobetsu_no_suuji' },
      { label: 'note', href: 'https://note.com/hoshimiya_yui77' },
    ],
  },
  {
    name: 'TagDeck',
    img: '/images/products/tagdeck-1.webp',
    imgFit: 'cover',
    imgAlt: 'TagDeck落地页',
    tagline: '面向想赢的主播的策略应用',
    status: '公开测试 · 免费',
    desc: '减少无效直播时间，看清活动致胜路径，加深与观众的联系，提升直播收益。TagDeck把这一切所需的数字，整理成直播中也能一眼看懂的形式。',
    links: [
      { label: '打开TagDeck', href: 'https://tagdeck.jp/' },
      { label: '了解更多', href: '/zh/tagdeck' },
    ],
  },
]

const kobetsuFeatures = [
  {
    title: '同行比较',
    desc: '营业利润率、ROE、自有资本比率等9项核心指标，与同行中位数及四分位距并列呈现。数字大小并不代表优劣。',
  },
  {
    title: '五年趋势图表',
    desc: '营收、利润、现金流及各项指标的年度趋势，以五期图表呈现。还可以查看各业务板块的营收与利润率明细。',
  },
  {
    title: '解读卡片',
    desc: '板块利润率、经营现金流与净利润之比、营运资金周转天数、股东总回报，按“事实 → 同行比较 → 解读方法 → 出处”的顺序整理。',
  },
  {
    title: '注明出处与计算公式',
    desc: '每个数字都附有出处文件名称、提交日期与所用公式。只采用一手披露文件，不展示股价。',
  },
]

const yuiTopics = [
  {
    title: '财经与行情解读',
    desc: '用关西腔从出处与机制出发，讲解财报、经济指标以及利率与汇率的变动。不做买卖判断，只讲事实与解读方法。',
  },
  {
    title: '甜点与日本摇滚',
    desc: '她最喜欢的甜点是蒙布朗🌰。她也热爱日本摇滚，包括syrup16g、kurayamisaka与plenty。',
  },
  {
    title: '阅读与学习',
    desc: '她热爱书籍与研究，对感兴趣的事物会深挖其背后的机制。解读最新新闻也是她的拿手好戏。',
  },
]

const eruranTabs = [
  {
    title: '热门直播',
    desc: '把Whowatch上此刻正火的直播汇成一份列表，一览无余。',
  },
  {
    title: '综合排行榜',
    desc: '通过Whowatch全站排行榜，发现势头正盛的主播。',
  },
  {
    title: '按活动查看',
    desc: '各活动的排行榜，让你追踪排名的演变。',
  },
]

/* 产品图片幻灯片（素材：public/images/products/*.webp）
 * 星宫结衣以原画本身（不裁剪）大图展示于下方重点推荐区的方形框中；
 * 其余为真实截图幻灯片（拍摄于2026-12-16，各1280x720）。 */
const eruranSlides = [
  { src: '/images/products/eruran-1.webp', alt: "Eruran的热门直播标签页，含热度上升的词条与汇总卡片" },
  { src: '/images/products/eruran-2.webp', alt: "Eruran的综合排行榜标签页，列出名次与积分" },
  { src: '/images/products/eruran-3.webp', alt: "Eruran的按活动标签页，每个活动都有一张排行榜卡片" },
]
const kobetsuSlides = [
  { src: '/images/products/kobetsu-1.webp', alt: '个别数字的个股页面，含同行比较核心指标与趋势图表' },
  { src: '/images/products/kobetsu-2.webp', alt: '个别数字首页，含个股搜索与网站说明' },
  { src: '/images/products/kobetsu-3.webp', alt: '个别数字的财报趋势图表，展示净利润与经营现金流的变化' },
]
const tagdeckSlides = [
  { src: '/images/products/tagdeck-1.webp', alt: 'TagDeck落地页：面向想赢的主播的策略应用，附30秒演示' },
  { src: '/images/products/tagdeck-2.webp', alt: '讲解TagDeck四种价值的卡片' },
  { src: '/images/products/tagdeck-3.webp', alt: "TagDeck公开预览版，输入Whowatch ID即可查看活动排名" },
]
const oborozukiSlides = [
  { src: '/images/products/oborozuki-1.webp', alt: "朦胧月首页，含十二星座今日运势排行榜" },
  { src: '/images/products/oborozuki-2.webp', alt: "朦胧月的每日塔罗页面（免费抽一张）" },
  { src: '/images/products/oborozuki-3.webp', alt: "朦胧月的天秤座今日运势页面" },
]
const urakickSlides = [
  { src: '/images/products/urakick-1.webp', alt: 'Urakick-dan官方网站首页' },
  { src: '/images/products/urakick-2.webp', alt: 'Urakick-dan官方网站成员页面，含全部11名成员的卡片' },
  { src: '/images/products/urakick-3.webp', alt: 'Urakick-dan官方网站的活动与直播状态' },
]

const ticker = [
  '财经YouTuber星宫结衣🌰',
  'Eruran——热门直播排行榜',
  '面向想赢的主播的策略应用',
  '减少无效直播时间',
  '看清活动致胜路径',
  '加深与观众的联系',
  '提升直播收益',
  '财报XBRL同行比较',
  '五年趋势图表',
  '注明出处与计算公式',
  '十二星座运势排行榜',
  '全部78张塔罗牌牌意',
  '视频制作流水线',
]

const tagdeckValues = [
  {
    title: '减少无效直播时间',
    desc: '按时段统计直播效率，让你把直播集中在最容易增长的时段。',
  },
  {
    title: '看清活动致胜路径',
    desc: '你的名次、晋级线、含落点预测的剩余时间，以及与对手的差距，告诉你此刻该做什么。',
  },
  {
    title: '加深与观众的联系',
    desc: "查看每位支持者的贡献，以及最近没有支持的老观众，给你主动联系的契机。观众也会留下支持记录，关系由此不断累积。",
  },
  {
    title: '提升直播收益',
    desc: '通过调整节奏与支持者的假设模拟，预测最终落点与预期收入。',
  },
]

const channels = [
  {
    name: 'AI试食会',
    handle: '@aishishokukai',
    href: 'https://www.youtube.com/@aishishokukai',
    desc: '亲自试用AI工具，以犀利眼光评测其价格、限制与易用性的解说频道。',
  },
  {
    name: 'AI副业实验室',
    handle: '@aifukugyolab1022',
    href: 'https://www.youtube.com/@aifukugyolab1022',
    desc: '面向个体经营者与副业人群的事实性行情报道与实用AI工具解说。不做买卖判断，只讲数字与出处。',
  },
  {
    name: '星宫结衣',
    handle: '@hoshimiya_yui77',
    href: 'https://www.youtube.com/@hoshimiya_yui77',
    desc: "财经YouTuber星宫结衣的专属频道。甜点深挖、日本摇滚解说与最新新闻解读正在制作中。",
  },
  {
    name: '个别数字│财报XBRL',
    handle: '@kobetsu_no_suuji',
    href: 'https://www.youtube.com/@kobetsu_no_suuji',
    desc: '附出处地罗列财报与披露文件数字的频道。不做买卖判断，只呈现数字与通用的解读说明。',
  },
]

const pipeline = [
  { step: '脚本', desc: '以一手出处核实事实，并设计利于搜索的标题与开场钩子' },
  { step: '配音', desc: '用TTS生成旁白，字幕精确同步到音拍' },
  { step: '画面', desc: '以数字为核心的数据可视化，外加辅助镜头' },
  { step: '质量关卡', desc: '机器检查字幕断句违规、音频重叠与静音间隙' },
  { step: '发布', desc: '从编码到上传，全部在电脑上端到端自动化' },
]

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ---------- 众筹上线公告横幅（顶部） ----------
          CAMPFIRE“即将上线”页面，12月24日上线。
          不要使用暗示支持已经开启的措辞。详情见下方 #crowdfunding。 */}
      <section
        aria-label="众筹上线公告"
        className="border-b"
        style={{
          borderColor: 'rgba(255,138,30,0.55)',
          background:
            'linear-gradient(90deg, rgba(86,131,218,0.38) 0%, rgba(86,131,218,0.16) 45%, rgba(255,138,30,0.30) 100%), #0d1526',
        }}
      >
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10 py-5 lg:py-6 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8">
          <div className="flex-1 text-center lg:text-left">
            <p className="mb-2">
              <span className={`${chip} text-[#2a1503] font-semibold`} style={{ background: '#ff8a1e' }}>
                即将上线
              </span>
            </p>
            <p className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow mb-1">
              星宫结衣 🌰 众筹将于12月24日上线
            </p>
            <p className={`${body} text-ash`}>
              在CAMPFIRE收藏该项目，公开时即可收到通知。支持将于12月24日上线时开启。
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 shrink-0">
            <a
              href="https://camp-fire.jp/projects/1004715/view"
              target="_blank"
              rel="noopener noreferrer"
              className={`${body} ${btnPrimary} inline-block w-full sm:w-auto text-center font-semibold`}
            >
              在CAMPFIRE收藏 →
            </a>
            <a href="#crowdfunding" className={`${body} ${btnGhost} inline-block w-full sm:w-auto text-center`}>
              了解更多
            </a>
          </div>
        </div>
      </section>

      {/* ---------- 主视觉 ---------- */}
      <section className="relative overflow-hidden px-5 sm:px-8 lg:px-10 pt-14 sm:pt-16 lg:pt-24 pb-16 lg:pb-28">
        <div
          aria-hidden="true"
          className="aurora pointer-events-none absolute inset-y-0 left-1/2 w-[26%] blur-3xl"
          style={{
            background:
              'linear-gradient(180deg, rgba(86,131,218,0.6) 0%, #ff8964 55%, #ffffff 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="glow-pulse pointer-events-none absolute -bottom-[280px] left-1/2 size-[420px] -translate-x-1/2 rounded-full blur-3xl opacity-60"
          style={{
            background:
              'radial-gradient(circle, rgba(255,170,129,0.55) 0%, rgba(255,218,159,0.3) 45%, transparent 70%)',
          }}
        />
        <div className="relative max-w-[var(--page-max-width)] mx-auto"><div className="grid lg:grid-cols-[1.12fr_0.88fr] lg:gap-16 lg:items-center"><div className="text-center lg:text-left">
          <Reveal>
            <p className={`${body} font-medium text-electric-iris mb-4`}>
              与AI一起打造更快乐生活的个人事业
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="text-display-sm leading-[1.18] tracking-display-sm md:text-display md:leading-[1.08] md:tracking-display font-semibold text-snow mb-6 [text-wrap:balance]">
              与AI一起，享受<span className="grad-text">更快乐的每一天</span>。
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-subheading leading-subheading tracking-subheading text-ash max-w-2xl mx-auto lg:mx-0 mb-10">
              直播、占卜，以及把数字看明白。tagtech以四大支柱为基础——财经YouTuber星宫结衣、日本直播平台Whowatch的排行榜网站Eruran、财报XBRL信息网站个别数字，以及面向想赢的主播的策略应用TagDeck——打造让AI承担繁琐工作、把时间还给人们去享受所爱之事的产品。
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3 mb-12 lg:mb-0">
              <a
                href="https://yui.tagtech.jp/"
                className={`${body} btn-tap rounded-full px-7 py-3 font-semibold text-void transition hover:opacity-90 hover:-translate-y-0.5 w-full sm:w-auto`}
                style={{ background: 'linear-gradient(135deg, #ffffff 0%, #c9d8f5 100%)' }}
              >
                看看星宫结衣🌰 →
              </a>
              <a
                href="https://eruran.tagtech.jp/"
                className={`${body} btn-tap rounded-full px-7 py-3 font-semibold text-[#2a1503] transition hover:opacity-90 hover:-translate-y-0.5 w-full sm:w-auto`}
                style={{ background: 'linear-gradient(135deg, #ffb25e 0%, #ff8a1e 100%)' }}
              >
                看看Eruran →
              </a>
              <a href="https://tagdeck.jp/" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                30秒体验TagDeck →
              </a>
              <a href="#pillars" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                查看支柱
              </a>
            </div>
          </Reveal>
          </div>
          <Reveal delay={400}>
            <div className="stats-panel p-6 sm:p-8 lg:p-10 mt-4 lg:mt-0"><dl className="grid grid-cols-2 gap-x-6 gap-y-8 text-center lg:text-left [text-shadow:0_1px_10px_rgba(0,0,0,0.85)]">
              {stats.map(({ to, suffix, label }) => (
                <div key={label}>
                  <dd className="text-heading leading-heading lg:text-[2.25rem] lg:leading-none font-semibold text-snow">
                    <CountUp to={to} suffix={suffix} />
                  </dd>
                  <dt className="text-caption leading-caption tracking-caption text-ash mt-1">
                    {label}
                  </dt>
                </div>
              ))}
            </dl></div>
          </Reveal></div>
          <div className="mt-12 lg:mt-16 text-center">
            <a href="#yui" className={`${body} text-smoke hover:text-snow transition-colors`}>
              首先，星宫结衣 <span className="cue-bounce inline-block">↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* ---------- 星宫结衣重点推荐 ---------- */}
      <section id="yui" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-caption leading-caption tracking-caption font-semibold text-electric-iris text-center lg:text-left mb-3 uppercase">
              重点推荐
            </p>
            <SectionTitle>
              星宫结衣🌰——财经YouTuber
            </SectionTitle>
            <SectionLead>
              银色双马尾，说关西腔。她从出处与机制出发，用通俗易懂的方式讲解行情走势、财报与经济指标，并把它们与日常生活中的数字联系起来，细到甜点的价格。
            </SectionLead>
          </Reveal>

          <Reveal delay={80}>
            <article
              className="lift rounded-xl border bg-charcoal-card p-5 sm:p-6 lg:p-10"
              style={{
                borderColor: 'rgba(143,176,236,0.5)',
                background:
                  'linear-gradient(160deg, rgba(86,131,218,0.18) 0%, rgba(86,131,218,0.04) 45%, transparent 75%), #111111',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <h3 className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow">
                  星宫结衣{' '}
                  <span className="text-ash font-medium">
                    ——财经YouTuber
                  </span>
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/25 font-semibold`}>
                  直播与视频更新中
                </span>
              </div>

              {/* 原画以大图填满方形框展示（16:9框会在两侧留边、显得小）。
                  电脑端原画在左、话题卡片在右；手机端原画大图堆叠在上方。 */}
              <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8 items-stretch">
                <figure
                  className="relative aspect-square w-full overflow-hidden rounded-xl border bg-[#0a1a38]"
                  style={{ borderColor: 'rgba(143,176,236,0.35)' }}
                >
                  {/* 静态导出，故使用普通img而非next/image（WebP优化，原画不修改） */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/products/yui-original.webp"
                    alt="星宫结衣的原画：银色双马尾，戴着耳机、穿着白衬衫，背景是缀有新月与城市灯火的星空"
                    width={1080}
                    height={1080}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    draggable={false}
                    className="absolute inset-0 h-full w-full object-contain"
                  />
                </figure>

                <div className="grid gap-4 lg:gap-5 content-between">
                  {yuiTopics.map(({ title, desc }) => (
                    <div
                      key={title}
                      className="rounded-lg border bg-void/40 p-4 lg:p-5"
                      style={{ borderColor: 'rgba(143,176,236,0.35)' }}
                    >
                      <h4 className={`${body} font-semibold text-electric-iris mb-1`}>
                        {title}
                      </h4>
                      <p className="text-caption leading-caption tracking-caption text-ash">
                        {desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <LiteYouTube
                videoId="UKlD_p2_OdY"
                title="星宫结衣出道视频"
                poster="/images/products/yui-original.webp"
                posterFit="contain"
                posterAlt="星宫结衣的原画，出道视频海报"
                className="mb-6 lg:mb-8"
                lang="zh"
              />

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href="https://yui.tagtech.jp/"
                  className={`${bodyLg} btn-tap rounded-full px-9 py-4 font-semibold text-void text-center transition hover:opacity-90 hover:-translate-y-0.5 w-full sm:w-auto`}
                  style={{ background: 'linear-gradient(135deg, #ffffff 0%, #c9d8f5 100%)' }}
                >
                  打开星宫结衣的页面 →
                </a>
                <div className="flex flex-wrap justify-center sm:justify-start gap-x-5 gap-y-2">
                  <a href="https://x.com/hoshimiya_yui77" className={link}>
                    X →
                  </a>
                  <a href="https://www.youtube.com/@hoshimiya_yui77" className={link}>
                    YouTube →
                  </a>
                  <a href="https://whowatch.tv/profile/t:hoshimiya_yui77" className={link}>
                    Whowatch →
                  </a>
                </div>
              </div>
            </article>
          </Reveal>

          <NextCue href="#eruran" label="接下来，Eruran" />
        </div>
      </section>

      {/* ---------- Eruran重点推荐 ---------- */}
      <section id="eruran" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-caption leading-caption tracking-caption font-semibold text-[#ffb25e] text-center lg:text-left mb-3 uppercase">
              重点推荐
            </p>
            <SectionTitle>
              Eruran——一眼看清此刻正火的直播
            </SectionTitle>
            <SectionLead>
              Whowatch的热门直播、综合排行榜与各活动排行榜，一目了然。关注喜欢的主播，掌握活动走向，尽在Eruran。
            </SectionLead>
          </Reveal>

          <Reveal delay={80}>
            <article
              className="lift rounded-xl border bg-charcoal-card p-5 sm:p-6 lg:p-10"
              style={{
                borderColor: 'rgba(255,138,30,0.45)',
                background:
                  'linear-gradient(160deg, rgba(255,138,30,0.14) 0%, rgba(255,138,30,0.03) 45%, transparent 75%), #111111',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <h3 className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow">
                  Eruran{' '}
                  <span className="text-ash font-medium">
                    ——Whowatch排行榜网站
                  </span>
                </h3>
                <span className={`${chip} text-[#2a1503] font-semibold`} style={{ background: '#ff8a1e' }}>
                  已上线
                </span>
              </div>

              <Slideshow slides={eruranSlides} label="Eruran截图" className="mb-6 lg:mb-8" lang="zh" />

              <div className="grid sm:grid-cols-3 gap-4 lg:gap-5 mb-6 lg:mb-8">
                {eruranTabs.map(({ title, desc }) => (
                  <div
                    key={title}
                    className="rounded-lg border bg-void/40 p-4 lg:p-5"
                    style={{ borderColor: 'rgba(255,138,30,0.35)' }}
                  >
                    <h4 className={`${body} font-semibold text-[#ffb25e] mb-1`}>
                      {title}
                    </h4>
                    <p className="text-caption leading-caption tracking-caption text-ash">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href="https://eruran.tagtech.jp/"
                  className={`${bodyLg} btn-tap rounded-full px-9 py-4 font-semibold text-[#2a1503] text-center transition hover:opacity-90 hover:-translate-y-0.5 w-full sm:w-auto`}
                  style={{ background: 'linear-gradient(135deg, #ffb25e 0%, #ff8a1e 100%)' }}
                >
                  打开Eruran →
                </a>
                <p className="text-caption leading-caption tracking-caption text-smoke text-center sm:text-left">
                  已注明数据出处，并设有删除请求的联系窗口。
                </p>
              </div>
              <div className="mt-6 pt-6 border-t" style={{ borderColor: 'rgba(255,138,30,0.35)' }}>
                <p className={`${body} text-ash mb-3`}>
                  <span className="keep">本报告汇总</span><wbr/><span className="keep">1场</span><wbr/><span className="keep">Fuwatch活动、</span><wbr/><span className="keep">1名主播的</span><wbr/><span className="keep">排名变化等</span><wbr/><span className="keep">数据。</span><wbr/><span className="keep">BOOTH售价</span><wbr/><span className="keep">¥2,980，</span><wbr/><span className="keep">在目标活动</span><wbr/><span className="keep">结束后</span><wbr/><span className="keep">或中途节点起</span><wbr/><span className="keep">48小时内</span><wbr/><span className="keep">交付。</span>
                </p>
                <a
                  href="https://tagtech-digital.booth.pm/items/9428787"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${body} font-semibold text-[#ffb25e] underline underline-offset-4 hover:opacity-80`}
                >
                  <span className="keep">在BOOTH</span><wbr/><span className="keep">查看商品页面 →</span>
                </a>
              </div>
            </article>
          </Reveal>

          <NextCue href="#pillars" label="接下来，tagtech的支柱" />
        </div>
      </section>

      {/* ---------- 支柱 ---------- */}
      <section id="pillars" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>支柱</Eyebrow>
            <SectionTitle>
              tagtech的支柱
            </SectionTitle>
            <SectionLead>
              财经YouTuber、Whowatch排行榜、财报数字，以及直播现场本身。tagtech以这些支柱为基础，用数字支持决策。
            </SectionLead>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map(({ name, img, imgAlt, imgFit, tagline, status, desc, links }, i) => (
              <Reveal key={name} delay={i * 80}>
                <article className={`${card} h-full flex flex-col`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img}
                    alt={imgAlt}
                    width={1280}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className={`mb-4 aspect-video w-full rounded-lg border border-slate-edge ${
                      imgFit === 'contain' ? 'object-contain bg-[#0a1a38]' : 'object-cover'
                    }`}
                  />
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                      {name}
                    </h3>
                    <span className={`${chip} text-snow bg-electric-iris/20 shrink-0`}>
                      {status}
                    </span>
                  </div>
                  <p className={`${body} font-medium text-electric-iris mb-3`}>
                    {tagline}
                  </p>
                  <p className={`${body} text-ash mb-5`}>
                    {desc}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2">
                    {links.map(({ label, href }) =>
                      href.startsWith('/') ? (
                        <Link key={href} href={href} className={link}>
                          {`${label} →`}
                        </Link>
                      ) : (
                        <a key={href} href={href} className={link}>
                          {`${label} →`}
                        </a>
                      ),
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <NextCue href="#products" label="接下来，产品详情" />
        </div>
      </section>

      {/* ---------- 滚动条 ---------- */}
      <div aria-hidden="true" className="border-y border-slate-edge bg-void py-3 overflow-hidden">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <div key={n} className="flex shrink-0 items-center gap-8 pr-8">
              {ticker.map((t) => (
                <span key={`${n}-${t}`} className="text-caption leading-caption tracking-caption text-smoke whitespace-nowrap">
                  {t} <span className="text-electric-iris">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- 产品 ---------- */}
      <section id="products" className="py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>产品</Eyebrow>
            <SectionTitle>
              产品
            </SectionTitle>
            <SectionLead>
              四款产品已上线，一款正在开发。它们共享同一条主线：用数字支持决策。
            </SectionLead>
          </Reveal>

          {/* TagDeck */}
          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 lg:p-10`}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow">
                  TagDeck{' '}
                  <span className="text-ash font-medium">
                    ——面向想赢的主播的策略应用
                  </span>
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/20`}>公开测试 · 免费</span>
              </div>
              <p className={`${bodyLg} text-ash mb-6`}>
                TagDeck是面向想赢的主播的策略应用。减少无效直播时间，看清活动致胜路径，加深与观众的联系，提升直播收益——TagDeck把这一切所需的数字，整理成直播中也能一眼看懂的形式。无需登录的30秒演示，让你原样体验真实画面。电脑与手机均可使用，直播时也能用手机查看名次与晋级线。
              </p>
              <Slideshow slides={tagdeckSlides} label="TagDeck截图" className="mb-6 lg:mb-8" lang="zh" />
              <div className="grid sm:grid-cols-2 gap-4 lg:gap-5 mb-6 lg:mb-8">
                {tagdeckValues.map(({ title, desc }) => (
                  <div key={title} className="rounded-lg border border-slate-edge bg-void/40 p-4 lg:p-5">
                    <h4 className={`${body} font-semibold text-snow mb-1`}>
                      {title}
                    </h4>
                    <p className="text-caption leading-caption tracking-caption text-ash">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-electric-iris/40 bg-electric-iris/10 p-4 lg:p-6 mb-6 lg:mb-8">
                <h4 className={`${body} font-semibold text-snow mb-1`}>
                  不只面向主播——面向支持观众的公开预览版也在测试中
                </h4>
                <p className={`${body} text-ash`}>
                  无需登录的公开预览版正在测试中。你可以一同追踪喜欢的主播的活动名次、晋级线与剩余时间。还提供面向观众的支持页面，展示目标进度。在支持页面上，你可以把自己的支持记录——累计积分、参与活动次数与称号徽章——当作支持护照来查看；活动期间还能看到贡献积分排行榜（前五名加你自己的名次，不显示金额）。跨平台关注与开播通知也已上线：无需注册即可从支持页面关注，开播时浏览器通知会提醒你（需要浏览器权限；每位主播每三小时最多通知一次，每天最多十次）。在不支持通知的环境下，关注列表中的“直播中”标识会让你随时掌握动态。我们还新增了附带往期晋级线基准的奖品难度估算、来自Eruran的跳转路径、支持页面显示名称自动获取，以及分步ID设置指南。
                </p>
                <p className={`${body} mt-3`}>
                  <a href="https://tagdeck.jp/preview" className="text-electric-iris underline underline-offset-4 hover:opacity-80">打开公开预览版 →</a>
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                  打开TagDeck →
                </a>
                <Link href="/zh/tagdeck" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                  了解更多
                </Link>
              </div>
            </article>
          </Reveal>

          {/* 个别数字 */}
          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 lg:p-10`}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow">
                  个别数字{' '}
                  <span className="text-ash font-medium">
                    ——财报XBRL信息网站
                  </span>
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/20`}>
                  已上线 · 免费
                </span>
              </div>
              <p className={`${bodyLg} text-ash mb-6`}>
                将财报与披露文件（EDINET、SEC EDGAR）中的XBRL数字通过同行比较与图表加以整理的信息网站。为每只个股罗列核心指标、五年趋势与解读卡片，每个数字都注明出处与计算公式。
              </p>
              <Slideshow slides={kobetsuSlides} label="个别数字截图" className="mb-6 lg:mb-8" lang="zh" />
              <div className="grid sm:grid-cols-2 gap-4 lg:gap-5 mb-6 lg:mb-8">
                {kobetsuFeatures.map(({ title, desc }) => (
                  <div key={title} className="rounded-lg border border-slate-edge bg-void/40 p-4 lg:p-5">
                    <h4 className={`${body} font-semibold text-snow mb-1`}>
                      {title}
                    </h4>
                    <p className="text-caption leading-caption tracking-caption text-ash">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-slate-edge bg-void/40 p-4 lg:p-6 mb-6 lg:mb-8">
                <p className={`${body} text-ash`}>
                  本网站整理披露数字，不推荐任何投资决策。不涉及买卖判断，只分享数字的呈现与通用的解读说明。
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a href="https://kobetsu.tagtech.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                  打开个别数字 →
                </a>
                <a href="https://www.youtube.com/@kobetsu_no_suuji" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                  在YouTube观看
                </a>
                <a href="https://note.com/hoshimiya_yui77" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                  在note阅读
                </a>
              </div>
            </article>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {/* 朦胧月 */}
            <Reveal delay={80}>
              <article className={`${card} h-full`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                    朦胧月 <span className="text-ash font-medium">——占卜网站</span>
                  </h3>
                  <span className={`${chip} text-snow bg-electric-iris/20`}>已上线</span>
                </div>
                <p className={`${body} text-ash mb-4`}>
                  提供十二星座每日运势与塔罗占卜的网站。以免费的星座运势与塔罗吸引访客，并销售付费占卜（2,980日元）。电脑与手机上都易于阅读。
                </p>
                <Slideshow slides={oborozukiSlides} label="朦胧月截图" className="mb-4" lang="zh" />
                <a href="https://oborozuki.jp/" className={link}>
                  打开朦胧月 →
                </a>
              </article>
            </Reveal>

            {/* 记账工具 */}
            <Reveal delay={160}>
              <article className={`${card} h-full`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                    Whowatch记账工具
                  </h3>
                  <span className={`${chip} text-ash bg-ash/12`}>筹备中</span>
                </div>
                <p className={`${body} text-ash mb-4`}>
                  为Whowatch主播打造的记账工具，汇集直播收入积分账本、自动记账分录，以及日本青色申告（蓝色申报）所需的数字。这是TagDeck之后下一个要开发的产品。
                </p>
                <Link href="/zh/contact" className={link}>
                  感兴趣？欢迎联系 →
                </Link>
              </article>
            </Reveal>
          </div>

          <NextCue href="#projects" label="接下来，在此基础上运行的项目" />
        </div>
      </section>

      {/* ---------- 项目 ---------- */}
      <section id="projects" className="bg-obsidian-canvas py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>项目</Eyebrow>
            <SectionTitle>项目</SectionTitle>
            <SectionLead>
              在真实直播与视频中检验产品技术的场所。
            </SectionLead>
          </Reveal>

          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 text-center lg:text-left lg:p-10`}><div className="lg:grid lg:grid-cols-[1fr_auto] lg:gap-12 lg:items-center"><div>
              <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-3">
                财经YouTuber项目“星宫结衣”
              </h3>
              <p className={`${body} text-ash mb-3`}>
                银色双马尾的AI角色用关西腔与评论互动的直播项目。她最喜欢的甜点是蒙布朗🌰。
              </p>
              <p className={`${body} text-ash mb-6`}>
                对评论的即时反应与真实的现场感，由tagtech的AI支援技术支撑。TagDeck的音效联动也正在这些直播中验证。
              </p>
              </div><div><a href="https://yui.tagtech.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                看看星宫结衣的页面 →
              </a></div></div>
            </article>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {channels.map(({ name, handle, href, desc }, i) => (
              <Reveal key={handle} delay={i * 80}>
                <article className={`${card} card-flex h-full`}>
                  <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-1">
                    {name}
                  </h3>
                  <p className="text-caption leading-caption tracking-caption text-electric-iris mb-3">{handle}</p>
                  <p className={`${body} text-ash mb-4`}>
                    {desc}
                  </p>
                  <a href={href} className={`${link} card-link`}>
                    在YouTube观看 →
                  </a>
                </article>
              </Reveal>
            ))}
          </div>

          <NextCue href="#works" label="接下来，幕后成果" />
        </div>
      </section>

      {/* ---------- 成果 ---------- */}
      <section id="works" className="bg-obsidian-canvas py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>成果</Eyebrow>
            <SectionTitle>成果与制作基础</SectionTitle>
            <SectionLead>
              只介绍已经公开的内容，并通过数字与机制来说明。
            </SectionLead>
          </Reveal>

          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 lg:p-10`}>
              <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-2">
                视频制作流水线
              </h3>
              <p className={`${body} text-ash mb-6`}>
                从脚本到发布全部自动化，每天为四个频道制作Shorts与长视频。品质坚持“绝不显廉价”的标准，由机器QA把关。
              </p>
              <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
                {pipeline.map(({ step, desc }, i) => (
                  <li key={step} className="relative rounded-lg border border-slate-edge bg-void/40 p-4 lg:p-5">
                    <p className="text-caption leading-caption tracking-caption text-electric-iris font-semibold mb-1">
                      步骤 {i + 1}
                    </p>
                    <h4 className={`${body} font-semibold text-snow mb-1`}>
                      {step}
                    </h4>
                    <p className="text-caption leading-caption tracking-caption text-ash">
                      {desc}
                    </p>
                    {i < pipeline.length - 1 && (
                      <span aria-hidden="true" className="hidden lg:block absolute top-1/2 -right-3 text-electric-iris">
                        →
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </article>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            <Reveal delay={80}>
              <article className={`${card} h-full`}>
                <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-2">
                  直播与YouTube分析基础
                </h3>
                <p className={`${body} text-ash`}>
                  Whowatch直播的名次、晋级线与对战结果会被自动统计，并在每场直播后生成报告。在YouTube上，我们自己的四个频道与15个同类频道每天都会被监测，增长的规律会反馈到制作标准中。
                </p>
              </article>
            </Reveal>
            <Reveal delay={160}>
              <article className={`${card} h-full`}>
                <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-2">
                  直播支援系统
                </h3>
                <p className={`${body} text-ash`}>
                  打赏触发音效与画面的系统、突发新闻机器人、评论联动——全部自主开发并在真实直播中运行。TagDeck的功能，正是源于在这个现场发现的问题。
                </p>
              </article>
            </Reveal>
          </div>

          <Reveal delay={80}>
            <article className={`${card} mt-6`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                  Urakick-dan官方网站
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/20`}>已上线</span>
              </div>
              <p className={`${body} text-ash mb-4`}>
                主播团体Urakick-dan的官方网站。其11名成员主要在Whowatch活动，为活跃Kick而集结；网站列出他们的活动、成员与规则。每位成员的直播状态每分钟自动更新，一眼就能看出谁正在直播。
              </p>
              <Slideshow slides={urakickSlides} label="Urakick-dan官方网站截图" className="mb-4" lang="zh" />
              <a href="https://urakick.tagtech.jp/" className={link}>
                打开Urakick-dan官方网站 →
              </a>
            </article>
          </Reveal>

          <NextCue href="#pricing" label="最后，价格" />
        </div>
      </section>

      {/* ---------- 价格 ---------- */}
      <section id="pricing" className="py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>价格</Eyebrow>
            <SectionTitle>价格</SectionTitle>
          </Reveal>
          <Reveal delay={80}>
            <div className={`${card} max-w-2xl lg:max-w-3xl mx-auto text-center lg:p-12`}>
              <p className="text-heading leading-heading font-semibold text-snow mb-2">
                公开测试期间， <span className="grad-text">全部功能免费</span>
              </p>
              <p className={`${body} text-ash mb-6`}>
                TagDeck目前处于公开测试阶段，所有功能均可免费使用。朦胧月的星座运势与基础塔罗免费。个别数字的个股页面也免费公开。付费方案成形后，将在本页面公布。
              </p>
              <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                免费体验TagDeck →
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- 众筹即将上线 ----------
          CAMPFIRE“即将上线”页面（2026-12-17确认），2026-12-24上线。
          主按钮前往CAMPFIRE项目页面（收藏以接收上线通知）；
          支持意向问卷为次按钮。上线前不要使用暗示支持已经开启的措辞。 */}
      <section id="crowdfunding" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>众筹</Eyebrow>
            <SectionTitle>
              众筹将于12月24日上线
            </SectionTitle>
          </Reveal>
          <Reveal delay={80}>
            <div className={`${card} max-w-2xl lg:max-w-3xl mx-auto text-center lg:p-12`}>
              <span className={`${chip} text-snow bg-electric-iris/20 mb-4`}>
                即将上线
              </span>
              <p className={`${body} text-ash mb-6`}>
                以“完成星宫结衣，稳定直播”为主题，我们的CAMPFIRE众筹——基础目标50万日元（All-or-Nothing，全有或全无）与延伸目标500万日元——将于圣诞夜12月24日启动。项目页面目前处于“即将上线”状态，还设有500日元的纯支持档位。收藏该项目，公开时即可收到邮件通知。
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
                <a
                  href="https://camp-fire.jp/projects/1004715/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${body} ${btnPrimary} inline-block w-full sm:w-auto`}
                >
                  在CAMPFIRE收藏 →
                </a>
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSfXc9hGtVQSKDyfUOenCeJDta2Xlo2yWWIPGgbmwvkKYW0p7Q/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${body} ${btnGhost} inline-block w-full sm:w-auto`}
                >
                  填写1分钟支持意向问卷
                </a>
              </div>
              <p className="text-caption leading-caption tracking-caption text-smoke">
                支持将于12月24日上线时开启。开始日期可能因准备情况而变更。
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- 结尾行动召唤 ---------- */}
      <section className="relative overflow-hidden border-t border-slate-edge py-16 sm:py-20 lg:py-28">
        <div
          aria-hidden="true"
          className="glow-pulse pointer-events-none absolute -top-[200px] left-1/2 size-[400px] -translate-x-1/2 rounded-full blur-2xl"
          style={{
            background: 'radial-gradient(circle, rgba(86,131,218,0.5) 0%, transparent 70%)',
          }}
        />
        <div className="relative max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10 text-center">
          <Reveal>
            <h2 className="text-heading leading-heading tracking-heading lg:text-[2rem] lg:leading-[1.2] font-semibold text-snow mb-4">
              先给TagDeck 30秒。
            </h2>
            <p className={`${bodyLg} text-ash max-w-xl mx-auto mb-8`}>
              演示无需注册。亲自体验一下，当直播决策变得可用数字看清时是什么感觉。
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 max-w-md sm:max-w-none mx-auto">
              <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                打开TagDeck演示 →
              </a>
              <Link href="/zh/contact" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                联系我们
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
