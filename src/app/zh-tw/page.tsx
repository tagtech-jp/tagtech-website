import type { Metadata } from 'next'
import Link from 'next/link'
import { Reveal, CountUp } from '@/components/motion'
import { Slideshow, LiteYouTube } from '@/components/slideshow'

const description =
  'tagtech 是與 AI 一起打造更快樂每一天的個人事業。事業支柱包括財經 YouTuber 星宮結衣（Hoshimiya Yui）、日本直播平台 Whowatch 的熱門直播與排名網站 Eruran、財報 XBRL 資訊網站個別數字（Kobetsu no Suuji），以及為想贏的直播主打造的策略 App「TagDeck」。tagtech 也營運占卜網站朧月（Oborozuki）並製作 YouTube 影片，打造讓 AI 承擔繁瑣工作、讓人奪回享受喜愛事物之時間的產品。'

export const metadata: Metadata = {
  title: { absolute: 'tagtech | 與AI一起，享受更快樂的每一天。' },
  description,
  alternates: {
    canonical: '/zh-tw/',
    languages: { ja: '/', en: '/en/', zh: '/zh/', 'zh-tw': '/zh-tw/', ko: '/ko/', 'x-default': '/' },
  },
  openGraph: {
    title: 'tagtech | 與AI一起，享受更快樂的每一天。',
    description,
    url: 'https://tagtech.jp/zh-tw/',
    locale: 'zh_TW',
    type: 'website',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: '星宮結衣（Hoshimiya Yui）',
      url: 'https://yui.tagtech.jp',
      inLanguage: 'zh-tw',
      description:
        '銀髮雙馬尾、說關西腔的財經 YouTuber 星宮結衣的官方頁面。她從出處與機制出發解說市場動向、財報與經濟指標，也談甜點、日本搖滾與書籍。',
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'WebSite',
      name: 'Eruran',
      url: 'https://eruran.tagtech.jp',
      inLanguage: 'zh-tw',
      description:
        '一眼掌握日本直播平台 Whowatch 的熱門直播、總排名與各活動排名的排名網站。追蹤喜歡的直播主，掌握活動的走向。',
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'WebSite',
      name: '個別數字（Kobetsu no Suuji）',
      url: 'https://kobetsu.tagtech.jp',
      inLanguage: 'zh-tw',
      description:
        '將財報與揭露文件（EDINET 與 SEC EDGAR）的 XBRL 數字，以同業比較與圖表整理呈現的資訊網站。明示出處與計算公式，堅持呈現事實，而非提供投資建議。',
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'TagDeck',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: 'https://tagdeck.jp',
      inLanguage: 'zh-tw',
      description:
        '為想贏的直播主打造的策略 App。將削減無效直播時間、找到活動致勝之路、加深與觀眾關係、提升直播收益所需的數字，整理成直播中也能一眼掌握的形式。目前免費公開測試中。',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY' },
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'SoftwareApplication',
      name: '朧月（Oborozuki）',
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'Web',
      url: 'https://oborozuki.jp',
      inLanguage: 'zh-tw',
      description:
        '提供 12 星座每日運勢排名、免費塔羅占卜，以及 78 張塔羅牌牌義解說的占卜網站。',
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
  { to: 4, suffix: '', label: '已上線的產品' },
  { to: 4, suffix: '', label: 'YouTube 頻道' },
  { to: 15, suffix: '', label: '每日量測的競爭頻道' },
  { to: 30, suffix: '秒', label: '即可體驗 TagDeck' },
]

const pillars = [
  {
    name: '星宮結衣（Hoshimiya Yui）',
    img: '/images/products/yui-original.webp',
    imgAlt: '星宮結衣的原畫',
    imgFit: 'contain',
    tagline: '財經 YouTuber',
    status: '直播與影片更新中',
    desc: '銀髮雙馬尾、說關西腔的財經 YouTuber。從出處與機制出發解說市場動向、財報與經濟指標，也談甜點、日本搖滾與書籍。',
    links: [
      { label: '星宮結衣的頁面', href: 'https://yui.tagtech.jp/' },
      { label: 'YouTube', href: 'https://www.youtube.com/@hoshimiya_yui77' },
      { label: '在 note 閱讀🌰', href: 'https://note.com/hoshimiya_yui77' },
    ],
  },
  {
    name: 'Eruran',
    img: '/images/products/eruran-1.webp',
    imgFit: 'cover',
    imgAlt: 'Eruran 的熱門直播畫面',
    tagline: '即時查看哪些直播正在升溫',
    status: '已上線',
    desc: '日本直播平台 Whowatch 的熱門直播、總排名與各活動排名，一眼掌握。追蹤喜歡的直播主，掌握活動的走向。',
    links: [{ label: '開啟 Eruran', href: 'https://eruran.tagtech.jp/' }],
  },
  {
    name: '個別數字（Kobetsu no Suuji）',
    img: '/images/products/kobetsu-1.webp',
    imgFit: 'cover',
    imgAlt: '個別數字的同業比較圖表畫面',
    tagline: '並列財報 XBRL 數字的資訊網站',
    status: '已上線',
    desc: '將財報與揭露文件（EDINET 與 SEC EDGAR）的 XBRL 數字，以同業比較與圖表整理呈現。明示出處與計算公式，堅持呈現事實，而非提供投資建議。',
    links: [
      { label: '前往網站', href: 'https://kobetsu.tagtech.jp/' },
      { label: 'YouTube', href: 'https://www.youtube.com/@kobetsu_no_suuji' },
      { label: 'note', href: 'https://note.com/hoshimiya_yui77' },
    ],
  },
  {
    name: 'TagDeck',
    img: '/images/products/tagdeck-1.webp',
    imgFit: 'cover',
    imgAlt: 'TagDeck 的登陸頁面',
    tagline: '為想贏的直播主打造的策略 App',
    status: '公開測試 · 免費',
    desc: '削減無效的直播時間、找到活動致勝之路、加深與觀眾的關係、提升直播收益。TagDeck 將這一切所需的數字，整理成直播中也能一眼掌握的形式。',
    links: [
      { label: '開啟 TagDeck', href: 'https://tagdeck.jp/' },
      { label: '進一步了解', href: '/zh-tw/tagdeck' },
    ],
  },
]

const kobetsuFeatures = [
  {
    title: '同業比較',
    desc: '營業利益率、ROE、自有資本比率等九項核心指標，與同業中位數及四分位距並列呈現。數字大小並不代表好壞。',
  },
  {
    title: '五年趨勢圖表',
    desc: '以五期圖表呈現營收、利潤、現金流與各指標的全年趨勢，也能查看各事業部門的營收與利益率明細。',
  },
  {
    title: '解說卡片',
    desc: '部門利益率、營業現金流對淨利的比率、營運資金周轉天數與股東總回報，依「事實 → 同業比較 → 解讀方式 → 出處」整理呈現。',
  },
  {
    title: '明示出處與計算公式',
    desc: '每個數字都附上來源文件名稱、申報日期與所用公式。僅使用一手揭露文件，且不顯示股價。',
  },
]

const yuiTopics = [
  {
    title: '解說財經與市場',
    desc: '以關西腔從出處與機制出發，解說財報、經濟指標，以及利率與匯率的動向。不做買賣判斷——只談事實與解讀方式。',
  },
  {
    title: '甜點與日本搖滾',
    desc: '她最喜歡的甜點第一名是蒙布朗🌰。也熱愛日本搖滾，包括 syrup16g、kurayamisaka 與 plenty。',
  },
  {
    title: '閱讀與學習',
    desc: '她熱愛書籍與研究，會深入挖掘任何引起她興趣的事物背後的機制。解說最新新聞也是她的專長。',
  },
]

const eruranTabs = [
  {
    title: '熱門直播',
    desc: '在一個清單中查看 Whowatch 上此刻正在升溫的直播。',
  },
  {
    title: '總排名',
    desc: '追蹤 Whowatch 全站排名，找出勢頭正旺的直播主。',
  },
  {
    title: '依活動分類',
    desc: '各活動的排名，讓你關注名次的變化。',
  },
]

/* 產品圖片幻燈片（素材：public/images/products/*.webp）
 * 星宮結衣以原畫本身（不裁切）大圖呈現在下方精選區塊的方形框中；
 * 其他則是真實螢幕截圖的幻燈片（2026-12-16 拍攝，各 1280x720）。 */
const eruranSlides = [
  { src: '/images/products/eruran-1.webp', alt: 'Eruran 的熱門直播分頁，顯示快速上升的關鍵字與摘要卡片' },
  { src: '/images/products/eruran-2.webp', alt: 'Eruran 的總排名分頁，列出名次與點數' },
  { src: '/images/products/eruran-3.webp', alt: 'Eruran 的依活動分類分頁，每個活動各有一張排名卡片' },
]
const kobetsuSlides = [
  { src: '/images/products/kobetsu-1.webp', alt: '個別數字的個股頁面，顯示同業比較核心指標與趨勢圖表' },
  { src: '/images/products/kobetsu-2.webp', alt: '個別數字首頁，顯示個股搜尋與網站說明' },
  { src: '/images/products/kobetsu-3.webp', alt: '個別數字的財報趨勢圖表，顯示淨利與營業現金流的變化' },
]
const tagdeckSlides = [
  { src: '/images/products/tagdeck-1.webp', alt: 'TagDeck 登陸頁面：為想贏的直播主打造的策略 App，附 30 秒體驗版' },
  { src: '/images/products/tagdeck-2.webp', alt: '解說 TagDeck 所提供四種價值的卡片' },
  { src: '/images/products/tagdeck-3.webp', alt: 'TagDeck 公開預覽，輸入 Whowatch ID 即可查看活動名次' },
]
const oborozukiSlides = [
  { src: '/images/products/oborozuki-1.webp', alt: '朧月首頁，顯示今日 12 星座運勢排名' },
  { src: '/images/products/oborozuki-2.webp', alt: '朧月的每日塔羅頁面（免費，一張牌）' },
  { src: '/images/products/oborozuki-3.webp', alt: '朧月的天秤座今日運勢頁面' },
]
const urakickSlides = [
  { src: '/images/products/urakick-1.webp', alt: 'Urakick-dan 官方網站首頁' },
  { src: '/images/products/urakick-2.webp', alt: 'Urakick-dan 官方網站成員頁面，顯示全部 11 位成員的卡片' },
  { src: '/images/products/urakick-3.webp', alt: 'Urakick-dan 官方網站的活動與直播狀態' },
]

const ticker = [
  '財經 YouTuber 星宮結衣🌰',
  'Eruran——熱門直播排名',
  '為想贏的直播主打造的策略 App',
  '削減無效的直播時間',
  '找到活動致勝之路',
  '加深與觀眾的關係',
  '提升直播收益',
  '財報 XBRL 同業比較',
  '五年趨勢圖表',
  '明示出處與計算公式',
  '12 星座運勢排名',
  '78 張塔羅牌牌義',
  '影片製作流程',
]

const tagdeckValues = [
  {
    title: '削減無效的直播時間',
    desc: '依時段統計直播效率，讓你把直播集中在最容易成長的時段。',
  },
  {
    title: '找到活動致勝之路',
    desc: '你的排名、晉級門檻、剩餘時間與最終落點預測，以及與對手的差距，讓你清楚知道現在該做什麼。',
  },
  {
    title: '加深與觀眾的關係',
    desc: '查看每位支持者的貢獻，以及最近沒有支持的常客，作為主動聯繫的契機。觀眾也會留下自己的支持紀錄，讓關係逐步累積。',
  },
  {
    title: '提升直播收益',
    desc: '透過調整節奏與支持者人數的假設模擬，預測最終落點與收益。',
  },
]

const channels = [
  {
    name: 'AI試食會',
    handle: '@aishishokukai',
    href: 'https://www.youtube.com/@aishishokukai',
    desc: '實際試用 AI 工具，並以犀利眼光評測其價格、限制與易用性的解說頻道。',
  },
  {
    name: 'AI副業實驗室',
    handle: '@aifukugyolab1022',
    href: 'https://www.youtube.com/@aifukugyolab1022',
    desc: '以事實為本的市場報導，加上為個人事業主與副業者準備的實用 AI 工具解說。不做買賣判斷——只談數字與出處。',
  },
  {
    name: '星宮結衣（Hoshimiya Yui）',
    handle: '@hoshimiya_yui77',
    href: 'https://www.youtube.com/@hoshimiya_yui77',
    desc: '財經 YouTuber 星宮結衣的專屬頻道。甜點深度專題、日本搖滾解說與最新新聞解說正在製作中。',
  },
  {
    name: '個別數字 │ 財報 XBRL',
    handle: '@kobetsu_no_suuji',
    href: 'https://www.youtube.com/@kobetsu_no_suuji',
    desc: '並列財報與揭露文件數字並附上出處的頻道。不做買賣判斷——只呈現數字與一般的解讀說明。',
  },
]

const pipeline = [
  { step: '腳本', desc: '以一手來源查核事實，並設計有利搜尋的標題與開場鉤子' },
  { step: '配音', desc: '以 TTS 生成旁白，字幕同步至音節層級' },
  { step: '視覺', desc: '讓數字成為主角的數據視覺化，加上輔助畫面' },
  { step: 'QA 關卡', desc: '以機器檢查字幕斷句違規、音訊重疊與無聲空檔' },
  { step: '發布', desc: '從編碼到上傳，全部在電腦上端到端自動化' },
]

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ---------- 群眾募資公告橫幅（頂部） ----------
          CAMPFIRE「即將推出」頁面，12月24日 啟動。
          不要使用暗示贊助已開放的措辭。詳情見下方 #crowdfunding。 */}
      <section
        aria-label="群眾募資啟動公告"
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
                即將推出
              </span>
            </p>
            <p className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow mb-1">
              星宮結衣 🌰 群眾募資將於 12月24日 啟動
            </p>
            <p className={`${body} text-ash`}>
              在 CAMPFIRE 將專案加入最愛，公開時就會收到通知。贊助將於 12月24日 啟動時開放。
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 shrink-0">
            <a
              href="https://camp-fire.jp/projects/1004715/view"
              target="_blank"
              rel="noopener noreferrer"
              className={`${body} ${btnPrimary} inline-block w-full sm:w-auto text-center font-semibold`}
            >
              在 CAMPFIRE 加入最愛 →
            </a>
            <a href="#crowdfunding" className={`${body} ${btnGhost} inline-block w-full sm:w-auto text-center`}>
              進一步了解
            </a>
          </div>
        </div>
      </section>

      {/* ---------- 主視覺 ---------- */}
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
              與 AI 一起打造更快樂生活的個人事業
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="text-display-sm leading-[1.18] tracking-display-sm md:text-display md:leading-[1.08] md:tracking-display font-semibold text-snow mb-6 [text-wrap:balance]">
              與AI一起，享受<span className="grad-text">更快樂的每一天</span>。
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-subheading leading-subheading tracking-subheading text-ash max-w-2xl mx-auto lg:mx-0 mb-10">
              直播、占卜，以及讀懂數字。tagtech 以四大支柱為根基——財經 YouTuber 星宮結衣、日本直播平台 Whowatch 的排名網站 Eruran、財報 XBRL 資訊網站個別數字，以及為想贏的直播主打造的策略 App「TagDeck」——打造讓 AI 承擔繁瑣工作、讓人奪回享受喜愛事物之時間的產品。
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3 mb-12 lg:mb-0">
              <a
                href="https://yui.tagtech.jp/"
                className={`${body} btn-tap rounded-full px-7 py-3 font-semibold text-void transition hover:opacity-90 hover:-translate-y-0.5 w-full sm:w-auto`}
                style={{ background: 'linear-gradient(135deg, #ffffff 0%, #c9d8f5 100%)' }}
              >
                查看星宮結衣🌰 →
              </a>
              <a
                href="https://eruran.tagtech.jp/"
                className={`${body} btn-tap rounded-full px-7 py-3 font-semibold text-[#2a1503] transition hover:opacity-90 hover:-translate-y-0.5 w-full sm:w-auto`}
                style={{ background: 'linear-gradient(135deg, #ffb25e 0%, #ff8a1e 100%)' }}
              >
                查看 Eruran →
              </a>
              <a href="https://tagdeck.jp/" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                用 30 秒體驗 TagDeck →
              </a>
              <a href="#pillars" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                查看事業支柱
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
              首先，星宮結衣 <span className="cue-bounce inline-block">↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* ---------- 星宮結衣精選 ---------- */}
      <section id="yui" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-caption leading-caption tracking-caption font-semibold text-electric-iris text-center lg:text-left mb-3 uppercase">
              精選推薦
            </p>
            <SectionTitle>
              星宮結衣🌰——財經 YouTuber
            </SectionTitle>
            <SectionLead>
              銀髮雙馬尾，說著關西腔。她從出處與機制出發，以淺顯易懂的方式解說市場動向、財報與經濟指標——並將它們與日常生活中的數字連結起來，細到甜點的價格也不放過。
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
                  星宮結衣{' '}
                  <span className="text-ash font-medium">
                    ——財經 YouTuber
                  </span>
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/25 font-semibold`}>
                  直播與影片更新中
                </span>
              </div>

              {/* 原畫以大圖填滿方形框（16:9 的框會在兩側留下空白、看起來變小）。
                  電腦版原畫在左、主題卡片在右；手機版原畫在上方大圖堆疊。 */}
              <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8 items-stretch">
                <figure
                  className="relative aspect-square w-full overflow-hidden rounded-xl border bg-[#0a1a38]"
                  style={{ borderColor: 'rgba(143,176,236,0.35)' }}
                >
                  {/* 靜態匯出，因此使用一般 img 而非 next/image（WebP 最佳化，原畫未修改） */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/products/yui-original.webp"
                    alt="星宮結衣的原畫：銀髮雙馬尾、戴著耳機麥克風與白襯衫，背景是星空、弦月與城市燈火"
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
                title="星宮結衣出道影片"
                poster="/images/products/yui-original.webp"
                posterFit="contain"
                posterAlt="星宮結衣的原畫，出道影片海報"
                className="mb-6 lg:mb-8"
                lang="zh-tw"
              />

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href="https://yui.tagtech.jp/"
                  className={`${bodyLg} btn-tap rounded-full px-9 py-4 font-semibold text-void text-center transition hover:opacity-90 hover:-translate-y-0.5 w-full sm:w-auto`}
                  style={{ background: 'linear-gradient(135deg, #ffffff 0%, #c9d8f5 100%)' }}
                >
                  開啟星宮結衣的頁面 →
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

          <NextCue href="#eruran" label="接下來，Eruran" />
        </div>
      </section>

      {/* ---------- Eruran 精選 ---------- */}
      <section id="eruran" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-caption leading-caption tracking-caption font-semibold text-[#ffb25e] text-center lg:text-left mb-3 uppercase">
              精選推薦
            </p>
            <SectionTitle>
              Eruran——即時查看哪些直播正在升溫
            </SectionTitle>
            <SectionLead>
              Whowatch 的熱門直播、總排名與各活動排名，一眼掌握。在 Eruran 追蹤喜歡的直播主，掌握活動的走向。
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
                    ——Whowatch 排名網站
                  </span>
                </h3>
                <span className={`${chip} text-[#2a1503] font-semibold`} style={{ background: '#ff8a1e' }}>
                  已上線
                </span>
              </div>

              <Slideshow slides={eruranSlides} label="Eruran 螢幕截圖" className="mb-6 lg:mb-8" lang="zh-tw" />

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
                  開啟 Eruran →
                </a>
                <p className="text-caption leading-caption tracking-caption text-smoke text-center sm:text-left">
                  資料來源均有註明出處，並提供移除申請的聯絡窗口。
                </p>
              </div>
              <div className="mt-6 pt-6 border-t" style={{ borderColor: 'rgba(255,138,30,0.35)' }}>
                <p className={`${body} text-ash mb-3`}>
                  <span className="keep">本報告彙總</span><wbr/><span className="keep">1場</span><wbr/><span className="keep">Fuwatch活動、</span><wbr/><span className="keep">1名直播主的</span><wbr/><span className="keep">排名變化等</span><wbr/><span className="keep">資料。</span><wbr/><span className="keep">BOOTH售價</span><wbr/><span className="keep">¥2,980，</span><wbr/><span className="keep">於目標活動</span><wbr/><span className="keep">結束後</span><wbr/><span className="keep">或中途節點起</span><wbr/><span className="keep">48小時內</span><wbr/><span className="keep">交付。</span>
                </p>
                <a
                  href="https://tagtech-digital.booth.pm/items/9428787"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${body} font-semibold text-[#ffb25e] underline underline-offset-4 hover:opacity-80`}
                >
                  <span className="keep">在 BOOTH</span><wbr/><span className="keep">查看商品頁面 →</span>
                </a>
              </div>
            </article>
          </Reveal>

          <NextCue href="#pillars" label="接下來，tagtech 的事業支柱" />
        </div>
      </section>

      {/* ---------- 事業支柱 ---------- */}
      <section id="pillars" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>事業支柱</Eyebrow>
            <SectionTitle>
              tagtech 的事業支柱
            </SectionTitle>
            <SectionLead>
              財經 YouTuber、Whowatch 排名、財報數字，以及直播現場本身。tagtech 以這些支柱為根基，用數字支持決策。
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

          <NextCue href="#products" label="接下來，產品詳情" />
        </div>
      </section>

      {/* ---------- 跑馬燈 ---------- */}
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

      {/* ---------- 產品 ---------- */}
      <section id="products" className="py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>產品</Eyebrow>
            <SectionTitle>
              產品
            </SectionTitle>
            <SectionLead>
              四款產品已上線，一款籌備中。它們全都共享同一條主軸：用數字支持決策。
            </SectionLead>
          </Reveal>

          {/* TagDeck */}
          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 lg:p-10`}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow">
                  TagDeck{' '}
                  <span className="text-ash font-medium">
                    ——為想贏的直播主打造的策略 App
                  </span>
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/20`}>公開測試 · 免費</span>
              </div>
              <p className={`${bodyLg} text-ash mb-6`}>
                TagDeck 是為想贏的直播主打造的策略 App。削減無效的直播時間、找到活動致勝之路、加深與觀眾的關係、提升直播收益——TagDeck 將這一切所需的數字，整理成直播中也能一眼掌握的形式。無需登入的 30 秒體驗版，讓你直接試用真實畫面。支援電腦與手機，直播中也能用手機查看排名與晉級門檻。
              </p>
              <Slideshow slides={tagdeckSlides} label="TagDeck 螢幕截圖" className="mb-6 lg:mb-8" lang="zh-tw" />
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
                  不只給直播主——給支持觀眾的公開預覽也正在測試中
                </h4>
                <p className={`${body} text-ash`}>
                  無需登入的公開預覽正在測試中。你可以一起追蹤喜歡的直播主在活動中的排名、晉級門檻與剩餘時間。也有觀眾專用的支持頁面，可以查看目標達成進度。在支持頁面上，你可以把自己的支持紀錄——累計點數、參加活動次數與稱號徽章——當作支持護照來查看；活動期間也能看到貢獻點數排行榜（前五名加上你自己的名次，不顯示金額）。跨平台追蹤與開播通知也已上線：可以直接從支持頁面追蹤，無需註冊，開播時會透過瀏覽器通知提醒你（需允許瀏覽器通知；每位直播主每三小時最多通知一次，每天最多十次）。在不支援通知的環境中，追蹤清單裡的「直播中」標示會讓你掌握最新狀況。我們也新增了附過去晉級門檻基準的獎品難度估計、從 Eruran 連結過來的路徑、支持頁面自動取得顯示名稱，以及逐步 ID 設定指南。
                </p>
                <p className={`${body} mt-3`}>
                  <a href="https://tagdeck.jp/preview" className="text-electric-iris underline underline-offset-4 hover:opacity-80">開啟公開預覽 →</a>
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                  開啟 TagDeck →
                </a>
                <Link href="/zh-tw/tagdeck" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                  進一步了解
                </Link>
              </div>
            </article>
          </Reveal>

          {/* 個別數字 */}
          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 lg:p-10`}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow">
                  個別數字{' '}
                  <span className="text-ash font-medium">
                    ——財報 XBRL 資訊網站
                  </span>
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/20`}>
                  已上線 · 免費
                </span>
              </div>
              <p className={`${bodyLg} text-ash mb-6`}>
                將財報與揭露文件（EDINET 與 SEC EDGAR）的 XBRL 數字，以同業比較與圖表整理呈現的資訊網站。每檔個股都並列核心指標、五年趨勢與解說卡片，每個數字都明示出處與計算公式。
              </p>
              <Slideshow slides={kobetsuSlides} label="個別數字螢幕截圖" className="mb-6 lg:mb-8" lang="zh-tw" />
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
                  本站整理揭露的數字，不推薦任何投資決策。不涉及買賣判斷，只分享數字的呈現與一般的解讀說明。
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a href="https://kobetsu.tagtech.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                  開啟個別數字 →
                </a>
                <a href="https://www.youtube.com/@kobetsu_no_suuji" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                  在 YouTube 觀看
                </a>
                <a href="https://note.com/hoshimiya_yui77" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                  在 note 閱讀
                </a>
              </div>
            </article>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {/* 朧月 */}
            <Reveal delay={80}>
              <article className={`${card} h-full`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                    朧月 <span className="text-ash font-medium">——占卜網站</span>
                  </h3>
                  <span className={`${chip} text-snow bg-electric-iris/20`}>已上線</span>
                </div>
                <p className={`${body} text-ash mb-4`}>
                  提供 12 星座每日運勢與塔羅占卜的網站。以免費的星座運勢與塔羅吸引訪客，並販售付費占卜（2,980 日圓）。在電腦與手機上都清晰易讀。
                </p>
                <Slideshow slides={oborozukiSlides} label="朧月螢幕截圖" className="mb-4" lang="zh-tw" />
                <a href="https://oborozuki.jp/" className={link}>
                  開啟朧月 →
                </a>
              </article>
            </Reveal>

            {/* 記帳工具 */}
            <Reveal delay={160}>
              <article className={`${card} h-full`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                    Whowatch 專用記帳工具
                  </h3>
                  <span className={`${chip} text-ash bg-ash/12`}>籌備中</span>
                </div>
                <p className={`${body} text-ash mb-4`}>
                  為 Whowatch 直播主打造的記帳工具，整合直播收益的點數台帳、自動分錄，以及日本藍色申報（青色申告）所需的數字。這是 TagDeck 之後下一個要開發的產品。
                </p>
                <Link href="/zh-tw/contact" className={link}>
                  有興趣嗎？歡迎聯絡我們 →
                </Link>
              </article>
            </Reveal>
          </div>

          <NextCue href="#projects" label="接下來，在此基礎上運作的專案" />
        </div>
      </section>

      {/* ---------- 專案 ---------- */}
      <section id="projects" className="bg-obsidian-canvas py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>專案</Eyebrow>
            <SectionTitle>專案</SectionTitle>
            <SectionLead>
              在真實的直播與影片中驗證產品技術的場所。
            </SectionLead>
          </Reveal>

          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 text-center lg:text-left lg:p-10`}><div className="lg:grid lg:grid-cols-[1fr_auto] lg:gap-12 lg:items-center"><div>
              <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-3">
                財經 YouTuber 專案「星宮結衣」
              </h3>
              <p className={`${body} text-ash mb-3`}>
                銀髮雙馬尾的角色以關西腔與留言互動的直播專案。她最喜歡的甜點第一名是蒙布朗🌰。
              </p>
              <p className={`${body} text-ash mb-6`}>
                對留言的即時反應與真實的現場感，由 tagtech 的 AI 支援技術在背後支撐。TagDeck 的音效連動也正在這些直播中驗證。
              </p>
              </div><div><a href="https://yui.tagtech.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                查看星宮結衣的頁面 →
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
                    在 YouTube 觀看 →
                  </a>
                </article>
              </Reveal>
            ))}
          </div>

          <NextCue href="#works" label="接下來，幕後製作（實績）" />
        </div>
      </section>

      {/* ---------- 製作實績 ---------- */}
      <section id="works" className="bg-obsidian-canvas py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>製作實績</Eyebrow>
            <SectionTitle>製作實績與製作基礎</SectionTitle>
            <SectionLead>
              只介紹已經公開的內容，以數字與機制來說明。
            </SectionLead>
          </Reveal>

          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 lg:p-10`}>
              <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-2">
                影片製作流程
              </h3>
              <p className={`${body} text-ash mb-6`}>
                從腳本到發布全部自動化，每天為四個頻道製作 Shorts 與長影片。品質堅守「絕不廉價」的標準，由機器 QA 把關。
              </p>
              <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
                {pipeline.map(({ step, desc }, i) => (
                  <li key={step} className="relative rounded-lg border border-slate-edge bg-void/40 p-4 lg:p-5">
                    <p className="text-caption leading-caption tracking-caption text-electric-iris font-semibold mb-1">
                      步驟 {i + 1}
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
                  直播與 YouTube 數據分析基礎
                </h3>
                <p className={`${body} text-ash`}>
                  Whowatch 直播的排名、晉級門檻與對戰結果會自動統計，並在每次直播後製成報告。在 YouTube 上，我們每天量測自家的四個頻道與 15 個競爭頻道，將能帶來成長的模式回饋到製作標準中。
                </p>
              </article>
            </Reveal>
            <Reveal delay={160}>
              <article className={`${card} h-full`}>
                <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-2">
                  直播支援系統
                </h3>
                <p className={`${body} text-ash`}>
                  贊助觸發音效與畫面的系統、即時新聞機器人、留言串接——全都自行開發並在真實直播中運作。TagDeck 的功能，正是誕生於這個現場發現的問題。
                </p>
              </article>
            </Reveal>
          </div>

          <Reveal delay={80}>
            <article className={`${card} mt-6`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                  Urakick-dan 官方網站
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/20`}>已上線</span>
              </div>
              <p className={`${body} text-ash mb-4`}>
                直播主團體 Urakick-dan 的官方網站。11 位以 Whowatch 為主要活動據點的成員齊聚一堂，要讓 Kick 熱鬧起來；網站列出了他們的活動、成員與規則。每位成員的直播狀態每分鐘自動更新，一眼就能看出現在誰正在直播。
              </p>
              <Slideshow slides={urakickSlides} label="Urakick-dan 官方網站螢幕截圖" className="mb-4" lang="zh-tw" />
              <a href="https://urakick.tagtech.jp/" className={link}>
                開啟 Urakick-dan 官方網站 →
              </a>
            </article>
          </Reveal>

          <NextCue href="#pricing" label="最後，價格" />
        </div>
      </section>

      {/* ---------- 價格 ---------- */}
      <section id="pricing" className="py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>價格</Eyebrow>
            <SectionTitle>價格</SectionTitle>
          </Reveal>
          <Reveal delay={80}>
            <div className={`${card} max-w-2xl lg:max-w-3xl mx-auto text-center lg:p-12`}>
              <p className="text-heading leading-heading font-semibold text-snow mb-2">
                公開測試期間，<span className="grad-text">所有功能免費</span>
              </p>
              <p className={`${body} text-ash mb-6`}>
                TagDeck 目前公開測試中，所有功能皆可免費使用。朧月的星座運勢與基本塔羅免費，個別數字的個股頁面也免費公開。付費方案成形後會在本頁公布。
              </p>
              <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                免費體驗 TagDeck →
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- 群眾募資即將啟動 ----------
          CAMPFIRE「即將推出」頁面（2026-12-17 確認），2026-12-24 啟動。
          主按鈕前往 CAMPFIRE 專案頁面（加入最愛以接收啟動通知）；
          支持意願問卷為次要按鈕。啟動前不要使用暗示贊助已開放的措辭。 */}
      <section id="crowdfunding" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>群眾募資</Eyebrow>
            <SectionTitle>
              群眾募資將於 12月24日 啟動
            </SectionTitle>
          </Reveal>
          <Reveal delay={80}>
            <div className={`${card} max-w-2xl lg:max-w-3xl mx-auto text-center lg:p-12`}>
              <span className={`${chip} text-snow bg-electric-iris/20 mb-4`}>
                即將推出
              </span>
              <p className={`${body} text-ash mb-6`}>
                以「完成星宮結衣，並穩定直播」為主題，我們在 CAMPFIRE 的群眾募資——基本目標 50 萬日圓（All-or-Nothing，未達標全額退款），延伸目標 500 萬日圓——將於平安夜 12月24日 啟動。專案頁面目前為「即將推出」狀態，也有 500 日圓的純支持方案。將專案加入最愛，公開時就會收到電子郵件通知。
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
                <a
                  href="https://camp-fire.jp/projects/1004715/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${body} ${btnPrimary} inline-block w-full sm:w-auto`}
                >
                  在 CAMPFIRE 加入最愛 →
                </a>
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSfXc9hGtVQSKDyfUOenCeJDta2Xlo2yWWIPGgbmwvkKYW0p7Q/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${body} ${btnGhost} inline-block w-full sm:w-auto`}
                >
                  回答 1 分鐘支持意願問卷
                </a>
              </div>
              <p className="text-caption leading-caption tracking-caption text-smoke">
                贊助將於 12月24日 啟動時開放。開始日期可能依準備狀況而變動。
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- 最終 CTA ---------- */}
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
              首先，給 TagDeck 30 秒。
            </h2>
            <p className={`${bodyLg} text-ash max-w-xl mx-auto mb-8`}>
              體驗版無需註冊。親身感受當直播決策以數字呈現時，是什麼樣的體驗。
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 max-w-md sm:max-w-none mx-auto">
              <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                開啟 TagDeck 體驗版 →
              </a>
              <Link href="/zh-tw/contact" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                聯絡我們
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
