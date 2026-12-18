import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'The TagTech privacy policy — information collected through the contact form and TagTech Growth Collector, purposes of use, service providers, and retention and deletion',
  alternates: {
    canonical: '/en/privacy/',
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
        Privacy Policy
      </h1>
      <p className="text-body leading-body tracking-body text-smoke mb-10">Last updated: October 8, 2026</p>
      <p className={`${body} mb-10`}>
        This is an English translation of the Japanese privacy policy. In
        case of any discrepancy, the Japanese version prevails.
      </p>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>Operator</h2>
        <p className={body}>TagTech (sole proprietorship)</p>
        <p className={body}>
          Contact:{' '}
          <Link href="/en/contact" className={link}>
            https://tagtech.jp/en/contact
          </Link>
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-4`}>Information We Collect</h2>

        <h3 className={`${h3} mb-2`}>Contact form</h3>
        <p className={`${body} mb-3`}>
          Through the contact form on this site, we collect the following
          information in order to respond to you.
        </p>
        <ul className={`${body} list-disc pl-6 space-y-1 mb-3`}>
          <li>Your name</li>
          <li>Email address</li>
          <li>Subject and message body</li>
        </ul>
        <p className={`${body} mb-6`}>
          We also use “Turnstile” by Cloudflare, Inc. to prevent fraudulent
          automated submissions. In connection with the operation of
          Turnstile, information such as your IP address and browser
          information is processed by Cloudflare (
          <ExternalLink href="https://www.cloudflare.com/privacypolicy/">Cloudflare’s privacy policy</ExternalLink>
          ).
        </p>

        <h3 className={`${h3} mb-2`}>TagTech Growth Collector</h3>
        <p className={`${body} mb-3`}>
          “TagTech Growth Collector,” a tool we provide, collects the
          following as statistics for the YouTube channels we operate, based
          on authorization from the Google account.
        </p>
        <ul className={`${body} list-disc pl-6 space-y-1 mb-3`}>
          <li>Number of channel subscribers</li>
          <li>Total watch time (most recent 365 days)</li>
          <li>Shorts view counts (most recent 90 days)</li>
        </ul>
        <p className={body}>
          We do not collect information that identifies individual viewers,
          or information concerning revenue.
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>Purposes of Use</h2>
        <ul className={`${body} list-disc pl-6 space-y-1`}>
          <li>
            Information collected through the contact form is used only to
            respond to inquiries and for communications necessary for that
            purpose.
          </li>
          <li>
            Information collected through Growth Collector is used only for
            the purpose of understanding the growth of our channels and
            making content production decisions.
          </li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>Disclosure to Third Parties and Outsourcing</h2>
        <p className={`${body} mb-3`}>
          We do not provide or sell collected information to third parties.
          Nor do we use it for advertising or any other purpose.
        </p>
        <p className={body}>
          To receive the contents of inquiries, we use the email delivery
          service “Resend” (Resend, Inc.) and a private channel for our
          notifications (“Discord,” provided by Discord Inc.), and we
          outsource handling to these providers. At each provider,
          information is processed in accordance with that company’s privacy
          policy.
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>Retention and Deletion</h2>
        <p className={`${body} mb-3`}>
          The contents of inquiries are retained as a record of our response
          and handling, and are deleted after handling is complete and the
          period necessary for record-keeping has passed. Requests from the
          individual concerned for disclosure, correction, or deletion are
          accepted through the contact form.
        </p>
        <p className={body}>
          Information collected by Growth Collector is stored in a Cloudflare
          D1 database managed by us. Access can be revoked at any time from
          the app connection settings of your Google account (
          <ExternalLink href="https://myaccount.google.com/permissions">https://myaccount.google.com/permissions</ExternalLink>
          ). After revocation, we will promptly delete the stored data.
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>Access Information and Cookies</h2>
        <p className={`${body} mb-3`}>
          This site uses Cloudflare Web Analytics and Google Analytics
          (GA4) to understand access patterns and improve the site.
          Cloudflare Web Analytics does not use cookies and does not collect
          information that identifies individuals (
          <ExternalLink href="https://www.cloudflare.com/privacypolicy/">Cloudflare’s privacy policy</ExternalLink>
          ).
        </p>
        <p className={`${body} mb-3`}>
          Google Analytics uses cookies to collect usage information such as
          pages viewed, referrers, device and browser information, and
          approximate region, and sends it to Google. For how Google collects
          and processes this data, see{' '}
          <ExternalLink href="https://www.google.com/policies/privacy/partners/">How Google uses data when you use our partners’ sites or apps</ExternalLink>
          . We do not use advertising cookies or use data for advertising
          purposes. For access from the EEA, the United Kingdom, and
          Switzerland, we do not perform cookie-based measurement without
          consent.
        </p>
        <p className={`${body} mb-3`}>
          To stop this measurement, disable cookies in your browser settings
          or use the{' '}
          <ExternalLink href="https://tools.google.com/dlpage/gaoptout">Google Analytics opt-out browser add-on</ExternalLink>
          .
        </p>
        <p className={body}>
          For delivery of the site and security protection (bot
          countermeasures), communication information such as IP addresses is
          processed on Cloudflare’s network, and Cloudflare may set cookies
          for security purposes.
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>Google API Services User Data Policy</h2>
        <p className={body}>
          Our tool’s use of information received from Google APIs, and any
          transfer of that information to other apps, complies with the “
          <ExternalLink href="https://developers.google.com/terms/api-services-user-data-policy">
            Google API Services User Data Policy
          </ExternalLink>
          ,” including its Limited Use requirements.
        </p>
      </section>

      <section>
        <h2 className={`${h2} mb-3`}>Contact</h2>
        <p className={body}>
          <Link href="/en/contact" className={link}>
            https://tagtech.jp/en/contact
          </Link>
        </p>
      </section>
    </main>
  )
}
