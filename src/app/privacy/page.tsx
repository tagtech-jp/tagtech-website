import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'プライバシーポリシー',
  description:
    'TagTech のプライバシーポリシー — お問い合わせフォームと TagTech Growth Collector で取得する情報・利用目的・委託先・保管と削除について',
  alternates: { canonical: '/privacy/' },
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
    <main className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-display-sm leading-display-sm tracking-display-sm font-semibold text-snow mb-3">
        <span className="keep">プライバシーポリシー</span>
      </h1>
      <p className="text-body leading-body tracking-body text-smoke mb-10"><span className="keep">最終更新日：2026年10月8日</span></p>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>事業者</h2>
        <p className={body}><span className="keep">TagTech</span><wbr/><span className="keep">（個人事業）</span></p>
        <p className={body}>
          お問い合わせ：{' '}
          <Link href="/contact" className={link}>
            https://tagtech.jp/contact
          </Link>
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-4`}><span className="keep">取得する</span><wbr/><span className="keep">情報</span></h2>

        <h3 className={`${h3} mb-2`}><span className="keep">お問い合わせフォーム</span></h3>
        <p className={`${body} mb-3`}><span className="keep">当サイトの</span><wbr/><span className="keep">お問い合わせフォームでは、</span><wbr/><span className="keep">ご回答の</span><wbr/><span className="keep">ために</span><wbr/><span className="keep">次の</span><wbr/><span className="keep">情報を</span><wbr/><span className="keep">取得します。</span></p>
        <ul className={`${body} list-disc pl-6 space-y-1 mb-3`}>
          <li>お名前</li>
          <li><span className="keep">メールアドレス</span></li>
          <li><span className="keep">件名・メッセージ本文</span></li>
        </ul>
        <p className={`${body} mb-6`}>
          <span className="keep">また、</span><wbr/><span className="keep">不正な</span><wbr/><span className="keep">自動送信を</span><wbr/><span className="keep">防ぐ</span><wbr/><span className="keep">ために</span><wbr/><span className="keep"> Cloudflare, Inc. の</span><wbr/><span className="keep">「Turnstile」を</span><wbr/><span className="keep">利用しています。</span><wbr/><span className="keep">Turnstile
          の</span><wbr/><span className="keep">動作にともない、</span><wbr/><span className="keep">IP アドレスや</span><wbr/><span className="keep">ブラウザの</span><wbr/><span className="keep">情報が</span><wbr/><span className="keep"> Cloudflare に</span><wbr/><span className="keep">よって</span><wbr/><span className="keep">処理されます</span><wbr/><span className="keep">（</span>
          <ExternalLink href="https://www.cloudflare.com/privacypolicy/"><span className="keep">Cloudflare の</span><wbr/><span className="keep">プライバシーポリシー</span></ExternalLink>
          ）。
        </p>

        <h3 className={`${h3} mb-2`}>TagTech Growth Collector</h3>
        <p className={`${body} mb-3`}>
          <span className="keep">当方が</span><wbr/><span className="keep">提供する</span><wbr/><span className="keep">ツール</span><wbr/><span className="keep">「TagTech Growth Collector」は、</span><wbr/><span className="keep">Google アカウントの</span><wbr/><span className="keep">認可にもと</span><wbr/><span className="keep">づき、</span><wbr/><span className="keep">
          当方が</span><wbr/><span className="keep">運営する</span><wbr/><span className="keep"> YouTube チャンネルの</span><wbr/><span className="keep">統計情報と</span><wbr/><span className="keep">して</span><wbr/><span className="keep">以下を</span><wbr/><span className="keep">取得します。</span>
        </p>
        <ul className={`${body} list-disc pl-6 space-y-1 mb-3`}>
          <li><span className="keep">チャンネル登録者数</span></li>
          <li><span className="keep">総再生時間</span><wbr/><span className="keep">（直近365日）</span></li>
          <li><span className="keep">ショー</span><wbr/><span className="keep">ト動画の</span><wbr/><span className="keep">再生回数</span><wbr/><span className="keep">（直近90日）</span></li>
        </ul>
        <p className={body}><span className="keep">視聴者個人を</span><wbr/><span className="keep">特定する</span><wbr/><span className="keep">情報、</span><wbr/><span className="keep">および収益に</span><wbr/><span className="keep">関する</span><wbr/><span className="keep">情報は</span><wbr/><span className="keep">取得しません。</span></p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>利用目的</h2>
        <ul className={`${body} list-disc pl-6 space-y-1`}>
          <li><span className="keep">お問い合わせフォームで</span><wbr/><span className="keep">取得した</span><wbr/><span className="keep">情報は、</span><wbr/><span className="keep">お問い合わせへの</span><wbr/><span className="keep">回答と、</span><wbr/><span className="keep">その</span><wbr/><span className="keep">ために</span><wbr/><span className="keep">必要な</span><wbr/><span className="keep">連絡にのみ</span><wbr/><span className="keep">使用します。</span></li>
          <li>
            <span className="keep">Growth Collector で</span><wbr/><span className="keep">取得した</span><wbr/><span className="keep">情報は、</span><wbr/><span className="keep">当方が</span><wbr/><span className="keep">チャンネルの</span><wbr/><span className="keep">成長状況を</span><wbr/><span className="keep">把握し、</span><wbr/><span className="keep">コンテンツ制作の</span><wbr/><span className="keep">意思決定を</span><wbr/><span className="keep">行う</span><wbr/><span className="keep">目的にのみ</span><wbr/><span className="keep">使用します。</span>
          </li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}><span className="keep">第三者提供・委託</span></h2>
        <p className={`${body} mb-3`}>
          <span className="keep">取得した</span><wbr/><span className="keep">情報を</span><wbr/><span className="keep">第三者に</span><wbr/><span className="keep">提供・販売する</span><wbr/><span className="keep">ことは</span><wbr/><span className="keep">ありません。</span><wbr/><span className="keep">広告配信</span><wbr/><span className="keep">その</span><wbr/><span className="keep">他の</span><wbr/><span className="keep">目的に</span><wbr/><span className="keep">利用する</span><wbr/><span className="keep">こともありません。</span>
        </p>
        <p className={body}>
          <span className="keep">お問い合わせ内容の</span><wbr/><span className="keep">受信には、</span><wbr/><span className="keep">メール配信サービス</span><wbr/><span className="keep">「Resend」</span><wbr/><span className="keep">（Resend, Inc.）と、</span><wbr/><span className="keep">当方の</span><wbr/><span className="keep">通知用の</span><wbr/><span className="keep">非公開チャンネル</span><wbr/><span className="keep">（Discord Inc.
          が</span><wbr/><span className="keep">提供する</span><wbr/><span className="keep">「Discord」）を</span><wbr/><span className="keep">利用しており、</span><wbr/><span className="keep">これらの</span><wbr/><span className="keep">事業者に</span><wbr/><span className="keep">取扱いを</span><wbr/><span className="keep">委託しています。</span><wbr/><span className="keep">委託先では、</span><wbr/><span className="keep">各社の</span><wbr/><span className="keep">プライバシーポリシーにもとづいて</span><wbr/><span className="keep">情報が</span><wbr/><span className="keep">処理されます。</span>
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>保管と削除</h2>
        <p className={`${body} mb-3`}>
          <span className="keep">お問い合わせの</span><wbr/><span className="keep">内容は、</span><wbr/><span className="keep">回答と</span><wbr/><span className="keep">対応の</span><wbr/><span className="keep">記録の</span><wbr/><span className="keep">ために</span><wbr/><span className="keep">保管し、</span><wbr/><span className="keep">対応の</span><wbr/><span className="keep">完了後、</span><wbr/><span className="keep">記録と</span><wbr/><span className="keep">して</span><wbr/><span className="keep">必要な</span><wbr/><span className="keep">期間が</span><wbr/><span className="keep">過ぎたのちに</span><wbr/><span className="keep">削除します。</span><wbr/><span className="keep">
          ご本人からの</span><wbr/><span className="keep">開示・訂正・削除の</span><wbr/><span className="keep">ご請求は、</span><wbr/><span className="keep">お問い合わせフォームから</span><wbr/><span className="keep">承ります。</span>
        </p>
        <p className={body}>
          <span className="keep">Growth Collector が</span><wbr/><span className="keep">取得した</span><wbr/><span className="keep">情報は、</span><wbr/><span className="keep">当方が</span><wbr/><span className="keep">管理する</span><wbr/><span className="keep"> Cloudflare D1 データベースに</span><wbr/><span className="keep">保管します。</span><wbr/><span className="keep">アクセス権の</span><wbr/><span className="keep">取り消しは、</span><wbr/><span className="keep">Google
          アカウントの</span><wbr/><span className="keep">アプリ接続設定</span><wbr/><span className="keep">（</span>
          <ExternalLink href="https://myaccount.google.com/permissions">https://myaccount.google.com/permissions</ExternalLink>
          <span className="keep">）から</span><wbr/><span className="keep">いつでも</span><wbr/><span className="keep">行えます。</span><wbr/><span className="keep">取り消し後、</span><wbr/><span className="keep">当方は</span><wbr/><span className="keep">速やかに</span><wbr/><span className="keep">保管データを</span><wbr/><span className="keep">削除します。</span>
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}><span className="keep">アクセス情報と</span><wbr/><span className="keep"> Cookie</span></h2>
        <p className={`${body} mb-3`}>
          <span className="keep">当サイトは、</span><wbr/><span className="keep">アクセス状況の</span><wbr/><span className="keep">把握の</span><wbr/><span className="keep">ために</span><wbr/><span className="keep"> Cloudflare Web Analytics を</span><wbr/><span className="keep">利用しています。</span><wbr/><span className="keep">Cookie
          を</span><wbr/><span className="keep">使わず、</span><wbr/><span className="keep">個人を</span><wbr/><span className="keep">特定する</span><wbr/><span className="keep">情報は</span><wbr/><span className="keep">収集しません</span><wbr/><span className="keep">（</span>
          <ExternalLink href="https://www.cloudflare.com/privacypolicy/"><span className="keep">Cloudflare の</span><wbr/><span className="keep">プライバシーポリシー</span></ExternalLink>
          <span className="keep">）。</span><wbr/><span className="keep">Google アナリティクス等の</span><wbr/><span className="keep">第三者の</span><wbr/><span className="keep">解析ツールや</span><wbr/><span className="keep">広告用の</span><wbr/><span className="keep"> Cookie は</span><wbr/><span className="keep">使用していません。</span>
        </p>
        <p className={body}>
          <span className="keep">サイトの</span><wbr/><span className="keep">配信と</span><wbr/><span className="keep">セキュリティ保護</span><wbr/><span className="keep">（ボット対策）の</span><wbr/><span className="keep">ため、</span><wbr/><span className="keep">Cloudflare の</span><wbr/><span className="keep">ネットワーク上で</span><wbr/><span className="keep"> IP
          アドレス等の</span><wbr/><span className="keep">通信情報が</span><wbr/><span className="keep">処理され、</span><wbr/><span className="keep">Cloudflare が</span><wbr/><span className="keep">セキュリティ目的の</span><wbr/><span className="keep"> Cookie を</span><wbr/><span className="keep">設定する</span><wbr/><span className="keep">ことがあります。</span>
        </p>
      </section>

      <section className="mb-10">
        <h2 className={`${h2} mb-3`}><span className="keep">Google API サービスの</span><wbr/><span className="keep">ユーザーデータに</span><wbr/><span className="keep">関する</span><wbr/><span className="keep">ポリシー</span></h2>
        <p className={body}>
          <span className="keep">当ツールに</span><wbr/><span className="keep">よる</span><wbr/><span className="keep"> Google API から</span><wbr/><span className="keep">取得した</span><wbr/><span className="keep">情報の</span><wbr/><span className="keep">利用および他アプリへの</span><wbr/><span className="keep">移転は、</span><wbr/><span className="keep">制限付き</span><wbr/><span className="keep">使用要件を</span><wbr/><span className="keep">含む</span><wbr/><span className="keep">「</span>
          <ExternalLink href="https://developers.google.com/terms/api-services-user-data-policy">
            <span className="keep">Google API サービスの</span><wbr/><span className="keep">ユーザーデータに</span><wbr/><span className="keep">関する</span><wbr/><span className="keep">ポリシー</span>
          </ExternalLink>
          <span className="keep">」に</span><wbr/><span className="keep">準拠します。</span>
        </p>
      </section>

      <section>
        <h2 className={`${h2} mb-3`}><span className="keep">お問い合わせ</span></h2>
        <p className={body}>
          <Link href="/contact" className={link}>
            https://tagtech.jp/contact
          </Link>
        </p>
      </section>
    </main>
  )
}
