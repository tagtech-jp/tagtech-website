import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'プライバシーポリシー',
  description:
    'TagTech のプライバシーポリシー — お問い合わせフォームと TagTech Growth Collector で取得する情報・利用目的・委託先・保管と削除について',
  alternates: {
    canonical: '/privacy/',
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
        <span className="keep"><span className="keep">プライバシーポリシー</span></span>
      </h1>
      <p className="text-body leading-body tracking-body text-smoke mb-10"><span className="keep keep-long"><span className="keep keep-long">最終更新日：2026年10月8日</span></span></p>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>事業者</h2>
        <p className={body}><span className="keep">TagTech</span><wbr/><span className="keep"><span className="keep">（個人事業）</span></span></p>
        <p className={body}>
          お問い合わせ：{' '}
          <Link href="/contact" className={link}>
            https://tagtech.jp/contact
          </Link>
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-4`}><span className="keep">取得する</span><wbr/><span className="keep">情報</span></h2>

        <h3 className={`${h3} mb-2`}><span className="keep"><span className="keep">お問い合わせフォーム</span></span></h3>
        <p className={`${body} mb-3`}><span className="keep">当サイトの</span><wbr/><span className="keep"><span className="keep">お問い合わせフォームで</span></span><wbr/><span className="keep">は、</span><wbr/><span className="keep">ご回答の</span><wbr/><span className="keep">ために</span><wbr/><span className="keep">次の</span><wbr/><span className="keep">情報を</span><wbr/><span className="keep"><span className="keep">取得します。</span></span></p>
        <ul className={`${body} list-disc pl-6 space-y-1 mb-3`}>
          <li>お名前</li>
          <li><span className="keep"><span className="keep">メールアドレス</span></span></li>
          <li><span className="keep">件名・</span><wbr/><span className="keep"><span className="keep">メッセージ本文</span></span></li>
        </ul>
        <p className={`${body} mb-6`}>
          <span className="keep">また、</span><wbr/><span className="keep">不正な</span><wbr/><span className="keep">自動送信を</span><wbr/><span className="keep">防ぐ</span><wbr/><span className="keep">ために</span><wbr/><span className="keep">Cloudflare, </span><wbr/><span className="keep"><span className="keep">Inc. の</span></span><wbr/><span className="keep"><span className="keep">「Turnstile」を</span></span><wbr/><span className="keep"><span className="keep">利用しています。</span></span><wbr/><span className="keep">Turnstile
</span><wbr/><span className="keep">         </span><wbr/><span className="keep"> の</span><wbr/><span className="keep"><span className="keep">動作にともない、</span></span><wbr/><span className="keep"><span className="keep">IP アドレスや</span></span><wbr/><span className="keep">ブラウザの</span><wbr/><span className="keep">情報が</span><wbr/><span className="keep">Cloudflare </span><wbr/><span className="keep">に</span><wbr/><span className="keep">よって</span><wbr/><span className="keep"><span className="keep">処理されます</span></span><wbr/><span className="keep">（</span>
          <ExternalLink href="https://www.cloudflare.com/privacypolicy/"><span className="keep">Cloudflare </span><wbr/><span className="keep">の</span><wbr/><span className="keep"><span className="keep">プライバシーポリシー</span></span></ExternalLink>
          ）。
        </p>

        <h3 className={`${h3} mb-2`}>TagTech Growth Collector</h3>
        <p className={`${body} mb-3`}>
          <span className="keep">当方が</span><wbr/><span className="keep">提供する</span><wbr/><span className="keep">ツール</span><wbr/><span className="keep">「TagTech </span><wbr/><span className="keep">Growth </span><wbr/><span className="keep"><span className="keep">Collector」は</span></span><wbr/><span className="keep">、</span><wbr/><span className="keep">Google </span><wbr/><span className="keep"><span className="keep">アカウントの</span></span><wbr/><span className="keep">認可にもと</span><wbr/><span className="keep">づき、</span><wbr/><span className="keep">
          当方が</span><wbr/><span className="keep">運営する</span><wbr/><span className="keep">YouTube </span><wbr/><span className="keep"><span className="keep">チャンネルの</span></span><wbr/><span className="keep">統計情報と</span><wbr/><span className="keep">して</span><wbr/><span className="keep">以下を</span><wbr/><span className="keep"><span className="keep">取得します。</span></span>
        </p>
        <ul className={`${body} list-disc pl-6 space-y-1 mb-3`}>
          <li><span className="keep"><span className="keep">チャンネル登録者数</span></span></li>
          <li><span className="keep">総再生時間</span><wbr/><span className="keep"><span className="keep">（直近365日）</span></span></li>
          <li><span className="keep">ショー</span><wbr/><span className="keep">ト動画の</span><wbr/><span className="keep">再生回数</span><wbr/><span className="keep"><span className="keep">（直近90日）</span></span></li>
        </ul>
        <p className={body}><span className="keep"><span className="keep">視聴者個人を</span></span><wbr/><span className="keep">特定する</span><wbr/><span className="keep">情報、</span><wbr/><span className="keep"><span className="keep">および収益に</span></span><wbr/><span className="keep">関する</span><wbr/><span className="keep">情報は</span><wbr/><span className="keep"><span className="keep">取得しません。</span></span></p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>利用目的</h2>
        <ul className={`${body} list-disc pl-6 space-y-1`}>
          <li><span className="keep"><span className="keep">お問い合わせフォームで</span></span><wbr/><span className="keep">取得した</span><wbr/><span className="keep">情報は、</span><wbr/><span className="keep"><span className="keep">お問い合わせへの</span></span><wbr/><span className="keep">回答と、</span><wbr/><span className="keep">その</span><wbr/><span className="keep">ために</span><wbr/><span className="keep">必要な</span><wbr/><span className="keep">連絡にのみ</span><wbr/><span className="keep"><span className="keep">使用します。</span></span></li>
          <li>
            <span className="keep">Growth </span><wbr/><span className="keep">Collector </span><wbr/><span className="keep">で</span><wbr/><span className="keep">取得した</span><wbr/><span className="keep">情報は、</span><wbr/><span className="keep">当方が</span><wbr/><span className="keep"><span className="keep">チャンネルの</span></span><wbr/><span className="keep">成長状況を</span><wbr/><span className="keep">把握し、</span><wbr/><span className="keep"><span className="keep">コンテンツ制作の</span></span><wbr/><span className="keep">意思決定を</span><wbr/><span className="keep">行う</span><wbr/><span className="keep">目的にのみ</span><wbr/><span className="keep"><span className="keep">使用します。</span></span>
          </li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}><span className="keep"><span className="keep">第三者提供・委託</span></span></h2>
        <p className={`${body} mb-3`}>
          <span className="keep">取得した</span><wbr/><span className="keep">情報を</span><wbr/><span className="keep">第三者に</span><wbr/><span className="keep"><span className="keep">提供・販売する</span></span><wbr/><span className="keep">ことは</span><wbr/><span className="keep"><span className="keep">ありません。</span></span><wbr/><span className="keep">広告配信</span><wbr/><span className="keep">その</span><wbr/><span className="keep">他の</span><wbr/><span className="keep">目的に</span><wbr/><span className="keep">利用する</span><wbr/><span className="keep"><span className="keep">こともありません。</span></span>
        </p>
        <p className={body}>
          <span className="keep"><span className="keep">お問い合わせ内容の</span></span><wbr/><span className="keep">受信には、</span><wbr/><span className="keep"><span className="keep">メール配信サービス</span></span><wbr/><span className="keep">「Resend」</span><wbr/><span className="keep">（Resend, </span><wbr/><span className="keep"><span className="keep">Inc.）と、</span></span><wbr/><span className="keep">当方の</span><wbr/><span className="keep">通知用の</span><wbr/><span className="keep"><span className="keep">非公開チャンネル</span></span><wbr/><span className="keep">（Discord </span><wbr/><span className="keep">Inc.
    </span><wbr/><span className="keep">      が</span><wbr/><span className="keep">提供する</span><wbr/><span className="keep"><span className="keep">「Discord」）を</span></span><wbr/><span className="keep"><span className="keep">利用しており、</span></span><wbr/><span className="keep">これらの</span><wbr/><span className="keep">事業者に</span><wbr/><span className="keep">取扱いを</span><wbr/><span className="keep"><span className="keep">委託しています。</span></span><wbr/><span className="keep"><span className="keep">委託先では、</span></span><wbr/><span className="keep">各社の</span><wbr/><span className="keep"><span className="keep">プライバシーポリシーに</span></span><wbr/><span className="keep">もとづいて</span><wbr/><span className="keep">情報が</span><wbr/><span className="keep"><span className="keep">処理されます。</span></span>
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>保管と削除</h2>
        <p className={`${body} mb-3`}>
          <span className="keep"><span className="keep">お問い合わせの</span></span><wbr/><span className="keep">内容は、</span><wbr/><span className="keep">回答と</span><wbr/><span className="keep">対応の</span><wbr/><span className="keep">記録の</span><wbr/><span className="keep">ために</span><wbr/><span className="keep">保管し、</span><wbr/><span className="keep">対応の</span><wbr/><span className="keep">完了後、</span><wbr/><span className="keep">記録と</span><wbr/><span className="keep">して</span><wbr/><span className="keep">必要な</span><wbr/><span className="keep">期間が</span><wbr/><span className="keep"><span className="keep">過ぎたのちに</span></span><wbr/><span className="keep"><span className="keep">削除します。</span></span><wbr/><span className="keep"><span className="keep">ご本人からの</span></span><wbr/><span className="keep"><span className="keep">開示・訂正・削除の</span></span><wbr/><span className="keep">ご請求は、</span><wbr/><span className="keep"><span className="keep">お問い合わせフォームから</span></span><wbr/><span className="keep">承ります。</span>
        </p>
        <p className={body}>
          <span className="keep">Growth </span><wbr/><span className="keep">Collector </span><wbr/><span className="keep">が</span><wbr/><span className="keep">取得した</span><wbr/><span className="keep">情報は、</span><wbr/><span className="keep">当方が</span><wbr/><span className="keep">管理する</span><wbr/><span className="keep">Cloudflare </span><wbr/><span className="keep">D1 </span><wbr/><span className="keep"><span className="keep">データベースに</span></span><wbr/><span className="keep"><span className="keep">保管します。</span></span><wbr/><span className="keep"><span className="keep">アクセス権の</span></span><wbr/><span className="keep"><span className="keep">取り消しは、</span></span><wbr/><span className="keep">Google
  </span><wbr/><span className="keep">        </span><wbr/><span className="keep"><span className="keep">アカウントの</span></span><wbr/><span className="keep"><span className="keep">アプリ接続設定</span></span><wbr/><span className="keep">（</span>
          <ExternalLink href="https://myaccount.google.com/permissions">https://myaccount.google.com/permissions</ExternalLink>
          <span className="keep">）から</span><wbr/><span className="keep">いつでも</span><wbr/><span className="keep">行えます。</span><wbr/><span className="keep"><span className="keep">取り消し後、</span></span><wbr/><span className="keep">当方は</span><wbr/><span className="keep">速やかに</span><wbr/><span className="keep"><span className="keep">保管データを</span></span><wbr/><span className="keep"><span className="keep">削除します。</span></span>
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>アクセス情報と Cookie</h2>
        <p className={`${body} mb-3`}>
          <span className="keep">当サイトは、</span><wbr/><span className="keep">アクセス状況の</span><wbr/><span className="keep">把握と</span><wbr/><span className="keep">サイト改善の</span><wbr/><span className="keep">ために、</span><wbr/><span className="keep">Cloudflare Web Analytics と</span><wbr/><span className="keep">Google アナリティクス（GA4）を</span><wbr/><span className="keep">利用しています。</span><wbr/><span className="keep">Cloudflare Web Analytics は</span><wbr/><span className="keep">Cookie を使わず、</span><wbr/><span className="keep">個人を特定する</span><wbr/><span className="keep">情報は</span><wbr/><span className="keep">収集しません（</span>
          <ExternalLink href="https://www.cloudflare.com/privacypolicy/"><span className="keep">Cloudflare の</span><wbr/><span className="keep">プライバシー</span><wbr/><span className="keep">ポリシー</span></ExternalLink>
          <span className="keep">）。</span>
        </p>
        <p className={`${body} mb-3`}>
          <span className="keep">Google アナリティクスは</span><wbr/><span className="keep">Cookie を使って、</span><wbr/><span className="keep">閲覧ページ、</span><wbr/><span className="keep">参照元、</span><wbr/><span className="keep">デバイス・</span><wbr/><span className="keep">ブラウザ情報、</span><wbr/><span className="keep">おおよその</span><wbr/><span className="keep">地域などの</span><wbr/><span className="keep">利用状況を</span><wbr/><span className="keep">収集し、</span><wbr/><span className="keep">Google へ</span><wbr/><span className="keep">送信します。</span><wbr/><span className="keep">Google による</span><wbr/><span className="keep">データの</span><wbr/><span className="keep">収集・処理に</span><wbr/><span className="keep">ついては、</span>
          <ExternalLink href="https://www.google.com/policies/privacy/partners/"><span className="keep">Google の</span><wbr/><span className="keep">パートナーサイトに</span><wbr/><span className="keep">おける</span><wbr/><span className="keep">データ使用に</span><wbr/><span className="keep">ついて</span></ExternalLink>
          <span className="keep">を</span><wbr/><span className="keep">ご覧ください。</span><wbr/><span className="keep">広告用の</span><wbr/><span className="keep">Cookie や</span><wbr/><span className="keep">広告目的の</span><wbr/><span className="keep">データ利用は</span><wbr/><span className="keep">行いません。</span><wbr/><span className="keep">EEA・英国・</span><wbr/><span className="keep">スイスからの</span><wbr/><span className="keep">アクセスに</span><wbr/><span className="keep">ついては、</span><wbr/><span className="keep">同意が</span><wbr/><span className="keep">ないため</span><wbr/><span className="keep">Cookie による</span><wbr/><span className="keep">計測を</span><wbr/><span className="keep">行いません。</span>
        </p>
        <p className={`${body} mb-3`}>
          <span className="keep">計測を</span><wbr/><span className="keep">止めたい場合は、</span><wbr/><span className="keep">ブラウザの</span><wbr/><span className="keep">Cookie 設定で</span><wbr/><span className="keep">無効化するか、</span>
          <ExternalLink href="https://tools.google.com/dlpage/gaoptout"><span className="keep">Google</span><wbr/><span className="keep"> アナリティクス</span><wbr/><span className="keep"> オプトアウト</span><wbr/><span className="keep"> アドオン</span></ExternalLink>
          <span className="keep">を</span><wbr/><span className="keep">ご利用ください。</span>
        </p>
        <p className={body}>
          <span className="keep">サイトの</span><wbr/><span className="keep">配信と</span><wbr/><span className="keep">セキュリティ保護</span><wbr/><span className="keep">（ボット対策）の</span><wbr/><span className="keep">ため、</span><wbr/><span className="keep">Cloudflare の</span><wbr/><span className="keep">ネットワーク上で</span><wbr/><span className="keep">IP アドレス等の</span><wbr/><span className="keep">通信情報が</span><wbr/><span className="keep">処理され、</span><wbr/><span className="keep">Cloudflare が</span><wbr/><span className="keep">セキュリティ目的の</span><wbr/><span className="keep">Cookie を</span><wbr/><span className="keep">設定する</span><wbr/><span className="keep">ことが</span><wbr/><span className="keep">あります。</span>
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}><span className="keep">Google </span><wbr/><span className="keep"><span className="keep">API サービスの</span></span><wbr/><span className="keep"><span className="keep">ユーザーデータに</span></span><wbr/><span className="keep">関する</span><wbr/><span className="keep">ポリシー</span></h2>
        <p className={body}>
          <span className="keep">当ツールに</span><wbr/><span className="keep">よる</span><wbr/><span className="keep">Google </span><wbr/><span className="keep"><span className="keep">API から</span></span><wbr/><span className="keep">取得した</span><wbr/><span className="keep">情報の</span><wbr/><span className="keep"><span className="keep">利用および他アプリへ</span></span><wbr/><span className="keep">の</span><wbr/><span className="keep">移転は、</span><wbr/><span className="keep">制限付き</span><wbr/><span className="keep">使用要件を</span><wbr/><span className="keep">含む</span><wbr/><span className="keep">「</span>
          <ExternalLink href="https://developers.google.com/terms/api-services-user-data-policy">
            <span className="keep">Google </span><wbr/><span className="keep"><span className="keep">API サービスの</span></span><wbr/><span className="keep"><span className="keep">ユーザーデータに</span></span><wbr/><span className="keep">関する</span><wbr/><span className="keep">ポリシー</span>
          </ExternalLink>
          <span className="keep">」に</span><wbr/><span className="keep"><span className="keep">準拠します。</span></span>
        </p>
      </section>

      <section>
        <h2 className={`${h2} mb-3`}><span className="keep"><span className="keep">お問い合わせ</span></span></h2>
        <p className={body}>
          <Link href="/contact" className={link}>
            https://tagtech.jp/contact
          </Link>
        </p>
      </section>
    </main>
  )
}
