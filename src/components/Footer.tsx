'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { langOfPath, type Lang } from './Nav'

/* 多言語対応（2026-12-18）: 各言語版ではその言語のラベル＋内部リンクに切り替える */
type Col = { title: string; items: { href: string; label: string }[] }

function colsFor(lang: Lang): Col[] {
  const prefix = lang === 'ja' ? '' : `/${lang}`
  const p = (rest: string) => `${prefix}${rest}`
  const t = {
    ja: {
      products: 'プロダクト',
      oborozuki: '朧月',
      tagdeckDetail: 'TagDeckの詳細',
      projects: 'プロジェクト',
      yui: '星宮ゆい',
      shishokukai: 'AI試食会',
      fukugyo: 'AI副業ラボ',
      urakick: '裏キック団 公式サイト',
      business: '事業構造',
      about: 'About',
      contact: 'お問い合わせ',
      privacy: 'プライバシーポリシー',
    },
    en: {
      products: 'Products',
      oborozuki: 'Oborozuki',
      tagdeckDetail: 'About TagDeck',
      projects: 'Projects',
      yui: 'Hoshimiya Yui',
      shishokukai: 'AI Shishokukai',
      fukugyo: 'AI Fukugyo Lab',
      urakick: 'Urakick-dan official site',
      business: 'Business structure',
      about: 'About',
      contact: 'Contact',
      privacy: 'Privacy policy',
    },
    zh: {
      products: '产品',
      oborozuki: '朦胧月',
      tagdeckDetail: 'TagDeck 详情',
      projects: '项目',
      yui: '星宫由依',
      shishokukai: 'AI试食会',
      fukugyo: 'AI副业实验室',
      urakick: 'Urakick-dan 官方网站',
      business: '业务结构',
      about: '关于',
      contact: '联系我们',
      privacy: '隐私政策',
    },
    'zh-tw': {
      products: '產品',
      oborozuki: '朧月',
      tagdeckDetail: 'TagDeck 詳情',
      projects: '專案',
      yui: '星宮由依',
      shishokukai: 'AI試食會',
      fukugyo: 'AI副業實驗室',
      urakick: 'Urakick-dan 官方網站',
      business: '業務結構',
      about: '關於',
      contact: '聯絡我們',
      privacy: '隱私權政策',
    },
    ko: {
      products: '제품',
      oborozuki: '오보로즈키',
      tagdeckDetail: 'TagDeck 상세',
      projects: '프로젝트',
      yui: '호시미야 유이',
      shishokukai: 'AI 시식회',
      fukugyo: 'AI 부업 연구소',
      urakick: 'Urakick-dan 공식 사이트',
      business: '사업 구조',
      about: '소개',
      contact: '문의하기',
      privacy: '개인정보 처리방침',
    },
  }[lang]
  return [
    {
      title: t.products,
      items: [
        { href: 'https://tagdeck.jp/', label: 'TagDeck' },
        { href: 'https://oborozuki.jp/', label: t.oborozuki },
        { href: p('/tagdeck'), label: t.tagdeckDetail },
      ],
    },
    {
      title: t.projects,
      items: [
        { href: 'https://yui.tagtech.jp/', label: t.yui },
        { href: 'https://www.youtube.com/@aishishokukai', label: t.shishokukai },
        { href: 'https://www.youtube.com/@aifukugyolab1022', label: t.fukugyo },
        { href: 'https://urakick.vercel.app/', label: t.urakick },
      ],
    },
    {
      title: 'tagtech',
      items: [
        { href: p('/#commission'), label: lang === 'ja' ? '請負制作のご相談' : 'Commission' },
        { href: p('/business'), label: t.business },
        { href: p('/about'), label: t.about },
        { href: 'https://x.com/tagtech_jp', label: 'X @tagtech_jp' },
        { href: p('/contact'), label: t.contact },
        { href: p('/privacy'), label: t.privacy },
      ],
    },
  ]
}

const TAGLINE: Record<Lang, string> = {
  ja: '',
  en: 'A happier everyday, together with AI. We build products that take the tedious work off your hands, so you can take your time back.',
  zh: '与AI一起，享受更快乐的每一天。我们打造让AI承担繁琐工作、帮您夺回宝贵时间的产品。',
  'zh-tw': '與AI一起，享受更快樂的每一天。我們打造讓AI承擔繁瑣工作、幫您奪回寶貴時間的產品。',
  ko: 'AI와 함께, 더 즐거운 매일을. 번거로운 일은 AI가 맡아, 소중한 시간을 되찾을 수 있는 제품을 만듭니다.',
}

export default function Footer() {
  const pathname = usePathname() ?? '/'
  const lang = langOfPath(pathname)
  const cols = colsFor(lang)

  return (
    <footer className="border-t border-slate-edge bg-void mt-auto">
      <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10 py-12 lg:py-16">
        <div className="grid gap-10 md:grid-cols-[1fr_auto_auto_auto] lg:gap-16 mb-10">
          <div>
            <p className="font-semibold text-subheading leading-subheading tracking-subheading text-snow mb-2">
              tagtech
            </p>
            {lang === 'ja' ? (
              <p className="text-body leading-body tracking-body text-smoke max-w-xs">
                <span className="keep">AIと</span><wbr/><span className="keep">一緒に、</span><wbr/><span className="keep">楽しい</span><wbr/><span className="keep">毎日を。</span><wbr/><span className="keep">AIで</span><wbr/><span className="keep">面倒を</span><wbr/><span className="keep">引き受けて、</span><wbr/><span className="keep">楽しい</span><wbr/><span className="keep">時間を</span><wbr/><span className="keep">取り戻す</span><wbr/><span className="keep">プロダクトを</span><wbr/><span className="keep">作っています。</span>
              </p>
            ) : (
              <p className="text-body leading-body tracking-body text-smoke max-w-xs">
                {TAGLINE[lang]}
              </p>
            )}
          </div>
          {cols.map(({ title, items }) => (
            <nav key={title} aria-label={title}>
              <p className="text-caption leading-caption tracking-caption font-semibold text-snow mb-3">
                {title}
              </p>
              <ul className="space-y-2">
                {items.map(({ href, label }) => (
                  <li key={href}>
                    {href.startsWith('/') ? (
                      <Link
                        href={href}
                        className="text-body leading-body tracking-body text-ash hover:text-snow transition-colors"
                      >
                        {label}
                      </Link>
                    ) : (
                      <a
                        href={href}
                        className="text-body leading-body tracking-body text-ash hover:text-snow transition-colors"
                      >
                        {label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-t border-slate-edge pt-6 text-body leading-body tracking-body text-smoke">
          <p>© 2026 tagtech</p>
          <a href="mailto:info@tagtech.jp" className="hover:text-snow transition-colors">
            info@tagtech.jp
          </a>
        </div>
      </div>
    </footer>
  )
}
