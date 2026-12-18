import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '개인정보 처리방침',
  description:
    'tagtech 개인정보 처리방침 — 문의 양식과 TagTech Growth Collector를 통해 수집하는 정보, 이용 목적, 서비스 제공자, 보관과 삭제에 대해',
  alternates: {
    canonical: '/ko/privacy/',
    languages: { ja: '/privacy/', en: '/en/privacy/', zh: '/zh/privacy/', 'zh-tw': '/zh-tw/privacy/', ko: '/ko/privacy/', 'x-default': '/privacy/' },
  },
  openGraph: {
    title: '개인정보 처리방침 | tagtech',
    description:
      'tagtech 개인정보 처리방침 — 문의 양식과 TagTech Growth Collector를 통해 수집하는 정보, 이용 목적, 서비스 제공자, 보관과 삭제에 대해',
    url: 'https://tagtech.jp/ko/privacy/',
    locale: 'ko_KR',
  },
}

const body = 'text-body leading-body tracking-body text-ash'
const h2 = 'text-heading-sm leading-heading-sm font-semibold text-snow'
const h3 = 'text-body-lg leading-body-lg tracking-body-lg font-semibold text-snow'
const link = 'text-electric-iris underline-offset-4 hover:underline'

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className={link} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-5 sm:px-8 py-14 lg:py-24">
      <h1 className="text-display-sm leading-[1.15] tracking-display-sm lg:text-[3.25rem] lg:leading-[1.05] font-semibold text-snow mb-3">
        개인정보 처리방침
      </h1>
      <p className="text-body leading-body tracking-body text-smoke mb-10">최종 업데이트: 2026년 10월 8일</p>
      <p className={`${body} mb-10`}>
        이 문서는 일본어 개인정보 처리방침의 한국어 번역입니다. 내용이
        다를 경우 일본어판이 우선합니다.
      </p>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>운영자</h2>
        <p className={body}>tagtech(개인사업자)</p>
        <p className={body}>
          문의: {' '}
          <Link href="/ko/contact" className={link}>
            https://tagtech.jp/ko/contact
          </Link>
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-4`}>수집하는 정보</h2>

        <h3 className={`${h3} mb-2`}>문의 양식</h3>
        <p className={`${body} mb-3`}>
          이 사이트의 문의 양식을 통해 답변을 위해 다음 정보를 수집합니다.
        </p>
        <ul className={`${body} list-disc pl-6 space-y-1 mb-3`}>
          <li>이름</li>
          <li>이메일 주소</li>
          <li>제목과 메시지 본문</li>
        </ul>
        <p className={`${body} mb-6`}>
          부정한 자동 제출을 막기 위해 Cloudflare, Inc.의 “Turnstile”도
          사용합니다. Turnstile 운영과 관련해 IP 주소와 브라우저
          정보 등이 Cloudflare에서 처리됩니다(
          <ExternalLink href="https://www.cloudflare.com/privacypolicy/">Cloudflare 개인정보 처리방침</ExternalLink>
          ).
        </p>

        <h3 className={`${h3} mb-2`}>TagTech Growth Collector</h3>
        <p className={`${body} mb-3`}>
          저희가 제공하는 도구 “TagTech Growth Collector”는 Google
          계정의 승인을 바탕으로, 운영하는 YouTube 채널의 통계로서
          다음을 수집합니다.
        </p>
        <ul className={`${body} list-disc pl-6 space-y-1 mb-3`}>
          <li>채널 구독자 수</li>
          <li>총 시청 시간(최근 365일)</li>
          <li>Shorts 조회수(최근 90일)</li>
        </ul>
        <p className={body}>
          개별 시청자를 특정할 수 있는 정보나 수익에 관한 정보는 수집하지 않습니다.
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>이용 목적</h2>
        <ul className={`${body} list-disc pl-6 space-y-1`}>
          <li>
            문의 양식을 통해 수집한 정보는 문의에 답변하고 그에 필요한
            연락을 하는 목적으로만 사용합니다.
          </li>
          <li>
            Growth Collector를 통해 수집한 정보는 채널 성장을 파악하고
            콘텐츠 제작 판단을 내리는 목적으로만 사용합니다.
          </li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>제3자 제공과 위탁</h2>
        <p className={`${body} mb-3`}>
          수집한 정보를 제3자에게 제공하거나 판매하지 않습니다.
          광고나 그 밖의 목적으로도 사용하지 않습니다.
        </p>
        <p className={body}>
          문의 내용을 받기 위해 이메일 발송 서비스 “Resend”(Resend,
          Inc.)와 알림용 비공개 채널(Discord Inc.가 제공하는
          “Discord”)을 사용하며, 처리를 이 제공자들에게 위탁합니다.
          각 제공자에서는 해당 회사의 개인정보 처리방침에 따라 정보가
          처리됩니다.
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>보관과 삭제</h2>
        <p className={`${body} mb-3`}>
          문의 내용은 답변과 처리 기록으로 보관하며, 처리가 끝나고
          기록 보관에 필요한 기간이 지나면 삭제합니다. 본인의 공개,
          정정, 삭제 요청은 문의 양식을 통해 받습니다.
        </p>
        <p className={body}>
          Growth Collector가 수집한 정보는 저희가 관리하는 Cloudflare
          D1 데이터베이스에 저장됩니다. 접근 권한은 Google 계정의
          앱 연결 설정에서 언제든 철회할 수 있습니다(
          <ExternalLink href="https://myaccount.google.com/permissions">https://myaccount.google.com/permissions</ExternalLink>
          ). 철회 후에는 저장된 데이터를 신속히 삭제합니다.
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>접속 정보와 쿠키</h2>
        <p className={`${body} mb-3`}>
          이 사이트는 접속 패턴을 파악하고 사이트를 개선하기 위해 Cloudflare
          Web Analytics와 Google Analytics(GA4)를 사용합니다. Cloudflare Web
          Analytics는 쿠키를 사용하지 않으며 개인을 특정할 수 있는 정보를
          수집하지 않습니다(
          <ExternalLink href="https://www.cloudflare.com/privacypolicy/">Cloudflare 개인정보 처리방침</ExternalLink>
          ).
        </p>
        <p className={`${body} mb-3`}>
          Google Analytics는 쿠키를 사용해 조회한 페이지, 유입 경로, 기기 및
          브라우저 정보, 대략적인 지역 등 이용 현황을 수집하여 Google에
          전송합니다. Google이 이 데이터를 수집·처리하는 방식은{' '}
          <ExternalLink href="https://www.google.com/policies/privacy/partners/">Google이 파트너 사이트나 앱을 사용할 때 데이터를 사용하는 방식</ExternalLink>
          을 참고해 주세요. 광고용 쿠키는 사용하지 않으며 데이터를 광고
          목적으로 이용하지 않습니다. EEA, 영국, 스위스에서의 접속에 대해서는
          동의 없이 쿠키 기반 측정을 하지 않습니다.
        </p>
        <p className={`${body} mb-3`}>
          측정을 중단하려면 브라우저 설정에서 쿠키를 비활성화하거나{' '}
          <ExternalLink href="https://tools.google.com/dlpage/gaoptout">Google Analytics 차단 브라우저 부가기능</ExternalLink>
          을 이용해 주세요.
        </p>
        <p className={body}>
          사이트 전송과 보안 보호(봇 대책)를 위해 IP 주소 등 통신 정보가
          Cloudflare 네트워크에서 처리되며, Cloudflare가 보안 목적으로 쿠키를
          설정할 수 있습니다.
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>Google API 서비스 사용자 데이터 정책</h2>
        <p className={body}>
          저희 도구가 Google API에서 받은 정보를 사용하는 방식과 다른
          앱으로의 전송은 제한적 사용 요건을 포함해 “
          <ExternalLink href="https://developers.google.com/terms/api-services-user-data-policy">
            Google API 서비스 사용자 데이터 정책</ExternalLink>”을 준수합니다.
        </p>
      </section>

      <section>
        <h2 className={`${h2} mb-3`}>문의</h2>
        <p className={body}>
          <Link href="/ko/contact" className={link}>
            https://tagtech.jp/ko/contact
          </Link>
        </p>
      </section>
    </main>
  )
}
