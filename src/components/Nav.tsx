'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

/* 多言語対応（2026-12-18）: 日本語は既定パス、英語は /en/ 配下。
   言語ボタンはヘッダー上部に常時表示し、対応する言語版ページへ切り替える。
   選択は localStorage に保持し、英語版では内部リンクも /en/ 配下に留まる。 */
const linksJa = [
  { href: '/', label: 'ホーム' },
  { href: '/tagdeck', label: 'TagDeck' },
  { href: 'https://kobetsu.tagtech.jp/', label: '個別の数字' },
  { href: 'https://yui.tagtech.jp/', label: '星宮ゆい' },
  { href: 'https://oborozuki.jp/', label: '朧月' },
  { href: '/business', label: '事業構造' },
  { href: '/org', label: '組織体制' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'お問い合わせ' },
]

const linksEn = [
  { href: '/en', label: 'Home' },
  { href: '/en/tagdeck', label: 'TagDeck' },
  { href: 'https://kobetsu.tagtech.jp/', label: 'Kobetsu no Suuji' },
  { href: 'https://yui.tagtech.jp/', label: 'Hoshimiya Yui' },
  { href: 'https://oborozuki.jp/', label: 'Oborozuki' },
  { href: '/en/business', label: 'Business' },
  { href: '/en/org', label: 'Organization' },
  { href: '/en/about', label: 'About' },
  { href: '/en/contact', label: 'Contact' },
]

function isEnPath(pathname: string) {
  return pathname === '/en' || pathname.startsWith('/en/')
}

/** 現在のパスに対応するもう一方の言語版パス */
function counterpartPath(pathname: string) {
  if (isEnPath(pathname)) {
    const rest = pathname.slice('/en'.length)
    return rest === '' ? '/' : rest
  }
  return pathname === '/' ? '/en' : `/en${pathname}`
}

function LangToggle({ pathname }: { pathname: string }) {
  const en = isEnPath(pathname)
  const jaHref = en ? counterpartPath(pathname) : pathname
  const enHref = en ? pathname : counterpartPath(pathname)
  const remember = (lang: 'ja' | 'en') => {
    try {
      localStorage.setItem('tagtech-lang', lang)
    } catch {
      // localStorage が使えない環境では保持を諦める
    }
  }
  const base =
    'flex min-h-[44px] min-w-[44px] items-center justify-center px-2 text-body leading-body tracking-body transition-colors'
  return (
    <div
      className="flex items-center rounded-full border border-slate-edge"
      role="group"
      aria-label={en ? 'Language' : '言語'}
    >
      <Link
        href={jaHref}
        hrefLang="ja"
        aria-current={!en ? 'true' : undefined}
        onClick={() => remember('ja')}
        className={`${base} rounded-l-full ${!en ? 'bg-electric-iris/25 font-semibold text-snow' : 'text-ash hover:text-snow'}`}
      >
        JA
      </Link>
      <span aria-hidden="true" className="text-slate-edge">
        |
      </span>
      <Link
        href={enHref}
        hrefLang="en"
        aria-current={en ? 'true' : undefined}
        onClick={() => remember('en')}
        className={`${base} rounded-r-full ${en ? 'bg-electric-iris/25 font-semibold text-snow' : 'text-ash hover:text-snow'}`}
      >
        EN
      </Link>
    </div>
  )
}

export default function Nav() {
  const pathname = usePathname() ?? '/'
  const en = isEnPath(pathname)
  const links = en ? linksEn : linksJa
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.documentElement.lang = en ? 'en' : 'ja'
  }, [en])

  return (
    <header className="border-b border-slate-edge bg-void">
      <nav className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10 h-16 lg:h-[72px] flex items-center justify-between gap-3">
        <Link
          href={en ? '/en' : '/'}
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
          <LangToggle pathname={pathname} />

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-3 -mr-3 text-ash min-h-[48px] min-w-[48px] flex flex-col items-center justify-center"
            onClick={() => setOpen(!open)}
            aria-label={en ? 'Menu' : 'メニュー'}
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
