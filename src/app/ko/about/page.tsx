import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: {
    canonical: '/ko/about/',
    languages: { ja: '/about/', en: '/en/about/', zh: '/zh/about/', 'zh-tw': '/zh-tw/about/', ko: '/ko/about/', 'x-default': '/about/' },
  },
  title: '소개',
  description: 'tagtech 소개 — 미션, 비전, 사업 개요. AI와 함께 즐거운 매일을 만들어 가는 개인사업자입니다.',
  openGraph: {
    title: '소개 | tagtech',
    description: 'tagtech 소개 — 미션, 비전, 사업 개요.',
    url: 'https://tagtech.jp/ko/about/',
    locale: 'ko_KR',
  },
}

const body = 'text-body leading-body tracking-body'
const h2 = 'text-heading-sm leading-heading-sm font-semibold text-snow'
const link = 'text-electric-iris underline-offset-4 hover:underline'

export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto px-5 sm:px-8 py-14 lg:py-24">
      <h1 className="text-display-sm leading-[1.15] tracking-display-sm lg:text-[3.25rem] lg:leading-[1.05] font-semibold text-snow mb-8">소개</h1>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>미션</h2>
        <p className="text-body-lg leading-body-lg tracking-body-lg text-ash border-l-4 border-electric-iris pl-4">
          AI로 방송 생태계 전체를 최적화하고, 스트리머가 혼자 싸우지
          않아도 되는 세상을 만듭니다.
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>비전</h2>
        <p className="text-body-lg leading-body-lg tracking-body-lg text-ash border-l-4 border-slate-edge pl-4">
          3년 안에, 방송을 시작하면 가장 먼저 TagDeck를 여는 것이
          당연한 세상을 만듭니다.
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-4`}>사업 정보</h2>
        <dl className={`space-y-3 ${body}`}>
          <div className="flex gap-6">
            <dt className="w-28 shrink-0 text-smoke">상호</dt>
            <dd className="text-snow font-medium">tagtech</dd>
          </div>
          <div className="flex gap-6">
            <dt className="w-28 shrink-0 text-smoke">사업 형태</dt>
            <dd className="text-snow">개인사업자</dd>
          </div>
          <div className="flex gap-6">
            <dt className="w-28 shrink-0 text-smoke">설립</dt>
            <dd className="text-snow">2026년 4월</dd>
          </div>
          <div className="flex gap-6">
            <dt className="w-28 shrink-0 text-smoke">사업 내용</dt>
            <dd className="text-snow">
              스트리머를 위한 AI 도구 TagDeck의 개발과 운영,
              운세 사이트 오보로즈키의 운영, 금융 YouTuber
              호시미야 유이의 방송 프로젝트, 영상 제작과 분석
              기반의 개발
            </dd>
          </div>
        </dl>
      </section>

      <section>
        <h2 className={`${h2} mb-3`}>문의</h2>
        <p className={`${body} text-ash`}>
          궁금한 점은 {' '}
          <a href="/ko/contact" className={link}>
            문의 양식</a>{' '} 또는 이메일(
          <a href="mailto:info@tagtech.jp" className={link}>
            info@tagtech.jp
          </a>
          ).
        </p>
      </section>
    </main>
  )
}
