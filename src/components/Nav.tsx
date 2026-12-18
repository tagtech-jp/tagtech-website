'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

/* 多言語対応（2026-12-18）: 日本語は既定パス、英語 /en/・簡体字 /zh/・
   繁体字 /zh-tw/・韓国語 /ko/ 配下。言語ボタンはヘッダー上部に常時表示する
   ドロップダウンで、対応する言語版ページへ切り替える。選択は localStorage に
   保持し、各言語版では内部リンクもその言語配下に留まる。 */
export type Lang = 'ja' | 'en' | 'zh' | 'zh-tw' | 'ko'

export const LANGS: { code: Lang; prefix: string; label: string; short: string }[] = [
  { code: 'ja', prefix: '', label: '日本語', short: 'JA' },
  { code: 'en', prefix: '/en', label: 'English', short: 'EN' },
  { code: 'zh', prefix: '/zh', label: '简体中文', short: '简' },
  { code: 'zh-tw', prefix: '/zh-tw', label: '繁體中文', short: '繁' },
  { code: 'ko', prefix: '/ko', label: '한국어', short: 'KO' },
]

export function langOfPath(pathname: string): Lang {
  for (const { code, prefix } of LANGS) {
    if (prefix && (pathname === prefix || pathname.startsWith(`${prefix}/`))) {
      return code
    }
  }
  return 'ja'
}

/** 現在のパスから言語プレフィックスを除いた共通パス（トップは ''） */
function basePath(pathname: string) {
  const lang = langOfPath(pathname)
  const prefix = LANGS.find((l) => l.code === lang)?.prefix ?? ''
  return pathname.slice(prefix.length)
}

/** 指定言語版の対応ページへのパス */
function pathInLang(pathname: string, lang: Lang) {
  const prefix = LANGS.find((l) => l.code === lang)?.prefix ?? ''
  const rest = basePath(pathname)
  if (rest === '' || rest === '/') return prefix === '' ? '/' : prefix
  return `${prefix}${rest}`
}

const NAV_LABELS: Record<
  Lang,
  { home: string; kobetsu: string; yui: string; oborozuki: string; business: string; org: string; about: string; contact: string; menu: string; language: string }
> = {
  ja: {
    home: 'ホーム',
    kobetsu: '個別の数字',
    yui: '星宮ゆい',
    oborozuki: '朧月',
    business: '事業構造',
    org: '組織体制',
    about: 'About',
    contact: 'お問い合わせ',
    menu: 'メニュー',
    language: '言語',
  },
  en: {
    home: 'Home',
    kobetsu: 'Kobetsu no Suuji',
    yui: 'Hoshimiya Yui',
    oborozuki: 'Oborozuki',
    business: 'Business',
    org: 'Organization',
    about: 'About',
    contact: 'Contact',
    menu: 'Menu',
    language: 'Language',
  },
  zh: {
    home: '首页',
    kobetsu: '个别数字',
    yui: '星宫结衣',
    oborozuki: '朦胧月',
    business: '业务结构',
    org: '组织体制',
    about: '关于',
    contact: '联系我们',
    menu: '菜单',
    language: '语言',
  },
  'zh-tw': {
    home: '首頁',
    kobetsu: '個別數字',
    yui: '星宮結衣',
    oborozuki: '朧月',
    business: '業務結構',
    org: '組織體制',
    about: '關於',
    contact: '聯絡我們',
    menu: '選單',
    language: '語言',
  },
  ko: {
    home: '홈',
    kobetsu: '개별의 숫자',
    yui: '호시미야 유이',
    oborozuki: '오보로즈키',
    business: '사업 구조',
    org: '조직 체제',
    about: '소개',
    contact: '문의하기',
    menu: '메뉴',
    language: '언어',
  },
}

function linksFor(lang: Lang) {
  const t = NAV_LABELS[lang]
  const prefix = LANGS.find((l) => l.code === lang)?.prefix ?? ''
  const p = (rest: string) => (rest === '' ? (prefix === '' ? '/' : prefix) : `${prefix}${rest}`)
  return [
    { href: p(''), label: t.home },
    { href: p('/tagdeck'), label: 'TagDeck' },
    { href: 'https://kobetsu.tagtech.jp/', label: t.kobetsu },
    { href: 'https://yui.tagtech.jp/', label: t.yui },
    { href: 'https://oborozuki.jp/', label: t.oborozuki },
    { href: p('/business'), label: t.business },
    { href: p('/org'), label: t.org },
    { href: p('/about'), label: t.about },
    { href: p('/contact'), label: t.contact },
  ]
}

function LangDropdown({ pathname, lang }: { pathname: string; lang: Lang }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const current = LANGS.find((l) => l.code === lang) ?? LANGS[0]

  useEffect(() => {
    if (!open) return
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const remember = (code: Lang) => {
    try {
      localStorage.setItem('tagtech-lang', code)
    } catch {
      // localStorage が使えない環境では保持を諦める
    }
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={NAV_LABELS[lang].language}
        className="flex min-h-[44px] items-center gap-1.5 rounded-full border border-slate-edge px-3 text-body leading-body tracking-body text-ash transition-colors hover:text-snow"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="size-4 shrink-0"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.9 5.7 3.9 9S14.5 18.4 12 21c-2.5-2.6-3.9-5.7-3.9-9S9.5 5.6 12 3Z" />
        </svg>
        <span className="font-semibold text-snow">{current.short}</span>
        <span aria-hidden="true" className="text-caption">
          ▾
        </span>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={NAV_LABELS[lang].language}
          className="absolute right-0 top-full z-50 mt-2 min-w-[168px] overflow-hidden rounded-lg border border-slate-edge bg-void shadow-lg"
        >
          {LANGS.map(({ code, label }) => (
            <li key={code} role="option" aria-selected={code === lang}>
              <Link
                href={pathInLang(pathname, code)}
                hrefLang={code}
                aria-current={code === lang ? 'true' : undefined}
                onClick={() => {
                  remember(code)
                  setOpen(false)
                }}
                className={`flex min-h-[44px] items-center justify-between px-4 text-body leading-body tracking-body transition-colors ${
                  code === lang
                    ? 'bg-electric-iris/25 font-semibold text-snow'
                    : 'text-ash hover:bg-electric-iris/12 hover:text-snow'
                }`}
              >
                {label}
                {code === lang && <span aria-hidden="true">✓</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function Nav() {
  const pathname = usePathname() ?? '/'
  const lang = langOfPath(pathname)
  const links = linksFor(lang)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <header className="border-b border-slate-edge bg-void">
      <nav className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10 h-16 lg:h-[72px] flex items-center justify-between gap-3">
        <Link
          href={lang === 'ja' ? '/' : `/${lang}`}
          className="font-semibold text-subheading leading-subheading tracking-subheading text-snow shrink-0"
        >
          tagtech
        </Link>

        {/* Desktop */}
        <ul className="hidden lg:flex items-center gap-6 xl:gap-8 text-body leading-body tracking-body">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`transition-colors ${
                  pathname === href
                    ? 'text-snow font-medium'
                    : 'text-ash hover:text-snow'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1 shrink-0">
          <LangDropdown pathname={pathname} lang={lang} />

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-3 -mr-3 text-ash min-h-[48px] min-w-[48px] flex flex-col items-center justify-center"
            onClick={() => setOpen(!open)}
            aria-label={NAV_LABELS[lang].menu}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            <span className="block w-5 h-0.5 bg-current mb-1" />
            <span className="block w-5 h-0.5 bg-current mb-1" />
            <span className="block w-5 h-0.5 bg-current" />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul id="mobile-navigation" className="lg:hidden border-t border-slate-edge bg-void">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                className={`block px-5 py-4 min-h-[52px] text-body leading-body tracking-body border-b border-slate-edge ${
                  pathname === href
                    ? 'text-snow font-medium bg-electric-iris/12'
                    : 'text-ash'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
