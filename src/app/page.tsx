import type { Metadata } from 'next'
import Link from 'next/link'
import { loadDefaultJapaneseParser } from 'budoux'
import { Reveal, CountUp } from '@/components/motion'
import { Slideshow, LiteYouTube } from '@/components/slideshow'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
    languages: { ja: '/', en: '/en/', zh: '/zh/', 'zh-tw': '/zh-tw/', ko: '/ko/', 'x-default': '/' },
  },
  title: 'tagtech | AIと一緒に、楽しい毎日を。',
  description:
    'tagtechは、AIと一緒に楽しい毎日を作る個人事業です。金融YouTuber「星宮ゆい」をはじめ、ふわっちの盛り上がり配信とランキングが見られる「えるらん」、決算XBRLの情報サイト「個別の数字」、配信で勝ちたい人のための戦略アプリ「TagDeck」を柱に、占いサイト「朧月」とYouTube動画制作を手がけ、AIで面倒を引き受けて楽しい時間を取り戻すプロダクトを作ります。',
}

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
      (/^(して|し|します|ため|ために|こと|もの|よう|とき|ところ)/.test(phrase) ||
        /その$/.test(prev))
    if (splitLatinWord || openQuote || auxSplit) {
      phrases[phrases.length - 1] = prev + phrase
    } else {
      phrases.push(phrase)
    }
  }
  // 長すぎる文節は、モバイルで溢れないよう自然な切れ目（・、助詞）で二次分割する
  const subSplit = (phrase: string): string[] => {
    if (phrase.length <= 10) return [phrase]
    const parts: string[] = []
    let rest = phrase
    while (rest.length > 10) {
      const window = rest.slice(0, 11)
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
        if (rest.length <= 18) break // 収まる長さは割らない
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
          <span className="keep">{phrase}</span>
          {i < finalPhrases.length - 1 && <wbr />}
        </span>
      ))}
    </>
  )
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: '星宮ゆい',
      url: 'https://yui.tagtech.jp',
      description:
        '銀髪ツインテール、関西弁の金融YouTuber「星宮ゆい」の公式ページ。相場の動きや決算、経済指標を出典と仕組みから分かりやすく解説し、スイーツ・邦楽ロック・読書の話題も届けます。',
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'WebSite',
      name: 'えるらん',
      url: 'https://eruran.tagtech.jp',
      description:
        'ふわっちの盛り上がり配信、全体ランキング、イベント別ランキングをひと目で確認できるランキングサイト。推しの配信も、イベントの行方も追えます。',
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'WebSite',
      name: '個別の数字',
      url: 'https://kobetsu.tagtech.jp',
      description:
        '決算発表と開示書類（EDINET・SEC EDGAR）のXBRL数字を、同業他社との並置とチャートで整理する情報サイト。出典と算式を明記し、投資助言ではなく事実の提示に徹します。',
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'TagDeck',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: 'https://tagdeck.jp',
      description:
        '配信で勝ちたい人のための戦略アプリ。無駄な配信時間を減らし、イベントの勝ち筋を把握し、リスナーとの関係を強化し、配信活動の収益性を改善するための数字を、配信中に一目で分かる形にします。オープンベータ無料公開中。',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY' },
      publisher: { '@id': 'https://tagtech.jp/#org' },
    },
    {
      '@type': 'SoftwareApplication',
      name: '朧月',
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'Web',
      url: 'https://oborozuki.jp',
      description: '12星座×今日の運勢ランキング、無料タロット占い、タロット78枚の意味解説を公開する占いサイト。',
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


const commissionGroups = [
  {
    platform: 'ランサーズ',
    note: '価格は税別表示です。',
    items: [
      { name: 'Shorts制作一括パック', price: '24,800円〜（税別）／27,280円〜（税込）', href: 'https://www.lancers.jp/menu/detail/1362736' },
      { name: 'AI UGC・商品PRショート', price: '14,000円〜（税別）／15,400円〜（税込）', href: 'https://www.lancers.jp/menu/detail/1361908' },
      { name: '動画サムネイル制作', price: '10,000円〜（税別）／11,000円〜（税込）', href: 'https://www.lancers.jp/menu/detail/1362732' },
      { name: '競合・市場・価格調査レポート', price: '15,000円〜（税別）／16,500円〜（税込）', href: 'https://www.lancers.jp/menu/detail/1362733' },
      { name: 'GAS・スプレッドシート業務自動化', price: '50,000円〜（税別）／55,000円〜（税込）', href: 'https://www.lancers.jp/menu/detail/1362735' },
      { name: 'Excelマクロ・VBA・データ整形', price: '10,000円〜（税別）／11,000円〜（税込）', href: 'https://www.lancers.jp/menu/detail/1361460' },
      { name: '飲食店向けLINE公式AIチャットボット設定代行', price: '49,800円〜（税別）／54,780円〜（税込）', href: 'https://www.lancers.jp/menu/detail/1362656' },
      { name: '配信切り抜きShorts制作', price: '12,000円〜（税別）／13,200円〜（税込）', href: 'https://www.lancers.jp/menu/detail/1363216' },
      { name: 'LP制作', price: '49,800円〜（税別）／54,780円〜（税込）', href: 'https://www.lancers.jp/menu/detail/1363232' },
      { name: 'ショート自動生成システム構築', price: '50,000円〜（税別）／55,000円〜（税込）', href: 'https://www.lancers.jp/menu/detail/1363229' },
    ],
  },
  {
    platform: 'ココナラ',
    note: '表示価格は税込です。',
    items: [
      { name: 'AI UGC・商品PRショート', price: '16,000円〜（税込）', href: 'https://coconala.com/services/4581585' },
      { name: 'Shorts一括制作', price: '28,000円〜（税込）', href: 'https://coconala.com/services/4593612' },
      { name: 'ショート自動生成システム構築', price: '55,000円〜（税込）', href: 'https://coconala.com/services/4593656' },
      { name: 'AI業務自動化・チャットボット構築', price: '55,000円〜（税込）', href: 'https://coconala.com/services/4593690' },
      { name: '動画サムネイル制作', price: '3,500円〜（税込）', href: 'https://coconala.com/services/4593693' },
      { name: 'LP制作', price: '55,000円〜（税込）', href: 'https://coconala.com/services/4593712' },
      { name: '定期レポート自動生成構築', price: '44,000円〜（税込）', href: 'https://coconala.com/services/4593726' },
      { name: 'Googleビジネスプロフィール整備', price: '28,000円〜（税込）', href: 'https://coconala.com/services/4593734' },
      { name: '競合・市場・価格調査レポート', price: '17,000円〜（税込）', href: 'https://coconala.com/services/4593741' },
      { name: '占い・診断コンテンツ制作', price: '3,500円〜（税込）', href: 'https://coconala.com/services/4593748' },
      { name: 'Notion・シート業務基盤構築', price: '33,000円〜（税込）', href: 'https://coconala.com/services/4593758' },
      { name: '議事録・文字起こし', price: '3,500円〜（税込）', href: 'https://coconala.com/services/4593766' },
      { name: '飲食店LINE公式AI自動返信設定代行', price: '55,000円〜（税込）', href: 'https://coconala.com/services/4589250' },
      { name: '配信切り抜きShorts制作', price: '13,000円〜（税込）', href: 'https://coconala.com/services/4594526' },
    ],
  },
  {
    platform: 'BOOTH',
    note: '表示価格は税込です。',
    items: [
      { name: '動画サムネイル制作 5枚パック', price: '9,800円（税別）／10,780円（税込）', href: 'https://tagtech-digital.booth.pm/items/9377035' },
      { name: 'Shorts動画制作 一括パック10本', price: '39,800円（税別）／43,780円（税込）', href: 'https://tagtech-digital.booth.pm/items/9377085' },
      { name: '字幕テンプレート集 全12スタイル', price: '1,480円（税別）／1,628円（税込）', href: 'https://tagtech-digital.booth.pm/items/9377130' },
      { name: 'OBS配信画面素材パック', price: '2,980円（税別）／3,278円（税込）', href: 'https://tagtech-digital.booth.pm/items/9377766' },
      { name: '配信収益・経費管理 Excelテンプレート', price: '2,980円（税別）／3,278円（税込）', href: 'https://tagtech-digital.booth.pm/items/9377782' },
      { name: '星宮ゆい グッズパック', price: '2,480円（税別）／2,728円（税込）', href: 'https://tagtech-digital.booth.pm/items/9377800' },
      { name: '企画特化 動く配信背景セット', price: '2,480円（税別）／2,728円（税込）', href: 'https://tagtech-digital.booth.pm/items/9377854' },
      { name: '飲食店向けLINE公式AIチャットボット設定代行', price: '49,800円〜（税別）／54,780円〜（税込）', href: 'https://tagtech-digital.booth.pm/items/9408700' },
    ],
  },
]

const stats = [
  { to: 4, suffix: '', label: '公開中のプロダクト' },
  { to: 4, suffix: '', label: 'YouTubeチャンネル' },
  { to: 15, suffix: '', label: '競合チャンネルを日次計測' },
  { to: 30, suffix: '秒', label: 'で試せるTagDeckデモ' },
]

const pillars = [
  {
    name: '星宮ゆい',
    img: '/images/products/yui-original.webp',
    imgAlt: '星宮ゆいの原画',
    imgFit: 'contain',
    tagline: '金融YouTuber',
    status: '配信・動画公開中',
    desc: '銀髪ツインテール、関西弁の金融YouTuber。相場の動きや決算、経済指標を出典と仕組みから解説し、スイーツ・邦楽ロック・読書の話題も届けます。',
    links: [
      { label: '星宮ゆいのページ', href: 'https://yui.tagtech.jp/' },
      { label: 'YouTube', href: 'https://www.youtube.com/@hoshimiya_yui77' },
      { label: 'noteで読む🌰', href: 'https://note.com/hoshimiya_yui77' },
    ],
  },
  {
    name: 'えるらん',
    img: '/images/products/eruran-1.webp',
    imgFit: 'cover',
    imgAlt: 'えるらんの盛り上がり配信画面',
    tagline: '今、盛り上がってる配信が分かる',
    status: '公開中',
    desc: 'ふわっちの盛り上がり配信、全体ランキング、イベント別ランキングをひと目で。推しの配信も、イベントの行方も追えます。',
    links: [{ label: 'えるらんを開く', href: 'https://eruran.tagtech.jp/' }],
  },
  {
    name: '個別の数字',
    img: '/images/products/kobetsu-1.webp',
    imgFit: 'cover',
    imgAlt: '個別の数字の同業比較チャート画面',
    tagline: '決算XBRLの数字を並べる情報サイト',
    status: '公開中',
    desc: '決算発表と開示書類（EDINET・SEC EDGAR）のXBRL数字を、同業他社との並置とチャートで整理します。出典と算式を明記し、投資助言ではなく事実の提示に徹します。',
    links: [
      { label: 'サイトを見る', href: 'https://kobetsu.tagtech.jp/' },
      { label: 'YouTube', href: 'https://www.youtube.com/@kobetsu_no_suuji' },
      { label: 'note', href: 'https://note.com/hoshimiya_yui77' },
    ],
  },
  {
    name: 'TagDeck',
    img: '/images/products/tagdeck-1.webp',
    imgFit: 'cover',
    imgAlt: 'TagDeckの入口ページ画面',
    tagline: '配信で勝ちたい人のための戦略アプリ',
    status: 'オープンベータ・無料',
    desc: '無駄な配信時間を減らし、イベントの勝ち筋を把握し、リスナーとの関係を強め、配信の収益性を改善する。そのための数字を、配信中に一目で分かる形にします。',
    links: [
      { label: 'TagDeckを開く', href: 'https://tagdeck.jp/' },
      { label: '詳しく見る', href: '/tagdeck' },
    ],
  },
]

const kobetsuFeatures = [
  {
    title: '同業並置',
    desc: '営業利益率・ROE・自己資本比率など核指標9件を、同業の中央値・四分位レンジと並べて表示。数値の大小は優劣を示しません。',
  },
  {
    title: '5期推移チャート',
    desc: '売上・利益・キャッシュフローと各指標の通期推移をチャート化。セグメント別の売上・利益率の内訳も見られます。',
  },
  {
    title: '解説カード',
    desc: 'セグメント別利益率、営業CFと純利益の比率、運転資本の回転日数、総還元率を「事実→同業並置→読み方→出典」の形で整理します。',
  },
  {
    title: '出典と算式の明記',
    desc: 'すべての数値に取得元の書類名・提出日・算式を付けます。開示書類の一次情報だけを使い、株価は表示しません。',
  },
]

const yuiTopics = [
  {
    title: '金融・相場解説',
    desc: '決算や経済指標、金利や為替の動きを、出典と仕組みから関西弁で解説します。売買の判断はせず、事実と読み方を伝えます。',
  },
  {
    title: 'スイーツと邦楽ロック',
    desc: '推しスイーツ1位はモンブラン🌰。syrup16g、kurayamisaka、plentyなど邦楽ロックも大好きです。',
  },
  {
    title: '読書と勉強',
    desc: '本と調べものが好きで、気になったことは仕組みまで深掘りします。最新ニュースの解説も得意です。',
  },
]

const eruranTabs = [
  {
    title: '盛り上がり配信',
    desc: 'いま盛り上がっているふわっちの配信を、一覧で確認できます。',
  },
  {
    title: '全体ランキング',
    desc: 'ふわっち全体のランキングを追って、勢いのある配信者が分かります。',
  },
  {
    title: 'イベント別',
    desc: 'イベントごとのランキングで、順位の行方を見守れます。',
  },
]

/* プロダクト画像スライド（素材: public/images/products/*.webp）
 * 星宮ゆいは原画そのもの（fuwatch-thumbnail-original-1080、切り抜きなし）を
 * 特集内で正方形枠いっぱいに大きく表示（下の星宮ゆい特集セクション参照）、
 * 他は実画面スクリーンショット（2026-12-16撮影、各1280x720）のスライド */
const eruranSlides = [
  { src: '/images/products/eruran-1.webp', alt: 'えるらんの盛り上がり配信タブ。急上昇ワードと集計カード' },
  { src: '/images/products/eruran-2.webp', alt: 'えるらんの全体ランキングタブ。順位とポイントの一覧' },
  { src: '/images/products/eruran-3.webp', alt: 'えるらんのイベント別タブ。イベントごとのランキングカード' },
]
const kobetsuSlides = [
  { src: '/images/products/kobetsu-1.webp', alt: '個別の数字の銘柄ページ。同業比較の核指標と推移チャート' },
  { src: '/images/products/kobetsu-2.webp', alt: '個別の数字のトップページ。銘柄検索とサイトの説明' },
  { src: '/images/products/kobetsu-3.webp', alt: '個別の数字の業績推移チャート。純利益と営業キャッシュ・フローの推移' },
]
const tagdeckSlides = [
  { src: '/images/products/tagdeck-1.webp', alt: 'TagDeckの入口ページ。配信で勝ちたい人のための戦略アプリと30秒デモ' },
  { src: '/images/products/tagdeck-2.webp', alt: 'TagDeckで得られる4つの価値の説明カード' },
  { src: '/images/products/tagdeck-3.webp', alt: 'TagDeckの公開プレビュー。ふわっちIDを入れるだけでイベントの順位が見られる画面' },
]
const oborozukiSlides = [
  { src: '/images/products/oborozuki-1.webp', alt: '朧月のトップページ。12星座の今日の運勢ランキング' },
  { src: '/images/products/oborozuki-2.webp', alt: '朧月の今日のタロット（無料・1枚引き）ページ' },
  { src: '/images/products/oborozuki-3.webp', alt: '朧月の天秤座の今日の運勢ページ' },
]
const urakickSlides = [
  { src: '/images/products/urakick-1.webp', alt: '裏キック団公式サイトのトップページ。The Back Kick Gang' },
  { src: '/images/products/urakick-2.webp', alt: '裏キック団公式サイトのメンバーページ。全11名のカード' },
  { src: '/images/products/urakick-3.webp', alt: '裏キック団公式サイトの活動内容とライブステータス' },
]

const ticker = [
  '金融YouTuber 星宮ゆい🌰',
  'えるらん — 盛り上がり配信ランキング',
  '配信で勝ちたい人のための戦略アプリ',
  '無駄な配信時間を減らす',
  'イベントの勝ち筋を把握',
  'リスナーとの関係を強化',
  '配信の収益性を改善',
  '決算XBRLの同業並置',
  '5期推移チャート',
  '出典と算式の明記',
  '12星座の運勢ランキング',
  'タロット78枚の意味',
  '動画制作パイプライン',
]

const tagdeckValues = [
  {
    title: '無駄な配信時間を減らす',
    desc: '時間帯ごとの配信効率を集計し、伸びやすい時間に配信を絞れます。',
  },
  {
    title: 'イベントの勝ち筋を把握する',
    desc: '順位・ボーダーライン・残り時間と着地予測、ライバルとの差から、いま何をすべきかが分かります。',
  },
  {
    title: 'リスナーとの関係を強化する',
    desc: '応援してくれた人の貢献と、最近応援のない常連が見えて、声かけのきっかけになります。リスナー側にも応援の記録が残り、関係が積み重なります。',
  },
  {
    title: '配信活動の収益性を改善する',
    desc: 'ペースと応援者を動かすwhat-if試算で、着地と収益の見通しを立てられます。',
  },
]

const channels = [
  {
    name: 'AI試食会',
    handle: '@aishishokukai',
    href: 'https://www.youtube.com/@aishishokukai',
    desc: 'AIツールを実際に触って、料金・制限・使い勝手を辛口で検証する解説チャンネル。',
  },
  {
    name: 'AI副業ラボ',
    handle: '@aifukugyolab1022',
    href: 'https://www.youtube.com/@aifukugyolab1022',
    desc: '市況の事実報道と、個人事業主・副業向けAIツールの実践解説。売買判断はせず、数字と出典で伝えます。',
  },
  {
    name: '星宮ゆい',
    handle: '@hoshimiya_yui77',
    href: 'https://www.youtube.com/@hoshimiya_yui77',
    desc: '金融YouTuber・星宮ゆいの専用チャンネル。スイーツ深掘り、邦楽ロック解説、最新ニュース解説を制作中。',
  },
  {
    name: '個別の数字│決算XBRL',
    handle: '@kobetsu_no_suuji',
    href: 'https://www.youtube.com/@kobetsu_no_suuji',
    desc: '決算発表と開示書類の数字を、出典つきで並べるチャンネル。売買判断はせず、数字の提示と読み方の一般論のみを伝えます。',
  },
]

const pipeline = [
  { step: '台本', desc: '一次情報で裏取りし、検索型タイトルと冒頭フックを設計' },
  { step: '音声', desc: 'TTSでナレーション生成、モーラ単位で字幕と同期' },
  { step: '映像', desc: '数字を主役にしたデータビジュアルとBロールで構成' },
  { step: 'QAゲート', desc: '字幕の文節違反0・音声の二重化・無音区間を機械検査' },
  { step: '投稿', desc: 'PC完結でエンコードからアップロードまで自動化' },
]

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ---------- クラファン告知バナー（最上部） ----------
          CAMPFIRE「もうすぐ公開」、2026-12-24開始予定。
          開始前は支援受付中の表現にしない。詳細は下部#crowdfunding。 */}
      <section
        aria-label="クラウドファンディング開始予定のお知らせ"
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
                <Seg text="もうすぐ公開" />
              </span>
            </p>
            <p className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow mb-1">
              <span className="keep">星宮ゆい🌰</span><wbr/><span className="keep">クラウドファンディング</span><wbr/><span className="keep">12月24日</span><wbr/><span className="keep">開始予定</span>
            </p>
            <p className={`${body} text-ash`}>
              <Seg text="CAMPFIREでお気に入り登録すると、公開されたときに通知が届きます。支援の受付は12月24日の開始からです。" />
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 shrink-0">
            <a
              href="https://camp-fire.jp/projects/1004715/view"
              target="_blank"
              rel="noopener noreferrer"
              className={`${body} ${btnPrimary} inline-block w-full sm:w-auto text-center font-semibold`}
            >
              <Seg text="CAMPFIREでお気に入り登録 →" />
            </a>
            <a href="#crowdfunding" className={`${body} ${btnGhost} inline-block w-full sm:w-auto text-center`}>
              <Seg text="詳しく見る" />
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Hero ---------- */}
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
              <span className="keep">AIで</span><wbr/><span className="keep">楽しい</span><wbr/><span className="keep">暮らしを</span><wbr/><span className="keep">作る</span><wbr/><span className="keep">個人事業</span>
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="text-display-sm leading-[1.18] tracking-display-sm md:text-display md:leading-[1.08] md:tracking-display font-semibold text-snow mb-6 [text-wrap:balance]">
              <span className="keep">AIと</span><wbr/><span className="keep">一緒に、</span><wbr/><span className="keep grad-text"><span className="keep">楽しい</span><wbr/><span className="keep">毎日を。</span></span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-subheading leading-subheading tracking-subheading text-ash max-w-2xl mx-auto lg:mx-0 mb-10">
              <Seg text="配信も、占いも、数字の整理も。tagtechは、金融YouTuber「星宮ゆい」、ふわっちのランキングサイト「えるらん」、決算XBRLの情報サイト「個別の数字」、配信で勝ちたい人のための戦略アプリ「TagDeck」を柱に、AIで面倒を引き受けて、楽しい時間を取り戻すためのプロダクトを作っています。" />
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3 mb-12 lg:mb-0">
              <a
                href="https://yui.tagtech.jp/"
                className={`${body} btn-tap rounded-full px-7 py-3 font-semibold text-void transition hover:opacity-90 hover:-translate-y-0.5 w-full sm:w-auto`}
                style={{ background: 'linear-gradient(135deg, #ffffff 0%, #c9d8f5 100%)' }}
              >
                <Seg text="星宮ゆいを見る🌰 →" />
              </a>
              <a
                href="https://eruran.tagtech.jp/"
                className={`${body} btn-tap rounded-full px-7 py-3 font-semibold text-[#2a1503] transition hover:opacity-90 hover:-translate-y-0.5 w-full sm:w-auto`}
                style={{ background: 'linear-gradient(135deg, #ffb25e 0%, #ff8a1e 100%)' }}
              >
                <Seg text="えるらんを見る →" />
              </a>
              <a href="https://tagdeck.jp/" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                <span className="keep"><span className="keep">TagDeckを</span></span><wbr/><span className="keep">30秒で</span><wbr/><span className="keep">試す →</span>
              </a>
              <a href="#pillars" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                <Seg text="柱を見る" />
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
                    <Seg text={label} />
                  </dt>
                </div>
              ))}
            </dl></div>
          </Reveal></div>
          <div className="mt-12 lg:mt-16 text-center">
            <a href="#yui" className={`${body} text-smoke hover:text-snow transition-colors`}>
              <Seg text="まず、星宮ゆいから" /> <span className="cue-bounce inline-block">↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* ---------- 星宮ゆい特集 ---------- */}
      <section id="yui" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-caption leading-caption tracking-caption font-semibold text-electric-iris text-center lg:text-left mb-3 uppercase">
              Featured
            </p>
            <SectionTitle>
              <span className="keep">星宮ゆい🌰 —</span><wbr/><span className="keep">金融YouTuber</span>
            </SectionTitle>
            <SectionLead>
              <span className="keep">銀髪ツインテール、</span><wbr/><span className="keep">関西弁。</span><wbr/><span className="keep">相場の動きや</span><wbr/><span className="keep">決算、</span><wbr/><span className="keep">経済指標を、</span><wbr/><span className="keep">出典と仕組みから</span><wbr/><span className="keep">分かりやすく</span><wbr/><span className="keep">解説します。</span><wbr/><span className="keep">暮らしの</span><wbr/><span className="keep">数字や</span><wbr/><span className="keep">スイーツの</span><wbr/><span className="keep">価格にも、</span><wbr/><span className="keep">つなげて</span><wbr/><span className="keep">話します。</span>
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
                  <Seg text="星宮ゆい" />{' '}
                  <span className="text-ash font-medium">
                    <Seg text="— 金融YouTuber" />
                  </span>
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/25 font-semibold`}>
                  <Seg text="配信・動画公開中" />
                </span>
              </div>

              {/* 原画は正方形枠いっぱいに大きく（16:9枠だと左右に帯が残り小さく見えるため）。
                  PCは左に原画・右に紹介カード、スマホは原画を大きく上部に縦積み */}
              <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8 items-stretch">
                <figure
                  className="relative aspect-square w-full overflow-hidden rounded-xl border bg-[#0a1a38]"
                  style={{ borderColor: 'rgba(143,176,236,0.35)' }}
                >
                  {/* 静的書き出しのため next/image ではなく素の img（WebP最適化済み・原画無加工） */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/products/yui-original.webp"
                    alt="星宮ゆいの原画。銀髪ツインテールにヘッドセット、白いシャツ姿。星空と三日月、街の灯りの背景"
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
                        <Seg text={title} />
                      </h4>
                      <p className="text-caption leading-caption tracking-caption text-ash">
                        <Seg text={desc} />
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <LiteYouTube
                videoId="UKlD_p2_OdY"
                title="星宮ゆい デビュー動画"
                poster="/images/products/yui-original.webp"
                posterFit="contain"
                posterAlt="星宮ゆいの原画。デビュー動画のポスター"
                className="mb-6 lg:mb-8"
              />

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href="https://yui.tagtech.jp/"
                  className={`${bodyLg} btn-tap rounded-full px-9 py-4 font-semibold text-void text-center transition hover:opacity-90 hover:-translate-y-0.5 w-full sm:w-auto`}
                  style={{ background: 'linear-gradient(135deg, #ffffff 0%, #c9d8f5 100%)' }}
                >
                  <Seg text="星宮ゆいのページを開く →" />
                </a>
                <div className="flex flex-wrap justify-center sm:justify-start gap-x-5 gap-y-2">
                  <a href="https://x.com/hoshimiya_yui77" className={link}>
                    <Seg text="X →" />
                  </a>
                  <a href="https://www.youtube.com/@hoshimiya_yui77" className={link}>
                    <Seg text="YouTube →" />
                  </a>
                  <a href="https://whowatch.tv/profile/t:hoshimiya_yui77" className={link}>
                    <Seg text="ふわっち →" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>

          <NextCue href="#eruran" label="次は、えるらん" />
        </div>
      </section>

      {/* ---------- えるらん特集 ---------- */}
      <section id="eruran" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-caption leading-caption tracking-caption font-semibold text-[#ffb25e] text-center lg:text-left mb-3 uppercase">
              Featured
            </p>
            <SectionTitle>
              <span className="keep">えるらん —</span><wbr/><span className="keep">今、盛り上がってる</span><wbr/><span className="keep">配信が分かる</span>
            </SectionTitle>
            <SectionLead>
              <Seg text="ふわっちの盛り上がり配信、全体ランキング、イベント別ランキングをひと目で。推しの配信も、イベントの行方も、えるらんで追えます。" />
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
                  <Seg text="えるらん" />{' '}
                  <span className="text-ash font-medium">
                    <Seg text="— ふわっちランキングサイト" />
                  </span>
                </h3>
                <span className={`${chip} text-[#2a1503] font-semibold`} style={{ background: '#ff8a1e' }}>
                  <Seg text="公開中" />
                </span>
              </div>

              <Slideshow slides={eruranSlides} label="えるらんの画面" className="mb-6 lg:mb-8" />

              <div className="grid sm:grid-cols-3 gap-4 lg:gap-5 mb-6 lg:mb-8">
                {eruranTabs.map(({ title, desc }) => (
                  <div
                    key={title}
                    className="rounded-lg border bg-void/40 p-4 lg:p-5"
                    style={{ borderColor: 'rgba(255,138,30,0.35)' }}
                  >
                    <h4 className={`${body} font-semibold text-[#ffb25e] mb-1`}>
                      <Seg text={title} />
                    </h4>
                    <p className="text-caption leading-caption tracking-caption text-ash">
                      <Seg text={desc} />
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
                  <Seg text="えるらんを開く →" />
                </a>
                <p className="text-caption leading-caption tracking-caption text-smoke text-center sm:text-left">
                  <Seg text="データの出典を明記し、掲載に関する削除窓口を設けています。" />
                </p>
              </div>
              <div className="mt-6 pt-6 border-t" style={{ borderColor: 'rgba(255,138,30,0.35)' }}>
                <p className={`${body} text-ash mb-3`}>
                  <Seg text="ふわっちイベント1件・配信者1名分の順位推移などをまとめるレポートです。BOOTHで¥2,980、対象イベント終了後または中間時点から48時間以内に納品します。" />
                </p>
                <a
                  href="https://tagtech-digital.booth.pm/items/9428787"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${body} font-semibold text-[#ffb25e] underline underline-offset-4 hover:opacity-80`}
                >
                  <Seg text="BOOTHで商品ページを見る →" />
                </a>
              </div>
            </article>
          </Reveal>

          <NextCue href="#pillars" label="次は、tagtechの柱" />
        </div>
      </section>

      {/* ---------- Pillars ---------- */}
      <section id="pillars" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>Pillars</Eyebrow>
            <SectionTitle>
              <Seg text="tagtechの柱" />
            </SectionTitle>
            <SectionLead>
              <Seg text="金融YouTuber、ふわっちのランキング、決算の数字、配信の現場。tagtechはこれらを柱に、判断を数字で支えます。" />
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
                      <Seg text={name} />
                    </h3>
                    <span className={`${chip} text-snow bg-electric-iris/20 shrink-0`}>
                      <Seg text={status} />
                    </span>
                  </div>
                  <p className={`${body} font-medium text-electric-iris mb-3`}>
                    <Seg text={tagline} />
                  </p>
                  <p className={`${body} text-ash mb-5`}>
                    <Seg text={desc} />
                  </p>
                  <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2">
                    {links.map(({ label, href }) =>
                      href.startsWith('/') ? (
                        <Link key={href} href={href} className={link}>
                          <Seg text={`${label} →`} />
                        </Link>
                      ) : (
                        <a key={href} href={href} className={link}>
                          <Seg text={`${label} →`} />
                        </a>
                      ),
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <NextCue href="#products" label="次は、プロダクトの詳細" />
        </div>
      </section>

      {/* ---------- Ticker ---------- */}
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

      {/* ---------- Products ---------- */}
      <section id="products" className="py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>Products</Eyebrow>
            <SectionTitle>
              <span className="keep">プロダクト</span>
            </SectionTitle>
            <SectionLead>
              <Seg text="公開中の4つと、開発予定の1つ。どれも「判断を数字で支える」が軸です。" />
            </SectionLead>
          </Reveal>

          {/* TagDeck */}
          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 lg:p-10`}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow">
                  <span className="keep">TagDeck</span>{' '}
                  <span className="text-ash font-medium">
                    <Seg text="— 配信で勝ちたい人のための戦略アプリ" />
                  </span>
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/20`}><span className="keep"><span className="keep">オープンベータ・</span></span><wbr/><span className="keep">無料</span></span>
              </div>
              <p className={`${bodyLg} text-ash mb-6`}>
                <Seg text="TagDeckは、配信で勝ちたい人のための戦略アプリです。無駄な配信時間を減らし、イベントの勝ち筋を把握し、リスナーとの関係を強め、配信の収益性を改善する。そのための数字を、配信中に一目で分かる形にします。ログイン不要の30秒デモで、実際の画面の動きをそのまま試せます。PC・スマホ対応で、配信中はスマホから順位とボーダーを確認できます。" />
              </p>
              <Slideshow slides={tagdeckSlides} label="TagDeckの画面" className="mb-6 lg:mb-8" />
              <div className="grid sm:grid-cols-2 gap-4 lg:gap-5 mb-6 lg:mb-8">
                {tagdeckValues.map(({ title, desc }) => (
                  <div key={title} className="rounded-lg border border-slate-edge bg-void/40 p-4 lg:p-5">
                    <h4 className={`${body} font-semibold text-snow mb-1`}>
                      <Seg text={title} />
                    </h4>
                    <p className="text-caption leading-caption tracking-caption text-ash">
                      <Seg text={desc} />
                    </p>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-electric-iris/40 bg-electric-iris/10 p-4 lg:p-6 mb-6 lg:mb-8">
                <h4 className={`${body} font-semibold text-snow mb-1`}>
                  <span className="keep">配信者だけでなく、</span><wbr/><span className="keep">応援する</span><wbr/><span className="keep">リスナー向けの</span><wbr/><span className="keep">公開プレビューも</span><wbr/><span className="keep">ベータ提供中です</span>
                </h4>
                <p className={`${body} text-ash`}>
                  <Seg text="ログイン不要の公開プレビューをベータ提供中です。推し配信者のイベント順位・ボーダーライン・残り時間を一緒に追えます。目標までの進捗が分かるリスナー向け応援ページも提供中です。応援ページでは、自分の応援の記録（累計ポイント・参加イベント数・称号バッジ）を応援パスポートとして確認でき、イベント中は貢献ptランキング（上位5件と本人の順位、金額表示なし）も見られます。複数プラットフォームを横断するフォローと配信通知も提供中です。応援ページから登録不要でフォローでき、配信が始まるとブラウザの通知でお知らせします（通知にはブラウザの許可が必要です。同一配信者からの通知は3時間に最大1通、1日最大10通まで）。通知に対応していない環境では、フォロー一覧の『配信中』表示で確認できます。入賞難易度と過去ボーダー目安、えるらんからの連携導線、応援ページの表示名自動取得、ID設定の手順ガイドも追加しました。" />
                </p>
                <p className={`${body} mt-3`}>
                  <a href="https://tagdeck.jp/preview" className="text-electric-iris underline underline-offset-4 hover:opacity-80"><span className="keep">公開プレビューを</span><wbr/><span className="keep">開く</span><wbr/><span className="keep"> →</span></a>
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                  <span className="keep"><span className="keep">TagDeckを</span></span><wbr/><span className="keep">開く</span><wbr/><span className="keep"> →</span>
                </a>
                <Link href="/tagdeck" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                  詳しく見る
                </Link>
              </div>
            </article>
          </Reveal>

          {/* 個別の数字 */}
          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 lg:p-10`}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="text-subheading leading-subheading tracking-subheading md:text-heading-sm md:leading-heading-sm font-semibold text-snow">
                  <Seg text="個別の数字" />{' '}
                  <span className="text-ash font-medium">
                    <Seg text="— 決算XBRL情報サイト" />
                  </span>
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/20`}>
                  <Seg text="公開中・無料" />
                </span>
              </div>
              <p className={`${bodyLg} text-ash mb-6`}>
                <Seg text="決算発表と開示書類（EDINET・SEC EDGAR）のXBRL数字を、同業他社との並置とチャートで整理する情報サイトです。銘柄ごとに核指標・5期推移・解説カードを並べ、すべての数値に出典と算式を明記します。" />
              </p>
              <Slideshow slides={kobetsuSlides} label="個別の数字の画面" className="mb-6 lg:mb-8" />
              <div className="grid sm:grid-cols-2 gap-4 lg:gap-5 mb-6 lg:mb-8">
                {kobetsuFeatures.map(({ title, desc }) => (
                  <div key={title} className="rounded-lg border border-slate-edge bg-void/40 p-4 lg:p-5">
                    <h4 className={`${body} font-semibold text-snow mb-1`}>
                      <Seg text={title} />
                    </h4>
                    <p className="text-caption leading-caption tracking-caption text-ash">
                      <Seg text={desc} />
                    </p>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-slate-edge bg-void/40 p-4 lg:p-6 mb-6 lg:mb-8">
                <p className={`${body} text-ash`}>
                  <Seg text="本サイトは開示数値の整理であり、投資判断の推奨ではありません。売買の判断は扱わず、数字の提示と読み方の一般論のみをお伝えします。" />
                </p>
              </div>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a href="https://kobetsu.tagtech.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                  <Seg text="個別の数字を開く →" />
                </a>
                <a href="https://www.youtube.com/@kobetsu_no_suuji" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                  <Seg text="YouTubeで見る" />
                </a>
                <a href="https://note.com/hoshimiya_yui77" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                  <Seg text="noteを読む" />
                </a>
              </div>
            </article>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {/* 朧月 */}
            <Reveal delay={80}>
              <article className={`${card} h-full`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                    朧月 <span className="text-ash font-medium"><span className="keep">— 占い</span><wbr/><span className="keep">サイト</span></span>
                  </h3>
                  <span className={`${chip} text-snow bg-electric-iris/20`}>公開中</span>
                </div>
                <p className={`${body} text-ash mb-4`}>
                  <span className="keep">12星座×毎日の</span><wbr/><span className="keep">運勢と</span><wbr/><span className="keep"><span className="keep"><span className="keep">タロット占いの</span></span></span><wbr/><span className="keep">サイト。</span><wbr/><span className="keep">無料の</span><wbr/><span className="keep">星座運勢と</span><wbr/><span className="keep">タロットで</span><wbr/><span className="keep">集客し、</span><wbr/><span className="keep">有料鑑定</span><wbr/><span className="keep"><span className="keep"><span className="keep">（¥2,980）を</span></span></span><wbr/><span className="keep">販売中。</span><wbr/><Seg text="PC・スマホどちらでも読みやすい表示に対応しています。" />
                </p>
                <Slideshow slides={oborozukiSlides} label="朧月の画面" className="mb-4" />
                <a href="https://oborozuki.jp/" className={link}>
                  <span className="keep">朧月を</span><wbr/><span className="keep">開く</span><wbr/><span className="keep"> →</span>
                </a>
              </article>
            </Reveal>

            {/* 会計ツール */}
            <Reveal delay={160}>
              <article className={`${card} h-full`}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                    <span className="keep"><span className="keep">ふわっち会計ツール</span></span>
                  </h3>
                  <span className={`${chip} text-ash bg-ash/12`}>開発予定</span>
                </div>
                <p className={`${body} text-ash mb-4`}>
                  <span className="keep">配信収入の</span><wbr/><span className="keep"><span className="keep"><span className="keep">ポイント台帳、</span></span></span><wbr/><span className="keep">自動仕訳、</span><wbr/><span className="keep">青色申告に</span><wbr/><span className="keep">必要な</span><wbr/><span className="keep">数字出しを</span><wbr/><span className="keep">まとめる、</span><wbr/><span className="keep"><span className="keep"><span className="keep">ふわっち配信者専用の</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">会計ツール。</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">TagDeckの</span></span></span><wbr/><span className="keep">次に</span><wbr/><span className="keep">作ります。</span>
                </p>
                <Link href="/contact" className={link}>
                  <span className="keep">興味が</span><wbr/><span className="keep">ある方は</span><wbr/><span className="keep">こちら →</span>
                </Link>
              </article>
            </Reveal>
          </div>

          <NextCue href="#projects" label="次は、この土台で動くプロジェクト" />
        </div>
      </section>

      {/* ---------- Projects ---------- */}
      <section id="projects" className="bg-obsidian-canvas py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>Projects</Eyebrow>
            <SectionTitle><span className="keep"><span className="keep">プロジェクト</span></span></SectionTitle>
            <SectionLead>
              <span className="keep"><span className="keep"><span className="keep">プロダクトの</span></span></span><wbr/><span className="keep">技術を、</span><wbr/><span className="keep">実際に</span><wbr/><span className="keep">配信と</span><wbr/><span className="keep">動画で</span><wbr/><span className="keep">回して</span><wbr/><span className="keep">検証する</span><wbr/><span className="keep">場です。</span>
            </SectionLead>
          </Reveal>

          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 text-center lg:text-left lg:p-10`}><div className="lg:grid lg:grid-cols-[1fr_auto] lg:gap-12 lg:items-center"><div>
              <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-3">
                <span className="keep"><span className="keep">金融YouTuberプロジェクト</span></span><wbr/><span className="keep"><span className="keep">「星宮ゆい」</span></span>
              </h3>
              <p className={`${body} text-ash mb-3`}>
                <span className="keep"><span className="keep"><span className="keep">銀髪ツインテールの</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">AIキャラクターが</span></span><wbr/><span className="keep">、</span></span><wbr/><span className="keep">関西弁で</span><wbr/><span className="keep"><span className="keep"><span className="keep">コメント雑談を</span></span></span><wbr/><span className="keep">する</span><wbr/><span className="keep"><span className="keep"><span className="keep">配信プロジェクト。</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">推しスイーツ1位は</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">モンブラン🌰</span></span></span>
              </p>
              <p className={`${body} text-ash mb-6`}>
                <span className="keep"><span className="keep"><span className="keep">コメントへの</span></span></span><wbr/><span className="keep">即時反応と</span><wbr/><span className="keep"><span className="keep"><span className="keep">リアルライブ感を、</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">tagtechの</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">AIサポート技術で</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">支えています。</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">TagDeckの</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">SE連携も、</span></span></span><wbr/><span className="keep">この</span><wbr/><span className="keep">配信で</span><wbr/><span className="keep"><span className="keep"><span className="keep">実証中です。</span></span></span>
              </p>
              </div><div><a href="https://yui.tagtech.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                <span className="keep">星宮ゆいの</span><wbr/><span className="keep">ページを</span><wbr/><span className="keep">見る</span><wbr/><span className="keep"> →</span>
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
                    <Seg text={desc} />
                  </p>
                  <a href={href} className={`${link} card-link`}>
                    <span className="keep"><span className="keep">YouTubeで</span></span><wbr/><span className="keep">見る</span><wbr/><span className="keep"> →</span>
                  </a>
                </article>
              </Reveal>
            ))}
          </div>

          <NextCue href="#works" label="次は、制作の裏側（成果物）" />
        </div>
      </section>

      {/* ---------- Works ---------- */}
      <section id="works" className="bg-obsidian-canvas py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>Works</Eyebrow>
            <SectionTitle><span className="keep">成果物・</span><wbr/><span className="keep">制作基盤</span></SectionTitle>
            <SectionLead>
              <span className="keep">公開中の</span><wbr/><span className="keep"><span className="keep"><span className="keep">ものだけを、</span></span></span><wbr/><span className="keep">数字と</span><wbr/><span className="keep">仕組みで</span><wbr/><span className="keep"><span className="keep"><span className="keep">紹介します。</span></span></span>
            </SectionLead>
          </Reveal>

          <Reveal>
            <article className={`${card} mb-6 lg:mb-8 lg:p-10`}>
              <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-2">
                <span className="keep"><span className="keep">動画制作パイプライン</span></span>
              </h3>
              <p className={`${body} text-ash mb-6`}>
                <span className="keep">台本から</span><wbr/><span className="keep">投稿までを</span><wbr/><span className="keep">自動化し、</span><wbr/><span className="keep">4チャンネル分の</span><wbr/><span className="keep"><span className="keep">Shortsと</span></span><wbr/><span className="keep">長尺を</span><wbr/><span className="keep">毎日</span><wbr/><span className="keep"><span className="keep"><span className="keep">制作しています。</span></span></span><wbr/><span className="keep">品質は</span><wbr/><span className="keep"><span className="keep"><span className="keep">「安っぽくならない」を</span></span></span><wbr/><span className="keep">基準に、</span><wbr/><span className="keep">機械QAで</span><wbr/><span className="keep">守ります。</span>
              </p>
              <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
                {pipeline.map(({ step, desc }, i) => (
                  <li key={step} className="relative rounded-lg border border-slate-edge bg-void/40 p-4 lg:p-5">
                    <p className="text-caption leading-caption tracking-caption text-electric-iris font-semibold mb-1">
                      STEP {i + 1}
                    </p>
                    <h4 className={`${body} font-semibold text-snow mb-1`}>
                      <Seg text={step} />
                    </h4>
                    <p className="text-caption leading-caption tracking-caption text-ash">
                      <Seg text={desc} />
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
                  <span className="keep">配信・</span><wbr/><span className="keep"><span className="keep">YouTube分析基盤</span></span>
                </h3>
                <p className={`${body} text-ash`}>
                  <span className="keep"><span className="keep"><span className="keep">ふわっち配信の</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">順位・ボーダー・</span></span><wbr/><span className="keep"><span className="keep">バトル結果を</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">自動集計し、</span></span></span><wbr/><span className="keep">配信後に</span><wbr/><span className="keep"><span className="keep"><span className="keep">レポート化。</span></span></span><wbr/><span className="keep"><span className="keep">YouTubeは</span></span><wbr/><span className="keep"><span className="keep">自チャンネル4つと</span></span><wbr/><span className="keep"><span className="keep"><span className="keep">競合15チャンネルを</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">日次計測し、</span></span></span><wbr/><span className="keep">伸びた</span><wbr/><span className="keep">型を</span><wbr/><span className="keep">制作標準へ</span><wbr/><span className="keep"><span className="keep"><span className="keep">反映します。</span></span></span>
                </p>
              </article>
            </Reveal>
            <Reveal delay={160}>
              <article className={`${card} h-full`}>
                <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-2">
                  <span className="keep">配信支援の</span><wbr/><span className="keep">仕組み</span>
                </h3>
                <p className={`${body} text-ash`}>
                  <span className="keep">投げ銭で</span><wbr/><span className="keep"><span className="keep"><span className="keep">SE・映像が</span></span></span><wbr/><span className="keep">連動する</span><wbr/><span className="keep">仕組み、</span><wbr/><span className="keep"><span className="keep"><span className="keep">ニュース速報bot、</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">コメント連携までを</span></span></span><wbr/><span className="keep">自作し、</span><wbr/><span className="keep">実際の</span><wbr/><span className="keep">配信で</span><wbr/><span className="keep"><span className="keep"><span className="keep">運用しています。</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">TagDeckの</span></span></span><wbr/><span className="keep">機能は、</span><wbr/><span className="keep">この</span><wbr/><span className="keep">現場の</span><wbr/><span className="keep">課題から</span><wbr/><span className="keep"><span className="keep"><span className="keep">生まれています。</span></span></span>
                </p>
              </article>
            </Reveal>
          </div>

          <Reveal delay={80}>
            <article className={`${card} mt-6`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                  <span className="keep">裏キック団 </span><wbr/><span className="keep">公式サイト</span>
                </h3>
                <span className={`${chip} text-snow bg-electric-iris/20`}>公開中</span>
              </div>
              <p className={`${body} text-ash mb-4`}>
                <span className="keep">配信者集団</span><wbr/><span className="keep"><span className="keep"><span className="keep">「裏キック団」の</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">公式サイト。</span></span></span><wbr/><span className="keep">ふわっちを</span><wbr/><span className="keep">主活動と</span><wbr/><span className="keep">する</span><wbr/><span className="keep">11名の</span><wbr/><span className="keep"><span className="keep"><span className="keep">メンバーが、</span></span></span><wbr/><span className="keep">Kickを</span><wbr/><span className="keep">盛り上げる</span><wbr/><span className="keep">ために</span><wbr/><span className="keep">集まった</span><wbr/><span className="keep">集団で、</span><wbr/><span className="keep"><span className="keep">活動内容・</span><wbr/><span className="keep"><span className="keep">メンバー・ルールを</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">掲載しています。</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">各メンバーの</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">ライブステータスは</span></span></span><wbr/><span className="keep">1分ごとに</span><wbr/><span className="keep"><span className="keep"><span className="keep">自動更新され、</span></span></span><wbr/><span className="keep">今誰が</span><wbr/><span className="keep">配信中か</span><wbr/><span className="keep">一目で</span><wbr/><span className="keep"><span className="keep"><span className="keep">分かります。</span></span></span>
              </p>
              <Slideshow slides={urakickSlides} label="裏キック団公式サイトの画面" className="mb-4" />
              <a href="https://urakick.tagtech.jp/" className={link}>
                <span className="keep">裏キック団 </span><wbr/><span className="keep"><span className="keep">公式サイトを</span></span><wbr/><span className="keep">開く</span><wbr/><span className="keep"> →</span>
              </a>
            </article>
          </Reveal>

          <NextCue href="#commission" label="次は、請負制作のご相談" />
        </div>
      </section>


      {/* ---------- Commission ---------- */}
      <section id="commission" className="py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>Commission</Eyebrow>
            <SectionTitle><Seg text="請負制作のご相談" /></SectionTitle>
            <SectionLead>
              <Seg text="動画制作、業務自動化、調査レポートまで、自社プロダクトで使っている制作基盤で請け負います。AI制作体制であることを明記し、スポット契約のみで対応します。月額保守はありません。" />
            </SectionLead>
          </Reveal>

          <Reveal>
            <div className={`${card} mb-6 lg:mb-8`}>
              <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow mb-3">
                <Seg text="進め方" />
              </h3>
              <p className={`${body} text-ash`}>
                <Seg text="原則は非同期のテキスト連絡と文書の往復で進めます。要件確認は質問リスト形式、進捗は文書レポート、説明は画面録画と手順書でお渡しします。打ち合わせが必要な場合は、カメラ任意・1回30分まで・月2回まで・事前質問票ありで対応可能です（録画と議事録で内容を文書確定します。カメラON必須の形はお受けできません）。まずは各出品ページから、内容と価格をご確認ください。" />
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:gap-8">
            {commissionGroups.map(({ platform, note, items }) => (
              <Reveal key={platform}>
                <article className={card}>
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <h3 className="text-subheading leading-subheading tracking-subheading font-semibold text-snow">
                      <Seg text={platform} />
                    </h3>
                    <span className={`${chip} text-snow bg-electric-iris/20`}>
                      <Seg text={note} />
                    </span>
                  </div>
                  <ul className="grid sm:grid-cols-2 gap-4">
                    {items.map(({ name, price, href }) => (
                      <li key={name} className="rounded-lg border border-slate-edge bg-void/40 p-4">
                        <p className={`${body} font-semibold text-snow mb-1`}>
                          <Seg text={name} />
                        </p>
                        <p className="text-caption leading-caption tracking-caption text-ash mb-2">
                          <Seg text={price} />
                        </p>
                        {href ? (
                          <a href={href} target="_blank" rel="noopener noreferrer" className={link}>
                            <Seg text="出品ページを見る →" />
                          </a>
                        ) : (
                          <span className="text-caption leading-caption tracking-caption text-smoke">
                            <Seg text="出品準備中" />
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <NextCue href="#pricing" label="次は、料金の話" />
        </div>
      </section>

      {/* ---------- Pricing ---------- */}
      <section id="pricing" className="py-16 sm:py-20 lg:py-28 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>Pricing</Eyebrow>
            <SectionTitle>料金</SectionTitle>
          </Reveal>
          <Reveal delay={80}>
            <div className={`${card} max-w-2xl lg:max-w-3xl mx-auto text-center lg:p-12`}>
              <p className="text-heading leading-heading font-semibold text-snow mb-2">
                <span className="keep"><span className="keep"><span className="keep">オープンベータ期間中は</span></span></span><wbr/><span className="keep grad-text">全機能無料</span>
              </p>
              <p className={`${body} text-ash mb-6`}>
                <span className="keep"><span className="keep"><span className="keep">TagDeckは</span></span></span><wbr/><span className="keep"><span className="keep"><span className="keep">現在オープンベータで</span></span><wbr/><span className="keep">、</span></span><wbr/><span className="keep">すべての</span><wbr/><span className="keep">機能を</span><wbr/><span className="keep">無料で</span><wbr/><span className="keep"><span className="keep"><span className="keep">公開しています。</span></span></span><wbr/><span className="keep">朧月の</span><wbr/><span className="keep">星座運勢と</span><wbr/><span className="keep"><span className="keep"><span className="keep">基本タロットは</span></span></span><wbr/><span className="keep">無料です。</span><wbr/><Seg text="個別の数字の銘柄ページも無料で公開しています。" /><wbr/><span className="keep"><span className="keep"><span className="keep">有料プランは</span></span></span><wbr/><span className="keep">内容が</span><wbr/><span className="keep">固まり</span><wbr/><span className="keep">次第、</span><wbr/><span className="keep">この</span><wbr/><span className="keep">ページで</span><wbr/><span className="keep"><span className="keep"><span className="keep">案内します。</span></span></span>
              </p>
              <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                <span className="keep">無料で</span><wbr/><span className="keep"><span className="keep">TagDeckを</span></span><wbr/><span className="keep">試す →</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- クラウドファンディング開始予定 ----------
          CAMPFIRE「もうすぐ公開」（2026-12-17確認）、2026-12-24開始予定。
          主ボタンはCAMPFIREプロジェクトページ（お気に入り登録で公開通知）、
          支援意向アンケートは副ボタン。開始前は支援受付中の表現にしない。 */}
      <section id="crowdfunding" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10">
          <Reveal>
            <Eyebrow>Crowdfunding</Eyebrow>
            <SectionTitle>
              <Seg text="12月24日、クラウドファンディング開始予定" />
            </SectionTitle>
          </Reveal>
          <Reveal delay={80}>
            <div className={`${card} max-w-2xl lg:max-w-3xl mx-auto text-center lg:p-12`}>
              <span className={`${chip} text-snow bg-electric-iris/20 mb-4`}>
                <Seg text="もうすぐ公開" />
              </span>
              <p className={`${body} text-ash mb-6`}>
                <Seg text="「星宮ゆいの完成と安定配信」をテーマに、CAMPFIREで基本目標50万円（All-or-Nothing）、ストレッチ目標500万円のクラウドファンディングを12月24日クリスマスイブから始めます。プロジェクトページは「もうすぐ公開」で、500円の純応援コースもあります。お気に入り登録をすると、公開された際にメールで通知が届きます。" />
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
                <a
                  href="https://camp-fire.jp/projects/1004715/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${body} ${btnPrimary} inline-block w-full sm:w-auto`}
                >
                  <Seg text="CAMPFIREでお気に入り登録 →" />
                </a>
                <a
                  href="https://forms.gle/dsPubLNbQHk6y3WH8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${body} ${btnGhost} inline-block w-full sm:w-auto`}
                >
                  <Seg text="支援意向アンケートに答える（1分）" />
                </a>
              </div>
              <p className="text-caption leading-caption tracking-caption text-smoke">
                <Seg text="支援の受付は12月24日の開始からです。準備状況により、開始日が変わる場合があります。" />
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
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
              <Seg text="まずは30秒、TagDeckを触ってみてください。" />
            </h2>
            <p className={`${bodyLg} text-ash max-w-xl mx-auto mb-8`}>
              <span className="keep">登録なしで</span><wbr/><span className="keep">デモが</span><wbr/><span className="keep">動きます。</span><wbr/><span className="keep">配信の</span><wbr/><span className="keep">判断が</span><wbr/><span className="keep">数字で</span><wbr/><span className="keep">見える</span><wbr/><span className="keep">感覚を、</span><wbr/><span className="keep">そのまま</span><wbr/><span className="keep"><span className="keep"><span className="keep">体験できます。</span></span></span>
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 max-w-md sm:max-w-none mx-auto">
              <a href="https://tagdeck.jp/" className={`${body} ${btnPrimary} w-full sm:w-auto`}>
                <span className="keep"><span className="keep">TagDeckの</span></span><wbr/><span className="keep">デモを</span><wbr/><span className="keep">開く</span><wbr/><span className="keep"> →</span>
              </a>
              <Link href="/contact" className={`${body} ${btnGhost} w-full sm:w-auto`}>
                <span className="keep"><span className="keep">お問い合わせ</span></span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
