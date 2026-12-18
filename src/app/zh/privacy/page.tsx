import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '隐私政策',
  description:
    'tagtech隐私政策——通过联系表单与TagTech Growth Collector收集的信息、使用目的、服务提供商，以及保存与删除',
  alternates: {
    canonical: '/zh/privacy/',
    languages: { ja: '/privacy/', en: '/en/privacy/', zh: '/zh/privacy/', 'zh-tw': '/zh-tw/privacy/', ko: '/ko/privacy/', 'x-default': '/privacy/' },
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
        隐私政策
      </h1>
      <p className="text-body leading-body tracking-body text-smoke mb-10">最后更新：2026年10月8日</p>
      <p className={`${body} mb-10`}>
        本页面为日语版隐私政策的简体中文译文。如有出入，以日语版为准。
      </p>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>运营者</h2>
        <p className={body}>tagtech（个人事业主）</p>
        <p className={body}>
          联系方式：{' '}
          <Link href="/zh/contact" className={link}>
            https://tagtech.jp/zh/contact
          </Link>
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-4`}>我们收集的信息</h2>

        <h3 className={`${h3} mb-2`}>联系表单</h3>
        <p className={`${body} mb-3`}>
          为回复您，我们通过本网站的联系表单收集以下信息。
        </p>
        <ul className={`${body} list-disc pl-6 space-y-1 mb-3`}>
          <li>您的姓名</li>
          <li>邮箱地址</li>
          <li>主题与正文</li>
        </ul>
        <p className={`${body} mb-6`}>
          我们还使用Cloudflare, Inc.的“Turnstile”来防止欺诈性自动提交。在Turnstile运行过程中，您的IP地址、浏览器信息等将由Cloudflare处理（
          <ExternalLink href="https://www.cloudflare.com/privacypolicy/">Cloudflare的隐私政策</ExternalLink>
          ）。
        </p>

        <h3 className={`${h3} mb-2`}>TagTech Growth Collector</h3>
        <p className={`${body} mb-3`}>
          我们提供的工具“TagTech Growth Collector”，基于Google账号的授权，作为我们运营的YouTube频道的统计数据收集以下信息。
        </p>
        <ul className={`${body} list-disc pl-6 space-y-1 mb-3`}>
          <li>频道订阅者数</li>
          <li>总观看时长（最近365天）</li>
          <li>Shorts观看次数（最近90天）</li>
        </ul>
        <p className={body}>
          我们不收集可识别个别观众的信息，也不收集与收入相关的信息。
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>使用目的</h2>
        <ul className={`${body} list-disc pl-6 space-y-1`}>
          <li>
            通过联系表单收集的信息，仅用于回复咨询及为此所需的沟通。
          </li>
          <li>
            通过Growth Collector收集的信息，仅用于了解频道增长情况与做出内容制作决策。
          </li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>向第三方披露与外包</h2>
        <p className={`${body} mb-3`}>
          我们不会向第三方提供或出售所收集的信息，也不会将其用于广告或任何其他目的。
        </p>
        <p className={body}>
          为接收咨询内容，我们使用邮件发送服务“Resend”（Resend, Inc.）以及用于内部通知的私有频道（Discord Inc.提供的“Discord”），并将处理外包给这些提供商。各提供商将按照其隐私政策处理信息。
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>保存与删除</h2>
        <p className={`${body} mb-3`}>
          咨询内容将作为回复与处理记录保存，在处理完成且记录保存所需期间过后删除。本人提出的披露、更正或删除请求，可通过联系表单提交。
        </p>
        <p className={body}>
          Growth Collector收集的信息存储在我们管理的Cloudflare D1数据库中。您可以随时从Google账号的应用连接设置中撤销访问权限（
          <ExternalLink href="https://myaccount.google.com/permissions">https://myaccount.google.com/permissions</ExternalLink>
          ）。撤销后，我们将及时删除所存储的数据。
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>访问信息与Cookie</h2>
        <p className={`${body} mb-3`}>
          本网站使用Cloudflare Web Analytics和Google Analytics（GA4）来了解访问情况并改进网站。Cloudflare Web Analytics不使用Cookie，也不收集可识别个人的信息（
          <ExternalLink href="https://www.cloudflare.com/privacypolicy/">Cloudflare的隐私政策</ExternalLink>
          ）。
        </p>
        <p className={`${body} mb-3`}>
          Google Analytics使用Cookie收集浏览页面、来源、设备与浏览器信息、大致地区等使用情况，并发送给Google。关于Google如何收集和处理这些数据，请参阅
          <ExternalLink href="https://www.google.com/policies/privacy/partners/">Google在合作伙伴网站或应用中的数据使用方式</ExternalLink>
          。我们不使用广告Cookie，也不将数据用于广告目的。对于来自欧洲经济区（EEA）、英国和瑞士的访问，未经同意我们不会进行基于Cookie的测量。
        </p>
        <p className={`${body} mb-3`}>
          如需停止测量，请在浏览器设置中禁用Cookie，或使用
          <ExternalLink href="https://tools.google.com/dlpage/gaoptout">Google Analytics停用浏览器插件</ExternalLink>
          。
        </p>
        <p className={body}>
          为网站交付与安全防护（机器人对策），IP地址等通信信息将在Cloudflare网络上处理，Cloudflare可能会出于安全目的设置Cookie。
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>Google API服务用户数据政策</h2>
        <p className={body}>
          我们的工具对从Google API接收的信息的使用，以及将该信息传输至其他应用，均遵守“
          <ExternalLink href="https://developers.google.com/terms/api-services-user-data-policy">
            Google API服务用户数据政策
          </ExternalLink>
          ”，包括其有限使用（Limited Use）要求。
        </p>
      </section>

      <section>
        <h2 className={`${h2} mb-3`}>联系我们</h2>
        <p className={body}>
          <Link href="/zh/contact" className={link}>
            https://tagtech.jp/zh/contact
          </Link>
        </p>
      </section>
    </main>
  )
}
