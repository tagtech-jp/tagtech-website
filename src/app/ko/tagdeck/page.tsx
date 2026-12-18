import type { Metadata } from 'next'
import Link from 'next/link'
import { Reveal } from '@/components/motion'

export const metadata: Metadata = {
  alternates: {
    canonical: '/ko/tagdeck/',
    languages: { ja: '/tagdeck/', en: '/en/tagdeck/', zh: '/zh/tagdeck/', 'zh-tw': '/zh-tw/tagdeck/', ko: '/ko/tagdeck/', 'x-default': '/tagdeck/' },
  },
  title: 'TagDeck — 이기고 싶은 스트리머를 위한 전략 앱',
  description:
    'TagDeck는 이기고 싶은 스트리머를 위한 전략 앱입니다. 낭비되는 방송 시간을 줄이고, 이벤트에서 이기는 길을 보고, 시청자와의 관계를 강화하고, 방송 수익성을 높이세요. 현재 무료 오픈 베타 중이며 30초 데모를 제공합니다.',
  openGraph: {
    title: 'TagDeck — 이기고 싶은 스트리머를 위한 전략 앱',
    description:
      '이기고 싶은 스트리머를 위한 전략 앱. 현재 무료 오픈 베타 중입니다.',
    url: 'https://tagtech.jp/ko/tagdeck/',
    locale: 'ko_KR',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'TagDeck',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: 'https://tagdeck.jp',
  inLanguage: 'ko',
  description:
    '이기고 싶은 스트리머를 위한 전략 앱입니다. 낭비되는 방송 시간을 줄이고, 이벤트에서 이기는 길을 보고, 시청자와의 관계를 강화하고, 방송 수익성을 높이는 데 필요한 숫자를 라이브 중에도 한눈에 파악할 수 있는 형태로 보여 줍니다. 현재 무료 오픈 베타 중입니다.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY' },
  publisher: { '@id': 'https://tagtech.jp/#org' },
}

const values = [
  {
    title: '낭비되는 방송 시간 줄이기',
    desc: '시간대별 방송 효율을 확인해 성장하기 쉬운 시간대에 방송을 집중할 수 있습니다. 데이터가 아직 부족하면 TagDeck가 그렇게 알려 줍니다.',
  },
  {
    title: '이벤트에서 이기는 길 보기',
    desc: '순위, 경계선, 남은 시간, 최종 착지 전망, 라이벌과의 격차가 지금 해야 할 일을 보여 줍니다.',
  },
  {
    title: '시청자와의 관계 강화',
    desc: '응원해 주는 사람들의 기여와 최근 응원이 뜸한 단골을 확인해 먼저 말을 걸 계기를 얻을 수 있습니다. 시청자도 자신의 응원 기록을 남길 수 있어 관계가 시간이 지나며 쌓여 갑니다.',
  },
  {
    title: '방송 수익성 높이기',
    desc: '페이스와 서포터 수를 조정하는 시뮬레이션으로 최종 착지와 예상 수익을 가늠할 수 있습니다.',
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

      {/* 히어로 */}
      <Reveal>
        <div className="mb-20 text-center">
          <p className={`${body} font-medium text-electric-iris mb-3`}>
            이기고 싶은 스트리머를 위한 전략 앱
          </p>
          <h1 className="text-display-sm leading-[1.15] tracking-display-sm lg:text-[3.25rem] lg:leading-[1.05] font-semibold text-snow mb-4">
            TagDeck
          </h1>
          <p className={`${bodyLg} text-ash max-w-2xl mx-auto mb-8`}>
            낭비되는 방송 시간을 줄이고, 이벤트에서 이기는 길을 보고,
            시청자와의 관계를 강화하고, 방송 수익성을 높이세요.
            TagDeck는 그 모든 숫자를 라이브 중에도 한눈에 파악할 수 있는
            형태로 보여 줍니다. PC와 스마트폰 모두에서 동작해 방송 중에도
            휴대폰으로 순위와 경계선을 확인할 수 있습니다.
          </p>
          <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary}`}>
            30초 데모 열기 →
          </a>
          <p className="text-caption leading-caption tracking-caption text-smoke mt-4">
            로그인 불필요 · 현재 무료 오픈 베타 중
          </p>
        </div>
      </Reveal>

      {/* 가치 */}
      <section className="mb-20" aria-labelledby="values-h">
        <Reveal>
          <h2 id="values-h" className={h2}>
            이기고 싶은 스트리머를 위한 네 가지 가치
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

      {/* 시청자를 위해 */}
      <section className="mb-20" aria-labelledby="listeners-h">
        <Reveal>
          <h2 id="listeners-h" className={h2}>
            응원하는 시청자를 위한 공개 미리보기(베타 중)
          </h2>
          <div className={`${card}`}>
            <p className={`${body} text-ash mb-3`}>
              TagDeck는 이기고 싶은 스트리머를 위한 전략 앱이지만,
              응원하는 시청자를 위해 로그인 없이 볼 수 있는 공개
              미리보기도 베타로 제공하고 있습니다. 좋아하는 스트리머의
              이벤트 순위, 경계선, 남은 시간을 함께 따라가며,
              거의 다 왔을 때 응원을 보내세요. 목표까지의 진행 상황을
              볼 수 있는 시청자용 서포터 페이지도 제공합니다. 서포터
              페이지에서는 누적 포인트, 참여한 이벤트 수, 칭호 배지 등
              자신의 응원 기록을 응원 패스포트로 확인할 수 있고,
              이벤트 중에는 기여 포인트 랭킹(상위 5명과 자신의 순위,
              금액은 표시하지 않음)도 볼 수 있습니다.
            </p>
            <p className={`${body} text-ash`}>
              플랫폼을 넘나드는 팔로우와 방송 시작 알림도 운영 중입니다.
              가입 없이 서포터 페이지에서 팔로우할 수 있고, 방송이
              시작되면 브라우저 알림으로 알려 줍니다(브라우저 권한 필요,
              스트리머당 3시간에 최대 1회, 하루 최대 10회). 알림을
              지원하지 않는 환경에서는 팔로우 목록의 “지금 라이브 중”
              표시로 확인할 수 있습니다.
            </p>
            <div className="mt-4">
              <a href="https://tagdeck.jp/preview" className={`${body} ${btnPrimary}`}>
                공개 미리보기 열기 →
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 플랫폼 */}
      <section className="mb-20" aria-labelledby="platform-h">
        <Reveal>
          <h2 id="platform-h" className={h2}>
            지원 플랫폼
          </h2>
          <div className={`${card}`}>
            <p className={`${body} text-ash`}>
              이벤트 분석은 현재 일본 라이브 스트리밍 플랫폼 Whowatch에
              특화되어 있습니다. Whowatch의 이벤트 사양에 맞춰 순위,
              포인트, 남은 시간을 다룹니다. 다른 플랫폼 지원은 수요를
              보고 검토하겠습니다.
            </p>
          </div>
        </Reveal>
      </section>


      {/* 최근 기능 */}
      <section className="mb-20" aria-labelledby="recent-h">
        <Reveal>
          <h2 id="recent-h" className={h2}>
            최근 추가된 기능
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-5">
          {[
            {
              title: '상품 난이도와 과거 컷오프 기준',
              desc: '이벤트 화면에서 과거 이벤트의 누적 데이터를 이용해 목표 순위의 과거 컷오프 기준과 상품 도달 난이도를 보여 줍니다. 누적 데이터가 부족하면 그 사실을 명시합니다.',
            },
            {
              title: '에루란에서의 링크 경로',
              desc: 'Whowatch와 Kick의 랭킹·이벤트 통계를 다루는 에루란에서 TagDeck 공개 미리보기로 이동해 스트리머의 순위와 컷오프 라인을 확인할 수 있습니다.',
            },
            {
              title: '서포터 페이지 표시 이름 자동 가져오기',
              desc: '저장된 표시 이름이 없을 때 서포터 페이지의 스트리머 이름을 연동 플랫폼에서 자동으로 가져옵니다. 직접 입력한 이름은 덮어쓰지 않습니다.',
            },
            {
              title: '단계별 ID 설정 가이드',
              desc: '플랫폼 연동 화면에 3단계 설정 가이드와 상태 목록을 표시해 등록된 ID, 연동 상태, 모니터링 상태, 다음에 할 일을 확인할 수 있습니다.',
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

      {/* 요금 */}
      <section aria-labelledby="pricing-h">
        <Reveal>
          <h2 id="pricing-h" className={h2}>요금</h2>
          <div className={`${card} text-center`}>
            <p className="text-heading leading-heading font-semibold text-snow mb-2">
              오픈 베타 기간에는 <span className="grad-text">모든 기능이 무료</span>
            </p>
            <p className={`${body} text-ash mb-6`}>
              유료 플랜은 내용이 정해지면 이 페이지에서 안내하겠습니다.
              베타 기간 중 TagDeck 이용 요금은 없습니다.
            </p>
            <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary}`}>
              TagDeck 열기 →
            </a>
            <p className={`${body} text-ash mt-6`}>
              궁금한 점이 있으신가요? {' '}
              <Link href="/ko/contact" className="text-electric-iris underline-offset-4 hover:underline">
                문의 페이지
              </Link>
              에서 연락해 주세요.
            </p>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
