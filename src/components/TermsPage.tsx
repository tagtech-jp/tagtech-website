import Link from 'next/link'
import { loadDefaultJapaneseParser } from 'budoux'
import type { Lang } from './Nav'

const budouxParser = loadDefaultJapaneseParser()

/** BudouXで文節分割し、文節境界でのみ改行できる形で描画する。
 *  BudouXが英単語の途中（YouTub/e等）や「」の途中で割る場合は結合し直す。 */
function Seg({ text }: { text: string }) {
  const raw = budouxParser.parse(text)
  const phrases: string[] = []
  for (const phrase of raw) {
    const prev = phrases[phrases.length - 1]
    const splitLatinWord =
      prev !== undefined && /[A-Za-z0-9]$/.test(prev) && /^[A-Za-z0-9]/.test(phrase)
    const openQuote =
      prev !== undefined &&
      (prev.match(/「/g)?.length ?? 0) > (prev.match(/」/g)?.length ?? 0)
    // BudouXが「拡張と／して」「その／ため」「形に／します」のように
    // 助詞・形式名詞の前で割る場合は結合し直す（文節途中割れ防止）
    const auxSplit =
      prev !== undefined &&
      (/^(して|し|します|ため|ために|こと|もの|よう|とき|ところ|他|いいます|ついては|より|よる)/.test(phrase) ||
        /その$/.test(prev))
    if (splitLatinWord || openQuote || auxSplit) {
      phrases[phrases.length - 1] = prev + phrase
    } else {
      phrases.push(phrase)
    }
  }
  // 長すぎる文節は、モバイルで溢れないよう自然な切れ目（・、助詞）で二次分割する
  const subSplit = (phrase: string): string[] => {
    if (phrase.length <= 16) return [phrase]
    const parts: string[] = []
    let rest = phrase
    while (rest.length > 16) {
      const window = rest.slice(0, 17)
      let cut = Math.max(window.lastIndexOf('・'), window.lastIndexOf('、'))
      if (cut < 2) {
        const m = window.match(/^.*[はがをにのでとへも]/)
        cut = m ? m[0].length - 1 : -1
      }
      if (cut < 2) {
        // 複合名詞（例: 飲食店向けLINE公式AIチャットボット設定代行）は
        // 文字種の切れ目（漢字/かな/英字/カタカナ）で割る。溢れ防止が優先
        const cls = (c: string) =>
          /[A-Za-z0-9]/.test(c) ? 'latin' : /[ァ-ヶー]/.test(c) ? 'kata' : /[ぁ-ん]/.test(c) ? 'hira' : 'kanji'
        for (let i = window.length - 1; i >= 3; i--) {
          const a = cls(window[i - 1]); const b = cls(window[i])
          // 英字/カタカナが絡む切れ目だけ（読み方のような漢字+送り仮名は割らない）
          if (a !== b && (a === 'latin' || b === 'latin' || a === 'kata' || b === 'kata')) { cut = i - 1; break }
        }
      }
      if (cut < 2) {
        if (rest.length <= 20) break // 収まる長さは割らない
        cut = 9 // 最終手段: 溢れるより割る
      }
      while (cut + 1 < rest.length && /[）。、」]/.test(rest[cut + 1])) cut += 1
      parts.push(rest.slice(0, cut + 1))
      rest = rest.slice(cut + 1)
    }
    parts.push(rest)
    return parts
  }
  const finalPhrases = phrases.flatMap(subSplit)
  return (
    <>
      {finalPhrases.map((phrase, i) => (
        <span key={i}>
          <span className="keep">{phrase.replace(/ /g, '\u00a0')}</span>
          {i < finalPhrases.length - 1 && <wbr />}
        </span>
      ))}
    </>
  )
}


const body = 'text-body leading-body tracking-body text-ash'
const h2 = 'text-heading-sm leading-heading-sm font-semibold text-snow'
const link = 'text-electric-iris underline-offset-4 hover:underline'

const JA_PROHIBITED = [
  '本サイトへの自動化されたアクセス、クローリング、スクレイピング、スパイダリング、その他プログラム等を用いた本コンテンツの収集、抽出、複製、蓄積',
  '本コンテンツの全部または一部を、テキスト・データマイニング、情報解析、統計解析、検索インデックスの作成（運営者が明示的に許可した検索エンジンによる通常のインデックス作成を除く）に利用すること',
  '本コンテンツを、人工知能、機械学習モデル、生成AI、大規模言語モデル等の学習、事前学習、追加学習（ファインチューニング）、強化学習、評価、検証に利用すること',
  '本コンテンツを用いて、RAG（検索拡張生成）用データベース、ベクトルデータベース、埋め込み（embedding）、要約・翻訳・言い換えのためのコーパスを作成し、または第三者に作成させること',
  '前各号の目的で、本コンテンツを第三者に提供、販売、貸与、送信、共有すること',
  'robots.txt、ai.txt、tdmrep.json、HTTPヘッダー、メタタグその他の機械可読な意思表示、アクセス制限、レート制限、認証、CAPTCHAその他の技術的保護手段を回避し、または無効化して本サイトにアクセスすること',
  '本サイトのサーバー、ネットワークまたは運営に過度な負荷を与える頻度・方法でアクセスすること',
  '本コンテンツを複製、翻案、公衆送信、再配布し、または本コンテンツと実質的に同一・類似のデータベース、サービス、生成物を提供すること',
]

const EN_PROHIBITED = [
  'Automated access to this site, including crawling, scraping, and spidering, and collecting, extracting, copying, or storing content by automated means',
  'Using all or part of the content for text and data mining, information analysis, statistical analysis, or creating a search index (except ordinary indexing by search engines expressly permitted by the operator)',
  'Using the content to train, pre-train, fine-tune, reinforce, evaluate, or verify artificial intelligence, machine-learning models, generative AI, or large language models',
  'Creating, or having a third party create, RAG databases, vector databases, embeddings, or corpora for summarization, translation, or paraphrasing from the content',
  'Providing, selling, lending, transmitting, or sharing the content with third parties for any of the above purposes',
  'Circumventing or disabling robots.txt, ai.txt, tdmrep.json, HTTP headers, meta tags, or other machine-readable notices, access controls, rate limits, authentication, CAPTCHAs, or other technical measures',
  'Accessing this site at a frequency or in a manner that imposes an excessive load on its servers, network, or operation',
  'Reproducing, adapting, publicly transmitting, or redistributing the content, or providing a database, service, or output substantially identical or similar to the content',
]

function JaTerms() {
  const sections: { heading: React.ReactNode; paragraphs: string[] }[] = [
    {
      heading: <span className="keep">権利の留保</span>,
      paragraphs: [
        '本サイトに掲載される文章、画像、イラスト、写真、音声、動画、音楽、データ、データベース、プログラム、デザイン、ロゴ、キャラクターその他一切のコンテンツ（以下「本コンテンツ」といいます）に関する著作権、著作隣接権、商標権その他の知的財産権および一切の権利は、運営者 tagtech または正当な権利者に帰属します。運営者は、本コンテンツについて、テキスト・データマイニング、情報解析、機械学習および人工知能の開発・学習に係る一切の権利を明示的に留保します（rights reserved / TDM reservation）。',
      ],
    },
  ]
  const rest: { heading: React.ReactNode; paragraphs: string[] }[] = [
    {
      heading: (
        <>
          <span className="keep">機械可読な</span><wbr/><span className="keep">留保の尊重</span>
        </>
      ),
      paragraphs: [
        '利用者は、本サイトが robots.txt、/.well-known/tdmrep.json、tdm-reservation ヘッダー、メタタグその他により表示する権利留保およびアクセス条件を尊重しなければなりません。当該表示は、本規約の禁止を補完するものであり、表示の有無にかかわらず本規約の禁止は適用されます。',
      ],
    },
    {
      heading: <span className="keep">例外</span>,
      paragraphs: [
        '前各項は、法令により明示的に認められる私的利用、引用その他適法な利用までを禁止するものではありません。ただし、利用者が本規約に同意して本サイトを利用する場合、利用者は契約上、本規約の禁止を遵守するものとします。検索エンジンによる通常のクローリングおよびインデックス作成については、運営者が robots.txt 等で許可した範囲に限ります。',
      ],
    },
    {
      heading: <span className="keep">違反時の措置</span>,
      paragraphs: [
        '運営者は、本規約に違反するアクセスまたは利用を検知した場合、事前の通知なく、アクセスの遮断、IPアドレス・ユーザーエージェント等の制限、アカウントの停止、コンテンツ提供の停止その他必要な措置を講じることができます。利用者は、違反により運営者または第三者に損害を与えた場合、その損害を賠償する責任を負います。',
      ],
    },
    {
      heading: <span className="keep">削除等の請求</span>,
      paragraphs: [
        '運営者は、本規約に違反して収集・学習に利用された本コンテンツについて、収集者・学習者に対し、収集データ、複製物、データベースからの削除、使用停止、および法令・契約上認められる範囲での是正を求めることができます。',
      ],
    },
  ]
  return (
    <>
      {sections.map((sec, i) => (
        <section key={i} className="mb-10">
          <h2 className={`${h2} mb-3`}>{sec.heading}</h2>
          {sec.paragraphs.map((para) => (
            <p key={para} className={body}>
              <Seg text={para} />
            </p>
          ))}
        </section>
      ))}
      <section className="mb-10">
        <h2 className={`${h2} mb-3`}><span className="keep">禁止行為</span></h2>
        <p className={`${body} mb-3`}>
          <Seg text="利用者は、運営者の事前の書面による許諾なく、次の行為をしてはなりません。" />
        </p>
        <ol className={`${body} list-decimal pl-6 space-y-2`}>
          {JA_PROHIBITED.map((item) => (
            <li key={item}>
              <Seg text={item} />
            </li>
          ))}
        </ol>
      </section>
      {rest.map((sec, i) => (
        <section key={i} className="mb-10">
          <h2 className={`${h2} mb-3`}>{sec.heading}</h2>
          {sec.paragraphs.map((para) => (
            <p key={para} className={body}>
              <Seg text={para} />
            </p>
          ))}
        </section>
      ))}
      <section className="mb-10">
        <h2 className={`${h2} mb-3`}><span className="keep">許諾の申請</span></h2>
        <p className={`${body} mb-3`}>
          <Seg text="本コンテンツのスクレイピング、データマイニング、AI学習等への利用を希望する場合は、事前に運営者の書面による許諾（有償ライセンスを含む）を取得してください。許諾なく行われた利用は、許諾申請の有無にかかわらず禁止されます。" />
        </p>
        <p className={body}>
          <Seg text="お問い合わせは" />{' '}
          <Link href="/contact" className={link}>お問い合わせページ</Link>
          <Seg text="からお願いします。" />
        </p>
      </section>
      <section className="mb-10">
        <h2 className={`${h2} mb-3`}><span className="keep">準拠法・</span><wbr/><span className="keep">管轄裁判所</span></h2>
        <p className={`${body} mb-3`}>
          <Seg text="本規約および本サイトの利用に関する一切の事項は、日本法に準拠し、日本法に従って解釈されるものとします。" />
        </p>
        <p className={`${body} mb-3`}>
          <Seg text="本規約または本サイトの利用に関して生じた紛争については、運営者の所在地を管轄する裁判所を第一審の専属的合意管轄裁判所とします。ただし、法令により他の裁判所が専属管轄を有する場合、または消費者契約法その他の強行法規により本項の効力が制限される場合は、その法令の定めに従います。" />
        </p>
        <p className={body}>
          <Seg text="前項は、運営者が、侵害行為地、被告の住所地その他法令上管轄が認められる裁判所において、差止め、損害賠償その他の請求を行うことを妨げるものではありません。" />
        </p>
      </section>
      <section>
        <h2 className={`${h2} mb-3`}>English summary</h2>
        <p className={`${body} mb-3`}>
          All content on this site is owned by tagtech or its licensors. All
          rights are reserved, including text and data mining (TDM) rights.
          Without prior written permission, you must not scrape, crawl, mine,
          copy, or collect content by automated means, or use content for
          AI/machine-learning training, fine-tuning, evaluation, embeddings,
          or RAG databases, or provide content to third parties for such
          purposes. You must respect robots.txt, /.well-known/tdmrep.json,
          tdm-reservation headers, meta tags, access controls, and rate
          limits, and must not circumvent technical measures. This does not
          prohibit uses expressly permitted by applicable law, such as lawful
          quotation or private use; if you use this site under these Terms,
          you agree to comply with this section as a contractual obligation.
          Search-engine crawling and indexing are permitted only as allowed by
          robots.txt.
        </p>
        <p className={`${body} mb-3`}>
          These Terms are governed by the laws of Japan. Disputes arising from
          these Terms or use of this site shall be subject to the exclusive
          jurisdiction of the court having jurisdiction over the
          operator&apos;s location as the court of first instance, except
          where mandatory law provides otherwise. This does not prevent
          tagtech from bringing claims in any other court of competent
          jurisdiction.
        </p>
        <p className={body}>
          <Seg text="日本語版と英語版で解釈が異なる場合は、日本語版を優先します。" />
        </p>
      </section>
    </>
  )
}

function EnTerms() {
  return (
    <>
      <p className={`${body} mb-10`}>
        This is an English summary of the Japanese Terms of Use. In case of
        any discrepancy, the Japanese version prevails.
      </p>
      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>Reservation of rights</h2>
        <p className={body}>
          All content on this site — text, images, illustrations, photographs,
          audio, video, music, data, databases, programs, designs, logos, and
          characters — is owned by the operator, tagtech, or its licensors.
          All rights are expressly reserved, including text and data mining
          (TDM) rights and rights relating to information analysis,
          machine learning, and the development and training of artificial
          intelligence.
        </p>
      </section>
      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>Prohibited acts</h2>
        <p className={`${body} mb-3`}>
          Without prior written permission from the operator, you must not:
        </p>
        <ol className={`${body} list-decimal pl-6 space-y-2`}>
          {EN_PROHIBITED.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>
      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>Machine-readable reservation</h2>
        <p className={body}>
          You must respect the reservation of rights and access conditions
          indicated by robots.txt, /.well-known/tdmrep.json, tdm-reservation
          headers, meta tags, and similar means. These indications supplement
          these Terms; the prohibitions apply whether or not such an
          indication is present.
        </p>
      </section>
      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>Exceptions</h2>
        <p className={body}>
          These Terms do not prohibit private use, quotation, or other lawful
          use expressly permitted by applicable law. If you use this site
          under these Terms, you agree to comply with the prohibitions as a
          contractual obligation. Search-engine crawling and indexing are
          permitted only as allowed by robots.txt.
        </p>
      </section>
      <section className="mb-10">
        <h2 className={`${h2} mb-3`}>Measures and deletion requests</h2>
        <p className={`${body} mb-3`}>
          If the operator detects access or use in violation of these Terms,
          it may, without prior notice, block access, restrict IP addresses or
          user agents, suspend accounts, or stop providing content. You are
          liable for damages caused by your violation.
        </p>
        <p className={body}>
          For content collected or used for training in violation of these
          Terms, the operator may request deletion from collected data,
          copies, and databases, cessation of use, and correction to the
          extent permitted by law and contract. To request permission
          (including a paid license), contact the operator in advance via the{' '}
          <Link href="/en/contact" className={link}>contact page</Link>.
        </p>
      </section>
      <section>
        <h2 className={`${h2} mb-3`}>Governing law and jurisdiction</h2>
        <p className={`${body} mb-3`}>
          These Terms and all matters relating to use of this site are
          governed by the laws of Japan and shall be interpreted in
          accordance with Japanese law.
        </p>
        <p className={`${body} mb-3`}>
          Disputes arising from these Terms or use of this site shall be
          subject to the exclusive jurisdiction of the court having
          jurisdiction over the operator&apos;s location as the court of first
          instance, except where mandatory law provides otherwise.
        </p>
        <p className={body}>
          This does not prevent tagtech from bringing claims for injunctions,
          damages, or other relief in any other court of competent
          jurisdiction.
        </p>
      </section>
    </>
  )
}

const SUMMARY: Record<
  Exclude<Lang, 'ja' | 'en'>,
  { notice: string; heading: string; paragraphs: string[]; governing: string }
> = {
  zh: {
    notice:
      '本页为日语版使用条款的中文摘要。如有不一致，以日语版为准。',
    heading: '权利保留与禁止抓取、AI训练',
    paragraphs: [
      '本站全部内容（文章、图片、音频、视频、数据、程序、设计、标志、角色等）的权利归运营者 tagtech 或正当权利人所有，文本与数据挖掘（TDM）、信息分析、机器学习及人工智能开发与训练的相关权利均明确保留。',
      '未经运营者事先书面许可，不得以自动化方式访问、抓取、爬取、挖掘、复制或收集本站内容；不得将内容用于AI/机器学习训练、微调、评估、嵌入向量或RAG数据库；不得为上述目的向第三方提供内容；不得规避 robots.txt、/.well-known/tdmrep.json、tdm-reservation 标头、元标签、访问限制或速率限制；不得以给服务器造成过度负荷的方式访问；不得复制、改编、公开传播或再分发内容，或提供与内容实质相同或类似的数据库、服务或生成物。',
      '法律法规明确允许的私人使用、引用等合法使用不在禁止之列；但在使用本条款使用本站时，须作为合同义务遵守上述禁止。搜索引擎的通常抓取与索引仅限于 robots.txt 允许的范围。违反时，运营者可不经事先通知采取阻断访问等措施，并可要求删除被违规收集或用于训练的内容。希望获得许可（包括付费许可）时，请事先通过联系页面申请。',
    ],
    governing:
      '本条款及本站使用相关的一切事项适用日本法，并依日本法解释。因本条款或本站使用产生的争议，以管辖运营者所在地的法院为第一审专属协议管辖法院；法律法规另有强制性规定的除外。这不妨碍 tagtech 向其他有管辖权的法院提出请求。',
  },
  'zh-tw': {
    notice:
      '本頁為日語版使用條款的繁體中文摘要。如有不一致，以日語版為準。',
    heading: '權利保留與禁止抓取、AI訓練',
    paragraphs: [
      '本站全部內容（文章、圖片、音訊、影片、資料、程式、設計、標誌、角色等）的權利歸營運者 tagtech 或正當權利人所有，文本與資料探勘（TDM）、資訊分析、機器學習及人工智慧開發與訓練的相關權利均明確保留。',
      '未經營運者事先書面許可，不得以自動化方式存取、抓取、爬取、探勘、複製或收集本站內容；不得將內容用於AI/機器學習訓練、微調、評估、嵌入向量或RAG資料庫；不得為上述目的向第三方提供內容；不得規避 robots.txt、/.well-known/tdmrep.json、tdm-reservation 標頭、meta 標籤、存取限制或速率限制；不得以造成伺服器過度負荷的方式存取；不得複製、改編、公開傳輸或再散布內容，或提供與內容實質相同或類似的資料庫、服務或生成物。',
      '法令明確允許的私人使用、引用等合法使用不在禁止之列；但在使用本條款使用本站時，須作為契約義務遵守上述禁止。搜尋引擎的通常爬取與索引僅限於 robots.txt 允許的範圍。違反時，營運者可不經事先通知採取封鎖存取等措施，並可要求刪除被違規收集或用於訓練的內容。希望取得許可（包括付費授權）時，請事先透過聯絡頁面申請。',
    ],
    governing:
      '本條款及本站使用相關的一切事項適用日本法，並依日本法解釋。因本條款或本站使用產生的爭議，以管轄營運者所在地的法院為第一審專屬合意管轄法院；法令另有強制性規定者除外。這不妨礙 tagtech 向其他有管轄權的法院提出請求。',
  },
  ko: {
    notice:
      '이 페이지는 일본어판 이용약관의 한국어 요약입니다. 해석이 다를 경우 일본어판이 우선합니다.',
    heading: '권리 유보와 스크레이핑·AI 학습 금지',
    paragraphs: [
      '이 사이트의 모든 콘텐츠(글, 이미지, 음성, 영상, 데이터, 프로그램, 디자인, 로고, 캐릭터 등)에 관한 권리는 운영자 tagtech 또는 정당한 권리자에게 있으며, 텍스트·데이터 마이닝(TDM), 정보 분석, 기계학습 및 인공지능 개발·학습에 관한 권리는 명시적으로 유보됩니다.',
      '운영자의 사전 서면 허가 없이 자동화된 방식으로 이 사이트에 접근하거나 콘텐츠를 스크레이핑, 크롤링, 마이닝, 복제, 수집해서는 안 됩니다. 콘텐츠를 AI/기계학습 학습, 미세 조정, 평가, 임베딩, RAG 데이터베이스에 사용하거나, 이러한 목적으로 제3자에게 제공해서도 안 됩니다. robots.txt, /.well-known/tdmrep.json, tdm-reservation 헤더, 메타 태그, 접근 제한, 속도 제한을 우회해서는 안 되며, 서버에 과도한 부하를 주는 접근, 콘텐츠의 복제·각색·공중송신·재배포, 콘텐츠와 실질적으로 동일하거나 유사한 데이터베이스·서비스·생성물의 제공도 금지됩니다.',
      '법령으로 명시적으로 허용되는 사적 이용, 인용 등 적법한 이용은 금지 대상이 아닙니다. 다만 이 약관에 따라 사이트를 이용하는 경우 위 금지를 계약상 의무로 준수해야 합니다. 검색 엔진의 통상적인 크롤링과 인덱싱은 robots.txt가 허용하는 범위에서만 가능합니다. 위반 시 운영자는 사전 통지 없이 접근 차단 등의 조치를 취할 수 있고, 위반하여 수집·학습에 사용된 콘텐츠의 삭제를 요청할 수 있습니다. 허가(유료 라이선스 포함)를 원하시면 사전에 문의 페이지를 통해 신청해 주세요.',
    ],
    governing:
      '이 약관 및 이 사이트 이용에 관한 모든 사항은 일본법을 준거법으로 하며 일본법에 따라 해석됩니다. 이 약관 또는 이 사이트 이용과 관련하여 발생한 분쟁은 운영자의 소재지를 관할하는 법원을 제1심 전속적 합의관할 법원으로 합니다. 다만 강행법규에 달리 정함이 있는 경우는 그에 따릅니다. 이는 tagtech가 관할권이 있는 다른 법원에 청구를 제기하는 것을 방해하지 않습니다.',
  },
}

export default function TermsPage({ lang }: { lang: Lang }) {
  const titles: Record<Lang, { title: string; updated: string }> = {
    ja: { title: '利用規約', updated: '最終更新日：2026年12月18日' },
    en: { title: 'Terms of Use', updated: 'Last updated: December 18, 2026' },
    zh: { title: '使用条款', updated: '最后更新：2026年12月18日' },
    'zh-tw': { title: '使用條款', updated: '最後更新：2026年12月18日' },
    ko: { title: '이용약관', updated: '최종 업데이트: 2026년 12월 18일' },
  }
  const t = titles[lang]
  return (
    <main className="max-w-3xl mx-auto px-5 sm:px-8 py-14 lg:py-24">
      <h1 className="text-display-sm leading-[1.15] tracking-display-sm lg:text-[3.25rem] lg:leading-[1.05] font-semibold text-snow mb-3">
        {lang === 'ja' ? <span className="keep">利用規約</span> : t.title}
      </h1>
      <p className="text-body leading-body tracking-body text-smoke mb-10">
        {lang === 'ja' ? (
          <span className="keep keep-long">最終更新日：2026年12月18日</span>
        ) : (
          t.updated
        )}
      </p>
      {lang === 'ja' ? (
        <JaTerms />
      ) : lang === 'en' ? (
        <EnTerms />
      ) : (
        <>
          <p className={`${body} mb-10`}>{SUMMARY[lang].notice}</p>
          <section className="mb-10">
            <h2 className={`${h2} mb-3`}>{SUMMARY[lang].heading}</h2>
            {SUMMARY[lang].paragraphs.map((p) => (
              <p key={p} className={`${body} mb-3`}>
                {p}
              </p>
            ))}
          </section>
          <section>
            <p className={`${body} mb-3`}>{SUMMARY[lang].governing}</p>
            <p className={body}>
              <Link href="/terms" className={link}>
                https://tagtech.jp/terms/
              </Link>
            </p>
          </section>
        </>
      )}
    </main>
  )
}
