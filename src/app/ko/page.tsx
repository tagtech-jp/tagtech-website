import type { Metadata } from 'next'
import Link from 'next/link'
import { Reveal, CountUp } from '@/components/motion'
import { Slideshow, LiteYouTube } from '@/components/slideshow'

const description =
  'tagtech는 AI와 함께 더 즐거운 매일을 만들어 가는 1인 사업입니다. 금융 YouTuber 호시미야 유이(Hoshimiya Yui), 일본 라이브 스트리밍 플랫폼 Whowatch의 화제 방송과 랭킹을 보여 주는 에루란(Eruran), 실적 XBRL 정보 사이트 개별의 숫자(Kobetsu no Suuji), 이기고 싶은 스트리머를 위한 전략 앱 TagDeck가 핵심 축입니다. 운세 사이트 오보로즈키(Oborozuki) 운영과 YouTube 영상 제작도 하며, 번거로운 일을 AI가 맡아 사람들이 좋아하는 일에 쓸 시간을 되찾을 수 있는 제품을 만들고 있습니다.'

export const metadata: Metadata = {
  title: { absolute: 'tagtech | AI와 함께, 더 즐거운 매일을.' },
  description,
  alternates: {
    canonical: '/ko/',
    languages: { ja: '/', en: '/en/', zh: '/zh/', 'zh-tw': '/zh-tw/', ko: '/ko/', 'x-default': '/' },
  },
  openGraph: {
    title: 'tagtech | AI와 함께, 더 즐거운 매일을.',
    description,
    url: 'https://tagtech.jp/ko/',
    locale: 'ko_KR',
    type: 'website',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: '호시미야 유이 (Hoshimiya Yui)',
      url: 'https://yui.tagtech.jp',
      inLanguage: 'ko',
      description:
        '은발 트윈테일, 간사이 사투리의 금융 YouTuber 호시미야 유이의 공식 페이지입니다. 시장 움직임과 기업 실적, 경제지표를 출처와 구조부터 설명하고, 디저트와 일본 록, 책 이야기도 다룹니다.',
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'WebSite',
      name: '에루란 (Eruran)',
      url: 'https://eruran.tagtech.jp',
      inLanguage: 'ko',
      description:
        '일본 라이브 스트리밍 플랫폼 Whowatch의 화제 방송, 전체 랭킹, 이벤트별 랭킹을 한눈에 볼 수 있는 랭킹 사이트입니다. 좋아하는 스트리머를 팔로우하고 이벤트의 흐름을 따라갈 수 있습니다.',
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'WebSite',
      name: '개별의 숫자 (Kobetsu no Suuji)',
      url: 'https://kobetsu.tagtech.jp',
      inLanguage: 'ko',
      description:
        '실적 발표와 공시 문서(EDINET, SEC EDGAR)의 XBRL 수치를 동종 기업 비교와 차트로 정리한 정보 사이트입니다. 출처와 계산식을 밝히며, 투자 조언이 아닌 사실 제시에 머뭅니다.',
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'TagDeck',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: 'https://tagdeck.jp',
      inLanguage: 'ko',
      description:
        '이기고 싶은 스트리머를 위한 전략 앱입니다. 낭비되는 방송 시간을 줄이고, 이벤트에서 이기는 길을 찾고, 시청자와의 관계를 강화하고, 방송 수익성을 높이는 데 필요한 숫자를 방송 중에도 한눈에 파악할 수 있는 형태로 보여 줍니다. 현재 무료 오픈 베타 중입니다.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY' },
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'SoftwareApplication',
      name: '오보로즈키 (Oborozuki)',
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'Web',
      url: 'https://oborozuki.jp',
      inLanguage: 'ko',
      description:
        '12별자리 오늘의 운세 랭킹, 무료 타로, 타로 카드 78장 전체의 의미 해설을 제공하는 운세 사이트입니다.',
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
  { to: 4, suffix: '', label: '운영 중인 제품' },
  { to: 4, suffix: '', label: 'YouTube 채널' },
  { to: 15, suffix: '', label: '매일 측정하는 경쟁 채널' },
  { to: 30, suffix: '초', label: 'TagDeck 데모 체험 시간' },
]

const pillars = [
  {
    name: '호시미야 유이',
    img: '/images/products/yui-original.webp',
    imgAlt: '호시미야 유이의 원화',
    imgFit: 'contain',
    tagline: '금융 YouTuber',
    status: '방송·영상 운영 중',
    desc: '은발 트윈테일, 간사이 사투리의 금융 YouTuber입니다. 시장 움직임과 기업 실적, 경제지표를 출처와 구조부터 설명하고, 디저트와 일본 록, 책 이야기도 다룹니다.',
    links: [
      { label: '호시미야 유이 페이지', href: 'https://yui.tagtech.jp/' },
      { label: 'YouTube', href: 'https://www.youtube.com/@hoshimiya_yui77' },
      { label: 'note에서 읽기🌰', href: 'https://note.com/hoshimiya_yui77' },
    ],
  },
  {
    name: '에루란',
    img: '/images/products/eruran-1.webp',
    imgFit: 'cover',
    imgAlt: '에루란의 화제 방송 화면',
    tagline: '지금 뜨고 있는 방송을 한눈에',
    status: '운영 중',
    desc: '일본 라이브 스트리밍 플랫폼 Whowatch의 화제 방송, 전체 랭킹, 이벤트별 랭킹을 한눈에 볼 수 있습니다. 좋아하는 스트리머를 팔로우하고 이벤트의 흐름을 따라가세요.',
    links: [{ label: '에루란 열기', href: 'https://eruran.tagtech.jp/' }],
  },
  {
    name: '개별의 숫자',
    img: '/images/products/kobetsu-1.webp',
    imgFit: 'cover',
    imgAlt: '개별의 숫자의 동종 기업 비교 차트 화면',
    tagline: '실적 XBRL 수치를 나란히 보여 주는 정보 사이트',
    status: '운영 중',
    desc: '실적 발표와 공시 문서(EDINET, SEC EDGAR)의 XBRL 수치를 동종 기업 비교와 차트로 정리했습니다. 출처와 계산식을 밝히며, 투자 조언이 아닌 사실 제시에 머뭅니다.',
    links: [
      { label: '사이트 보기', href: 'https://kobetsu.tagtech.jp/' },
      { label: 'YouTube', href: 'https://www.youtube.com/@kobetsu_no_suuji' },
      { label: 'note', href: 'https://note.com/hoshimiya_yui77' },
    ],
  },
  {
    name: 'TagDeck',
    img: '/images/products/tagdeck-1.webp',
    imgFit: 'cover',
    imgAlt: 'The TagDeck landing page',
    tagline: '이기고 싶은 스트리머를 위한 전략 앱',
    status: '오픈 베타 · 무료',
    desc: '낭비되는 방송 시간을 줄이고, 이벤트에서 이기는 길을 찾고, 시청자와의 관계를 강화하고, 방송 수익성을 높이세요. TagDeck는 그 모든 숫자를 방송 중에도 한눈에 파악할 수 있는 형태로 보여 줍니다.',
    links: [
      { label: 'TagDeck 열기', href: 'https://tagdeck.jp/' },
      { label: '자세히 보기', href: '/ko/tagdeck' },
    ],
  },
]

const kobetsuFeatures = [
  {
    title: '동종 기업 비교',
    desc: '영업이익률, ROE, 자기자본비율 등 핵심 지표 9개를 동종 기업의 중앙값과 사분위 범위와 함께 보여 줍니다. 숫자가 크거나 작다고 해서 좋거나 나쁜 것은 아닙니다.',
  },
  {
    title: '5개년 추이 차트',
    desc: '매출, 이익, 현금흐름과 각 지표의 연간 추이를 5개 기간 차트로 보여 줍니다. 부문별 매출과 이익률 구성도 확인할 수 있습니다.',
  },
  {
    title: '해설 카드',
    desc: '부문별 이익률, 순이익 대비 영업현금흐름 비율, 운전자본 회전일수, 주주환원 총액을 사실 → 동종 비교 → 읽는 법 → 출처 순으로 정리했습니다.',
  },
  {
    title: '출처와 계산식 명시',
    desc: '모든 수치에 출처 문서명, 제출일, 사용한 계산식을 함께 적습니다. 1차 공시 문서만 사용하며 주가는 표시하지 않습니다.',
  },
]

const yuiTopics = [
  {
    title: '금융과 시장 해설',
    desc: '기업 실적, 경제지표, 금리와 환율의 움직임을 출처와 구조부터 간사이 사투리로 설명합니다. 매수·매도 판단은 하지 않고, 사실과 읽는 법만 전합니다.',
  },
  {
    title: '디저트와 일본 록',
    desc: '가장 좋아하는 디저트는 몽블랑🌰입니다. syrup16g, kurayamisaka, plenty 등 일본 록도 좋아합니다.',
  },
  {
    title: '독서와 공부',
    desc: '책과 조사를 좋아하고, 관심이 꽂힌 것은 구조까지 파고듭니다. 최신 뉴스 해설도 특기입니다.',
  },
]

const eruranTabs = [
  {
    title: '화제 방송',
    desc: '지금 뜨고 있는 Whowatch 방송을 한 목록에서 볼 수 있습니다.',
  },
  {
    title: '전체 랭킹',
    desc: 'Whowatch 전체 랭킹을 따라가며 기세가 오르는 스트리머를 찾을 수 있습니다.',
  },
  {
    title: '이벤트별',
    desc: '이벤트별 랭킹으로 순위 경쟁의 전개를 지켜볼 수 있습니다.',
  },
]

/* 제품 이미지 슬라이드 (assets: public/images/products/*.webp)
 * 호시미야 유이는 원화 자체를 자르지 않고 아래 특집 섹션의 정사각형 프레임에
 * 크게 보여 주고, 나머지는 실제 스크린샷 슬라이드입니다
 * (2026-12-16 촬영, 각 1280x720). */
const eruranSlides = [
  { src: '/images/products/eruran-1.webp', alt: "에루란의 화제 방송 탭, 급상승 단어와 요약 카드" },
  { src: '/images/products/eruran-2.webp', alt: "에루란의 전체 랭킹 탭, 순위와 포인트 목록" },
  { src: '/images/products/eruran-3.webp', alt: "에루란의 이벤트별 탭, 이벤트마다 랭킹 카드" },
]
const kobetsuSlides = [
  { src: '/images/products/kobetsu-1.webp', alt: '개별의 숫자의 종목 페이지, 핵심 동종 비교 지표와 추이 차트' },
  { src: '/images/products/kobetsu-2.webp', alt: '개별의 숫자 홈 페이지, 종목 검색과 사이트 설명' },
  { src: '/images/products/kobetsu-3.webp', alt: '개별의 숫자의 실적 추이 차트, 순이익과 영업현금흐름의 변화' },
]
const tagdeckSlides = [
  { src: '/images/products/tagdeck-1.webp', alt: 'TagDeck 랜딩 페이지: 이기고 싶은 스트리머를 위한 전략 앱, 30초 데모' },
  { src: '/images/products/tagdeck-2.webp', alt: 'TagDeck가 제공하는 네 가지 가치를 설명하는 카드' },
  { src: '/images/products/tagdeck-3.webp', alt: "TagDeck 공개 미리보기, Whowatch ID 입력만으로 이벤트 순위를 확인" },
]
const oborozukiSlides = [
  { src: '/images/products/oborozuki-1.webp', alt: "오보로즈키 홈 페이지, 12별자리 오늘의 운세 랭킹" },
  { src: '/images/products/oborozuki-2.webp', alt: "오보로즈키의 오늘의 타로 페이지(무료, 한 장)" },
  { src: '/images/products/oborozuki-3.webp', alt: "오보로즈키의 천칭자리 오늘의 운세 페이지" },
]
const urakickSlides = [
  { src: '/images/products/urakick-1.webp', alt: 'Urakick-dan 공식 사이트 홈 페이지' },
  { src: '/images/products/urakick-2.webp', alt: 'Urakick-dan 공식 사이트 멤버 페이지, 멤버 11명의 카드' },
  { src: '/images/products/urakick-3.webp', alt: 'Urakick-dan 공식 사이트의 활동과 라이브 상태' },
]

const ticker = [
  '금융 YouTuber 호시미야 유이🌰',
  '에루란 — 화제 방송 랭킹',
  '이기고 싶은 스트리머를 위한 전략 앱',
  '낭비되는 방송 시간 줄이기',
  '이벤트에서 이기는 길 찾기',
  '시청자와의 관계 강화',
  '방송 수익성 높이기',
  '실적 XBRL 동종 기업 비교',
  '5개년 추이 차트',
  '출처와 계산식 명시',
  '12별자리 운세 랭킹',
  '타로 카드 78장 전체의 의미',
  '영상 제작 파이프라인',
]

const tagdeckValues = [
  {
    title: '낭비되는 방송 시간 줄이기',
    desc: '시간대별 방송 효율을 집계해, 성장하기 쉬운 시간대에 방송을 집중할 수 있습니다.',
  },
  {
    title: '이벤트에서 이기는 길 찾기',
    desc: '순위, 컷오프 라인, 남은 시간과 최종 착지 전망, 라이벌과의 격차가 지금 해야 할 일을 보여 줍니다.',
  },
  {
    title: '시청자와의 관계 강화',
    desc: "서포터별 기여와 최근 응원이 뜸한 단골을 확인해 먼저 말을 걸 계기를 얻을 수 있습니다. 시청자도 자신의 응원 기록을 남길 수 있어 관계가 쌓여 갑니다.",
  },
  {
    title: '방송 수익성 높이기',
    desc: '페이스와 서포터 수를 바꿔 보는 시뮬레이션으로 최종 착지와 예상 수익을 가늠할 수 있습니다.',
  },
]

const channels = [
  {
    name: 'AI 시식회 (AI Shishokukai)',
    handle: '@aishishokukai',
    href: 'https://www.youtube.com/@aishishokukai',
    desc: 'AI 도구를 직접 써 보고 가격, 제한, 사용감을 날카롭게 평가하는 해설 채널입니다.',
  },
  {
    name: 'AI 부업 랩 (AI Fukugyo Lab)',
    handle: '@aifukugyolab1022',
    href: 'https://www.youtube.com/@aifukugyolab1022',
    desc: '사실 중심의 시장 보도와 개인사업자·부업을 위한 실용적인 AI 도구 해설을 전합니다. 매수·매도 판단 없이 숫자와 출처만 다룹니다.',
  },
  {
    name: '호시미야 유이',
    handle: '@hoshimiya_yui77',
    href: 'https://www.youtube.com/@hoshimiya_yui77',
    desc: "금융 YouTuber 호시미야 유이의 전용 채널입니다. 디저트 깊이 파기, 일본 록 해설, 최신 뉴스 해설을 제작 중입니다.",
  },
  {
    name: '개별의 숫자 │ 실적 XBRL',
    handle: '@kobetsu_no_suuji',
    href: 'https://www.youtube.com/@kobetsu_no_suuji',
    desc: '실적 발표와 공시 문서의 수치를 출처와 함께 나란히 보여 주는 채널입니다. 매수·매도 판단 없이 숫자의 제시와 일반적인 읽는 법만 다룹니다.',
  },
]

const pipeline = [
  { step: '대본', desc: '1차 출처로 사실을 확인하고, 검색에 강한 제목과 도입 훅을 설계' },
  { step: '음성', desc: 'TTS로 내레이션을 생성하고 자막을 모라 단위로 동기화' },
  { step: '화면', desc: '숫자를 주인공으로 한 데이터 비주얼과 B-roll' },
  { step: 'QA 게이트', desc: '자막 구절 단위 줄바꿈 위반, 음성 겹침, 무음 구간을 기계로 검사' },
  { step: '공개', desc: '인코딩부터 업로드까지 PC에서 처음부터 끝까지 자동화' },
]

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ---------- 크라우드펀딩 안내 배너 (상단) ----------
          CAMPFIRE “곧 공개” 페이지, 12월 24일 시작.
          후원이 이미 열렸다는 인상을 주는 표현은 쓰지 않는다. 자세한 내용은 아래 #crowdfunding. */}
      <section
        aria-label="크라우드펀딩 시작 안내"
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
                곧 공개
              </span>
            </p>
            <p className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow mb-1">
              호시미야 유이 🌰 크라우드펀딩 12월 24일 시작
            </p>
            <p className={`${body} text-ash`}>
              CAMPFIRE에서 프로젝트를 찜하면 공개 시 알림을 받을 수 있습니다. 후원은 12월 24일 시작과 함께 열립니다.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 shrink-0">
            <a
              href="https://camp-fire.jp/projects/1004715/view"
              target="_blank"
              rel="noopener noreferrer"
              className={`${body} ${btnPrimary} inline-block w-full sm:w-auto text-center font-semibold`}
            >
              CAMPFIRE에서 찜하기 →
            </a>
            <a href="#crowdfunding" className={`${body} ${btnGhost} inline-block w-full sm:w-auto text-center`}>
              자세히 보기
            </a>
          </div>
        </div>
      </section>

      {/* ---------- 히어로 ---------- */}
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
              AI와 함께 더 즐거운 삶을 만들어 가는 1인 사업
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="text-display-sm leading-[1.18] tracking-display-sm md:text-display md:leading-[1.08] md:tracking-display font-semibold text-snow mb-6 [text-wrap:balance]">
              AI와 함께, <span className="grad-text">더 즐거운 매일을</span>.
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-subheading leading-subheading tracking-subheading text-ash max-w-2xl mx-auto lg:mx-0 mb-10">
              방송, 운세, 그리고 숫자를 읽는 일. tagtech는 금융 YouTuber 호시미야 유이, 일본 라이브 스트리밍 플랫폼 Whowatch의 랭킹 사이트 에루란, 실적 XBRL 정보 사이트 개별의 숫자, 이기고 싶은 스트리머를 위한 전략 앱 TagDeck라는 네 가지 축 위에 서 있습니다. 번거로운 일을 AI가 맡아 사람들이 좋아하는 일에 쓸 시간을 되찾을 수 있는 제품을 만들고 있습니다.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3 mb-12 lg:mb-0">
              <a
                href="https://yui.tagtech.jp/"
                className={`${body} btn-tap rounded-full px-7 py-3 font-semibold text-void transition hover:opacity-90 hover:-translate-y-0.5 w-full sm:w-auto`}
                style={{ background: 'linear-gradient(135deg, #ffffff 0%, #c9d8f5 100%)' }}
              >
                호시미야 유이 보기🌰 →
              </a>
              <a
                href="https://eruran.tagtech.jp/"
                className={`${body} btn-tap rounded-full px-7 py-3 font-semibold text-[#2a1503] transition hover:opacity-90 hover:-translate-y-0.5 w-full sm:w-auto`}
                style={{ background: 'linear-gradient(135deg, #ffb25e 0%, #ff8a1e 100%)' }}
              >
                에루란 보기 →
              </a>
              <a href="https://tagdeck.jp/" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                TagDeck 30초 체험 →
              </a>
              <a href="#pillars" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                핵심 축 보기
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
              먼저, 호시미야 유이 <span className="cue-bounce inline-block">↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* ---------- 호시미야 유이 특집 ---------- */}
      <section id="yui" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-caption leading-caption tracking-caption font-semibold text-electric-iris text-center lg:text-left mb-3 uppercase">
              주목
            </p>
            <SectionTitle>
              호시미야 유이🌰 — 금융 YouTuber
            </SectionTitle>
            <SectionLead>
              은발 트윈테일에 간사이 사투리. 시장 움직임과 기업 실적, 경제지표를 출처와 구조부터 알기 쉽게 설명하고, 디저트 가격 같은 일상의 숫자와도 연결합니다.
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
                  호시미야 유이{' '}
                  <span className="text-ash font-medium">
                    — 금융 YouTuber
                  </span>
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/25 font-semibold`}>
                  방송·영상 운영 중
                </span>
              </div>

              {/* 원화는 정사각형 프레임을 채우며 크게 보여 준다(16:9 프레임이면
                  양옆에 띠가 생겨 작아 보인다).
                  PC에서는 원화가 왼쪽, 주제 카드가 오른쪽에 있고
                  휴대폰에서는 원화가 위에 크게 쌓인다. */}
              <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8 items-stretch">
                <figure
                  className="relative aspect-square w-full overflow-hidden rounded-xl border bg-[#0a1a38]"
                  style={{ borderColor: 'rgba(143,176,236,0.35)' }}
                >
                  {/* 정적 내보내기이므로 next/image 대신 일반 img 사용 (WebP 최적화, 원화 무수정) */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/products/yui-original.webp"
                    alt="호시미야 유이의 원화: 별하늘과 초승달, 도시 불빛을 배경으로 헤드셋과 흰 셔츠 차림의 은발 트윈테일"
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
                title="호시미야 유이 데뷔 영상"
                poster="/images/products/yui-original.webp"
                posterFit="contain"
                posterAlt="호시미야 유이 데뷔 영상 포스터인 원화"
                className="mb-6 lg:mb-8"
                lang="ko"
              />

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href="https://yui.tagtech.jp/"
                  className={`${bodyLg} btn-tap rounded-full px-9 py-4 font-semibold text-void text-center transition hover:opacity-90 hover:-translate-y-0.5 w-full sm:w-auto`}
                  style={{ background: 'linear-gradient(135deg, #ffffff 0%, #c9d8f5 100%)' }}
                >
                  호시미야 유이 페이지 열기 →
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

          <NextCue href="#eruran" label="다음은 에루란" />
        </div>
      </section>

      {/* ---------- 에루란 특집 ---------- */}
      <section id="eruran" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-caption leading-caption tracking-caption font-semibold text-[#ffb25e] text-center lg:text-left mb-3 uppercase">
              주목
            </p>
            <SectionTitle>
              에루란 — 지금 뜨고 있는 방송을 한눈에
            </SectionTitle>
            <SectionLead>
              Whowatch의 화제 방송, 전체 랭킹, 이벤트별 랭킹을 한눈에. 좋아하는 스트리머를 팔로우하고 이벤트의 흐름을 따라가는 일, 모두 에루란에서 할 수 있습니다.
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
                  에루란{' '}
                  <span className="text-ash font-medium">
                    — Whowatch 랭킹 사이트
                  </span>
                </h3>
                <span className={`${chip} text-[#2a1503] font-semibold`} style={{ background: '#ff8a1e' }}>
                  운영 중
                </span>
              </div>

              <Slideshow slides={eruranSlides} label="에루란 스크린샷" className="mb-6 lg:mb-8" lang="ko" />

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
                  에루란 열기 →
                </a>
                <p className="text-caption leading-caption tracking-caption text-smoke text-center sm:text-left">
                  데이터 출처를 표기하고 있으며, 삭제 요청을 위한 연락 창구도 마련되어 있습니다.
                </p>
              </div>
              <div className="mt-6 pt-6 border-t" style={{ borderColor: 'rgba(255,138,30,0.35)' }}>
                <p className={`${body} text-ash mb-3`}>
                  후왓치 이벤트 1건, 스트리머 1명의 순위 추이 등을 정리한 리포트입니다. BOOTH에서 ¥2,980이며, 대상 이벤트 종료 후 또는 중간 시점부터 48시간 이내에 납품합니다.
                </p>
                <a
                  href="https://tagtech-digital.booth.pm/items/9428787"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${body} font-semibold text-[#ffb25e] underline underline-offset-4 hover:opacity-80`}
                >
                  BOOTH에서 상품 페이지 보기 →
                </a>
              </div>
            </article>
          </Reveal>

          <NextCue href="#pillars" label="다음은 tagtech의 핵심 축" />
        </div>
      </section>

      {/* ---------- 핵심 축 ---------- */}
      <section id="pillars" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>핵심 축</Eyebrow>
            <SectionTitle>
              tagtech의 핵심 축
            </SectionTitle>
            <SectionLead>
              금융 YouTuber, Whowatch 랭킹, 실적 수치, 그리고 방송 현장 그 자체. tagtech는 이 축들을 바탕으로 숫자로 의사결정을 돕습니다.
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

          <NextCue href="#products" label="다음은 제품 자세히 보기" />
        </div>
      </section>

      {/* ---------- 티커 ---------- */}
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

      {/* ---------- 제품 ---------- */}
      <section id="products" className="py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>제품</Eyebrow>
            <SectionTitle>
              제품
            </SectionTitle>
            <SectionLead>
              운영 중인 제품 네 가지와 준비 중인 제품 하나. 모두 숫자로 의사결정을 돕는다는 같은 축을 공유합니다.
            </SectionLead>
          </Reveal>

          {/* TagDeck */}
          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 lg:p-10`}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow">
                  TagDeck{' '}
                  <span className="text-ash font-medium">
                    — 이기고 싶은 스트리머를 위한 전략 앱
                  </span>
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/20`}>오픈 베타 · 무료</span>
              </div>
              <p className={`${bodyLg} text-ash mb-6`}>
                TagDeck는 이기고 싶은 스트리머를 위한 전략 앱입니다. 낭비되는 방송 시간을 줄이고, 이벤트에서 이기는 길을 찾고, 시청자와의 관계를 강화하고, 방송 수익성을 높이세요. TagDeck는 그 모든 숫자를 방송 중에도 한눈에 파악할 수 있는 형태로 보여 줍니다. 로그인 없이 30초 데모로 실제 화면을 그대로 체험할 수 있습니다. PC와 스마트폰 모두에서 동작해, 방송 중에도 휴대폰으로 순위와 컷오프 라인을 확인할 수 있습니다.
              </p>
              <Slideshow slides={tagdeckSlides} label="TagDeck 스크린샷" className="mb-6 lg:mb-8" lang="ko" />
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
                  스트리머만이 아닙니다 — 응원하는 시청자를 위한 공개 미리보기도 베타 중
                </h4>
                <p className={`${body} text-ash`}>
                  로그인 없이 볼 수 있는 공개 미리보기를 베타로 제공하고 있습니다. 좋아하는 스트리머의 이벤트 순위, 컷오프 라인, 남은 시간을 함께 따라갈 수 있습니다. 목표까지의 진행 상황을 보여 주는 시청자용 서포터 페이지도 있습니다. 서포터 페이지에서는 누적 포인트, 참여한 이벤트 수, 칭호 배지 등 자신의 응원 기록을 응원 패스포트로 확인할 수 있고, 이벤트 중에는 기여 포인트 랭킹(상위 5명과 자신의 순위, 금액은 표시하지 않음)도 볼 수 있습니다. 플랫폼을 넘나드는 팔로우와 방송 시작 알림도 운영 중입니다. 가입 없이 서포터 페이지에서 팔로우할 수 있고, 방송이 시작되면 브라우저 알림으로 알려 줍니다(브라우저 권한 필요, 스트리머당 3시간에 최대 1회, 하루 최대 10회). 알림을 지원하지 않는 환경에서는 팔로우 목록의 “지금 라이브 중” 표시로 확인할 수 있습니다. 과거 컷오프 기준을 활용한 상품 난이도 추정, 에루란에서의 링크 경로, 서포터 페이지의 표시 이름 자동 가져오기, 단계별 ID 설정 가이드도 추가했습니다.
                </p>
                <p className={`${body} mt-3`}>
                  <a href="https://tagdeck.jp/preview" className="text-electric-iris underline underline-offset-4 hover:opacity-80">공개 미리보기 열기 →</a>
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                  TagDeck 열기 →
                </a>
                <Link href="/ko/tagdeck" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                  자세히 보기
                </Link>
              </div>
            </article>
          </Reveal>

          {/* 개별의 숫자 */}
          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 lg:p-10`}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow">
                  개별의 숫자{' '}
                  <span className="text-ash font-medium">
                    — 실적 XBRL 정보 사이트
                  </span>
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/20`}>
                  운영 중 · 무료
                </span>
              </div>
              <p className={`${bodyLg} text-ash mb-6`}>
                실적 발표와 공시 문서(EDINET, SEC EDGAR)의 XBRL 수치를 동종 기업 비교와 차트로 정리한 정보 사이트입니다. 종목마다 핵심 지표, 5개년 추이, 해설 카드를 나란히 보여 주며 모든 수치에 출처와 계산식을 밝힙니다.
              </p>
              <Slideshow slides={kobetsuSlides} label="개별의 숫자 스크린샷" className="mb-6 lg:mb-8" lang="ko" />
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
                  이 사이트는 공시된 수치를 정리할 뿐 투자 판단을 권하지 않습니다. 매수·매도 판단을 다루지 않으며, 숫자의 제시와 일반적인 읽는 법만 공유합니다.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a href="https://kobetsu.tagtech.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                  개별의 숫자 열기 →
                </a>
                <a href="https://www.youtube.com/@kobetsu_no_suuji" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                  YouTube에서 보기
                </a>
                <a href="https://note.com/hoshimiya_yui77" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                  note에서 읽기
                </a>
              </div>
            </article>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {/* 오보로즈키 */}
            <Reveal delay={80}>
              <article className={`${card} h-full`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                    오보로즈키 <span className="text-ash font-medium">— 운세 사이트</span>
                  </h3>
                  <span className={`${chip} text-snow bg-electric-iris/20`}>운영 중</span>
                </div>
                <p className={`${body} text-ash mb-4`}>
                  12별자리 오늘의 운세와 타로를 제공하는 사이트입니다. 무료 별자리 운세와 타로로 방문자를 모으고, 유료 리딩(2,980엔)을 판매하고 있습니다. PC와 스마트폰 모두에서 읽기 쉽게 표시됩니다.
                </p>
                <Slideshow slides={oborozukiSlides} label="오보로즈키 스크린샷" className="mb-4" lang="ko" />
                <a href="https://oborozuki.jp/" className={link}>
                  오보로즈키 열기 →
                </a>
              </article>
            </Reveal>

            {/* 회계 도구 */}
            <Reveal delay={160}>
              <article className={`${card} h-full`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                    Whowatch 회계 도구
                  </h3>
                  <span className={`${chip} text-ash bg-ash/12`}>예정</span>
                </div>
                <p className={`${body} text-ash mb-4`}>
                  Whowatch 스트리머를 위해 만든 회계 도구로, 방송 수입의 포인트 장부, 자동 분개, 일본의 청색신고(파란색 신고서)에 필요한 수치를 한곳에 모읍니다. TagDeck 다음으로 만들 예정입니다.
                </p>
                <Link href="/ko/contact" className={link}>
                  관심 있으신가요? 문의하기 →
                </Link>
              </article>
            </Reveal>
          </div>

          <NextCue href="#projects" label="다음은 이 기반 위에서 돌아가는 프로젝트" />
        </div>
      </section>

      {/* ---------- 프로젝트 ---------- */}
      <section id="projects" className="bg-obsidian-canvas py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>프로젝트</Eyebrow>
            <SectionTitle>프로젝트</SectionTitle>
            <SectionLead>
              제품의 기술을 실제 방송과 영상에서 시험하는 자리입니다.
            </SectionLead>
          </Reveal>

          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 text-center lg:text-left lg:p-10`}><div className="lg:grid lg:grid-cols-[1fr_auto] lg:gap-12 lg:items-center"><div>
              <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-3">
                금융 YouTuber 프로젝트 “호시미야 유이”
              </h3>
              <p className={`${body} text-ash mb-3`}>
                은발 트윈테일 AI 캐릭터가 간사이 사투리로 댓글과 대화하는 방송 프로젝트입니다. 가장 좋아하는 디저트는 몽블랑🌰입니다.
              </p>
              <p className={`${body} text-ash mb-6`}>
                댓글에 대한 즉각적인 반응과 생생한 라이브감은 tagtech의 AI 지원 기술이 뒷받침합니다. TagDeck의 효과음 연동도 이 방송에서 검증 중입니다.
              </p>
              </div><div><a href="https://yui.tagtech.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                호시미야 유이 페이지 보기 →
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
                    YouTube에서 보기 →
                  </a>
                </article>
              </Reveal>
            ))}
          </div>

          <NextCue href="#works" label="다음은 제작 뒷이야기(실적)" />
        </div>
      </section>

      {/* ---------- 제작 실적 ---------- */}
      <section id="works" className="bg-obsidian-canvas py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>제작 실적</Eyebrow>
            <SectionTitle>제작 실적과 제작 기반</SectionTitle>
            <SectionLead>
              이미 공개된 것만 숫자와 구조를 통해 소개합니다.
            </SectionLead>
          </Reveal>

          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 lg:p-10`}>
              <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-2">
                영상 제작 파이프라인
              </h3>
              <p className={`${body} text-ash mb-6`}>
                대본부터 공개까지 전부 자동화해 네 개 채널의 Shorts와 롱폼 영상을 매일 제작합니다. 품질은 “싸 보이지 않기” 기준을 기계 QA로 지킵니다.
              </p>
              <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
                {pipeline.map(({ step, desc }, i) => (
                  <li key={step} className="relative rounded-lg border border-slate-edge bg-void/40 p-4 lg:p-5">
                    <p className="text-caption leading-caption tracking-caption text-electric-iris font-semibold mb-1">
                      {i + 1}단계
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
                  방송·YouTube 분석 기반
                </h3>
                <p className={`${body} text-ash`}>
                  Whowatch 방송의 순위, 컷오프 라인, 대결 결과를 자동으로 집계해 방송 후 리포트로 만듭니다. YouTube에서는 자체 네 개 채널과 경쟁 채널 15개를 매일 측정하고, 성장하는 패턴을 제작 기준에 반영합니다.
                </p>
              </article>
            </Reveal>
            <Reveal delay={160}>
              <article className={`${card} h-full`}>
                <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-2">
                  방송 지원 시스템
                </h3>
                <p className={`${body} text-ash`}>
                  후원이 효과음과 화면 연출을 일으키는 시스템, 속보 봇, 댓글 연동까지 모두 자체 개발해 실제 방송에서 운영합니다. TagDeck의 기능은 이 현장에서 발견한 문제에서 태어납니다.
                </p>
              </article>
            </Reveal>
          </div>

          <Reveal delay={80}>
            <article className={`${card} mt-6`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                  Urakick-dan 공식 사이트
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/20`}>운영 중</span>
              </div>
              <p className={`${body} text-ash mb-4`}>
                스트리머 그룹 Urakick-dan의 공식 사이트입니다. Whowatch를 주 무대로 하는 멤버 11명이 Kick을 북돋우기 위해 모였으며, 사이트에는 활동과 멤버, 규칙이 정리되어 있습니다. 각 멤버의 라이브 상태는 1분마다 자동 갱신되어 지금 누가 방송 중인지 한눈에 볼 수 있습니다.
              </p>
              <Slideshow slides={urakickSlides} label="Urakick-dan 공식 사이트 스크린샷" className="mb-4" lang="ko" />
              <a href="https://urakick.tagtech.jp/" className={link}>
                Urakick-dan 공식 사이트 열기 →
              </a>
            </article>
          </Reveal>

          <NextCue href="#pricing" label="마지막으로 요금" />
        </div>
      </section>

      {/* ---------- 요금 ---------- */}
      <section id="pricing" className="py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>요금</Eyebrow>
            <SectionTitle>요금</SectionTitle>
          </Reveal>
          <Reveal delay={80}>
            <div className={`${card} max-w-2xl lg:max-w-3xl mx-auto text-center lg:p-12`}>
              <p className="text-heading leading-heading font-semibold text-snow mb-2">
                오픈 베타 기간에는 <span className="grad-text">모든 기능 무료</span>
              </p>
              <p className={`${body} text-ash mb-6`}>
                TagDeck는 현재 오픈 베타 중이며 모든 기능을 무료로 이용할 수 있습니다. 오보로즈키의 별자리 운세와 기본 타로도 무료입니다. 개별의 숫자의 종목 페이지도 무료로 공개하고 있습니다. 유료 플랜이 정해지면 이 페이지에서 안내하겠습니다.
              </p>
              <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                TagDeck 무료로 체험하기 →
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- 크라우드펀딩 곧 시작 ----------
          CAMPFIRE “곧 공개” 페이지(2026-12-17 확인), 2026-12-24 시작.
          메인 버튼은 CAMPFIRE 프로젝트 페이지로 이동(찜하면 시작 알림),
          응원 설문은 보조 버튼. 시작 전에는 후원이 이미 열렸다는
          인상을 주는 표현을 쓰지 않는다. */}
      <section id="crowdfunding" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>크라우드펀딩</Eyebrow>
            <SectionTitle>
              크라우드펀딩 12월 24일 시작
            </SectionTitle>
          </Reveal>
          <Reveal delay={80}>
            <div className={`${card} max-w-2xl lg:max-w-3xl mx-auto text-center lg:p-12`}>
              <span className={`${chip} text-snow bg-electric-iris/20 mb-4`}>
                곧 공개
              </span>
              <p className={`${body} text-ash mb-6`}>
                “호시미야 유이의 완성과 안정적인 방송”을 주제로, 기본 목표 50만 엔(All-or-Nothing), 스트레치 목표 500만 엔의 CAMPFIRE 크라우드펀딩이 크리스마스이브인 12월 24일에 시작됩니다. 프로젝트 페이지는 “곧 공개” 상태이며, 500엔 순수 응원 코스도 있습니다. 프로젝트를 찜하면 공개 시 이메일 알림을 받을 수 있습니다.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
                <a
                  href="https://camp-fire.jp/projects/1004715/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${body} ${btnPrimary} inline-block w-full sm:w-auto`}
                >
                  CAMPFIRE에서 찜하기 →
                </a>
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSfXc9hGtVQSKDyfUOenCeJDta2Xlo2yWWIPGgbmwvkKYW0p7Q/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${body} ${btnGhost} inline-block w-full sm:w-auto`}
                >
                  1분 응원 설문에 답하기
                </a>
              </div>
              <p className="text-caption leading-caption tracking-caption text-smoke">
                후원은 12월 24일 시작과 함께 열립니다. 시작일은 준비 상황에 따라 바뀔 수 있습니다.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- 마지막 CTA ---------- */}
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
              먼저 TagDeck에 30초만 써 보세요.
            </h2>
            <p className={`${bodyLg} text-ash max-w-xl mx-auto mb-8`}>
              가입 없이 데모를 실행할 수 있습니다. 방송의 의사결정이 숫자로 보이게 되는 감각을 직접 체험해 보세요.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 max-w-md sm:max-w-none mx-auto">
              <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                TagDeck 데모 열기 →
              </a>
              <Link href="/ko/contact" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                문의하기
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
