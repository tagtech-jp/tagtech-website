import type { Metadata } from 'next'
import Link from 'next/link'
import { Reveal } from '@/components/motion'

export const metadata: Metadata = {
  alternates: {
    canonical: '/ko/business/',
    languages: { ja: '/business/', en: '/en/business/', zh: '/zh/business/', 'zh-tw': '/zh-tw/business/', ko: '/ko/business/', 'x-default': '/business/' },
  },
  title: '사업 구조',
  description:
    'tagtech의 사업 구조 — “방송과 현장 검증”, “TagDeck”, “오보로즈키”의 세 가지 축.',
  openGraph: {
    title: '사업 구조 | tagtech',
    description: 'tagtech의 세 가지 축: 방송과 현장 검증, TagDeck, 오보로즈키.',
    url: 'https://tagtech.jp/ko/business/',
    locale: 'ko_KR',
  },
}

const pillars = [
  {
    no: '축 1',
    name: '방송과 현장 검증',
    desc: '일본 라이브 스트리밍 플랫폼 Whowatch에서의 방송과 YouTube 채널 세 개(AI 시식회, AI 부업 랩, 호시미야 유이)의 영상 제작. 현장의 실제 문제를 주워 제품에 반영합니다. 영상 제작 파이프라인과 분석 기반이 그 검증을 매일 돌립니다.',
    link: { href: 'https://www.youtube.com/@aishishokukai', label: 'AI 시식회 보기 →' },
  },
  {
    no: '축 2',
    name: 'TagDeck',
    desc: '이기고 싶은 스트리머를 위한 전략 앱입니다. 낭비되는 방송 시간을 줄이고, 이벤트에서 이기는 길을 보고, 시청자와의 관계를 강화하고, 방송 수익성을 높이는 숫자를 제공합니다. 현재 무료 오픈 베타 중입니다. 다음으로는 Whowatch 회계 도구를 예정하고 있습니다.',
    link: { href: '/ko/tagdeck', label: 'TagDeck 자세히 보기 →' },
  },
  {
    no: '축 3',
    name: '오보로즈키',
    desc: '12별자리 오늘의 운세와 타로를 제공하는 사이트입니다. 무료 별자리 운세와 타로로 방문자를 모으고, 유료 리딩(연말 가격 1,980엔, 정가 2,980엔, 2027년 1월 7일까지)을 판매하고 있습니다.',
    link: { href: 'https://oborozuki.jp/', label: '오보로즈키 열기 →' },
  },
]

const body = 'text-body leading-body tracking-body'
const bodyLg = 'text-body-lg leading-body-lg tracking-body-lg'
const h2 = 'text-heading-sm leading-heading-sm font-semibold text-snow mb-5'
const card = 'lift bg-charcoal-card border border-slate-edge rounded-xl p-6'
const linkCls = `${body} text-electric-iris underline-offset-4 hover:underline`

export default function BusinessPage() {
  return (
    <main className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10 py-14 lg:py-20">
      <Reveal>
        <div className="mb-12">
          <h1 className="text-display-sm leading-[1.15] tracking-display-sm lg:text-[3.25rem] lg:leading-[1.05] font-semibold text-snow mb-3">
            사업 구조
          </h1>
          <p className={`${bodyLg} text-ash`}>
            tagtech는 세 가지 축으로 돌아갑니다. 현장에서 검증하고, 제품으로 만들고, 공개하고, 다듬어 갑니다.
          </p>
        </div>
      </Reveal>

      <section className="mb-20" aria-labelledby="pillars-h">
        <Reveal>
          <h2 id="pillars-h" className={h2}>세 가지 축</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map(({ no, name, desc, link }, i) => (
            <Reveal key={no} delay={i * 80}>
              <article className={`${card} h-full`}>
                <p className="text-caption leading-caption tracking-caption font-semibold text-electric-iris mb-2">
                  {no}
                </p>
                <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>{name}</h3>
                <p className={`${body} text-ash mb-4`}>{desc}</p>
                {link.href.startsWith('/') ? (
                  <Link href={link.href} className={linkCls}>
                    {link.label}
                  </Link>
                ) : (
                  <a href={link.href} className={linkCls}>
                    {link.label}
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mb-20" aria-labelledby="loop-h">
        <Reveal>
          <h2 id="loop-h" className={h2}>축들이 연결되는 방식</h2>
          <div className={card}>
            <p className={`${body} text-ash mb-3`}>
              TagDeck는 방송 중 겪은 문제에서 태어났습니다. 포인트가
              얼마나 더 필요한지 알 수 없었던 것입니다. YouTube 해설
              영상은 AI 도구 검증을 공개하는 자리입니다. 영상 제작
              파이프라인과 분석 기반은 그 검증을 매일 돌리는 제작
              기반입니다.
            </p>
            <p className={`${body} text-ash`}>
              금융 YouTuber 호시미야 유이는 댓글 연동과 효과음 연동 같은
              기술의 검증 무대입니다. 운세 사이트 오보로즈키는 오늘의
              운세와 타로를 공개 제품으로 제공합니다.
            </p>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="products-h">
        <Reveal>
          <h2 id="products-h" className={h2}>운영 중인 제품</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <article className={card}>
              <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>TagDeck</h3>
              <p className={`${body} text-ash mb-4`}>
                이기고 싶은 스트리머를 위한 전략 앱입니다. 오픈 베타 중이며
                모든 기능이 무료입니다.
              </p>
              <a href="https://tagdeck.jp/" className={linkCls}>
                TagDeck 열기 →
              </a>
            </article>
            <article className={card}>
              <h3 className={`${bodyLg} font-semibold text-snow mb-2`}>오보로즈키</h3>
              <p className={`${body} text-ash mb-4`}>
                희미한 달을 주제로 한 일본 운세 서비스입니다.
                12별자리마다 종합운, 연애운, 일운, 건강운을 매일 갱신하고,
                타로는 오늘의 한 장 뽑기와 카드 78장 전체의 의미부터
                유료 일곱 장 리딩까지 제공합니다. 운세 결과는 오락 목적의
                참고 정보로 제공됩니다.
              </p>
              <a href="https://oborozuki.jp/" className={linkCls}>
                오보로즈키 열기 →
              </a>
            </article>
          </div>
        </Reveal>
      </section>
    </main>
  )
}
