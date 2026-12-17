'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

/* 多言語対応（2026-12-18）: /en/ 配下では英語ラベル＋英語版内部リンクに切り替える */
const colsJa = [
  {
    title: 'プロダクト',
    items: [
      { href: 'https://tagdeck.jp/', label: 'TagDeck' },
      { href: 'https://oborozuki.jp/', label: '朧月' },
      { href: '/tagdeck', label: 'TagDeckの詳細' },
    ],
  },
  {
    title: 'プロジェクト',
    items: [
      { href: 'https://yui.tagtech.jp/', label: '星宮ゆい' },
      { href: 'https://www.youtube.com/@aishishokukai', label: 'AI試食会' },
      { href: 'https://www.youtube.com/@aifukugyolab1022', label: 'AI副業ラボ' },
      { href: 'https://urakick.vercel.app/', label: '裏キック団 公式サイト' },
    ],
  },
  {
    title: 'tagtech',
    items: [
      { href: '/business', label: '事業構造' },
      { href: '/about', label: 'About' },
      { href: 'https://x.com/tagtech_jp', label: 'X @tagtech_jp' },
      { href: '/contact', label: 'お問い合わせ' },
      { href: '/privacy', label: 'プライバシーポリシー' },
    ],
  },
]

const colsEn = [
  {
    title: 'Products',
    items: [
      { href: 'https://tagdeck.jp/', label: 'TagDeck' },
      { href: 'https://oborozuki.jp/', label: 'Oborozuki' },
      { href: '/en/tagdeck', label: 'About TagDeck' },
    ],
  },
  {
    title: 'Projects',
    items: [
      { href: 'https://yui.tagtech.jp/', label: 'Hoshimiya Yui' },
      { href: 'https://www.youtube.com/@aishishokukai', label: 'AI Shishokukai' },
      { href: 'https://www.youtube.com/@aifukugyolab1022', label: 'AI Fukugyo Lab' },
      { href: 'https://urakick.vercel.app/', label: 'Urakick-dan official site' },
    ],
  },
  {
    title: 'tagtech',
    items: [
      { href: '/en/business', label: 'Business structure' },
      { href: '/en/about', label: 'About' },
      { href: 'https://x.com/tagtech_jp', label: 'X @tagtech_jp' },
      { href: '/en/contact', label: 'Contact' },
      { href: '/en/privacy', label: 'Privacy policy' },
    ],
  },
]

export default function Footer() {
  const pathname = usePathname() ?? '/'
  const en = pathname === '/en' || pathname.startsWith('/en/')
  const cols = en ? colsEn : colsJa

  return (
    <footer className="border-t border-slate-edge bg-void mt-auto">
      <div className="max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10 py-12 lg:py-16">
        <div className="grid gap-10 md:grid-cols-[1fr_auto_auto_auto] lg:gap-16 mb-10">
          <div>
            <p className="font-semibold text-subheading leading-subheading tracking-subheading text-snow mb-2">
              tagtech
            </p>
            {en ? (
              <p className="text-body leading-body tracking-body text-smoke max-w-xs">
                A happier everyday, together with AI. We build products that take the
                tedious work off your hands, so you can take your time back.
              </p>
            ) : (
              <p className="text-body leading-body tracking-body text-smoke max-w-xs">
                <span className="keep">AIと</span><wbr/><span className="keep">一緒に、</span><wbr/><span className="keep">楽しい</span><wbr/><span className="keep">毎日を。</span><wbr/><span className="keep">AIで</span><wbr/><span className="keep">面倒を</span><wbr/><span className="keep">引き受けて、</span><wbr/><span className="keep">楽しい</span><wbr/><span className="keep">時間を</span><wbr/><span className="keep">取り戻す</span><wbr/><span className="keep">プロダクトを</span><wbr/><span className="keep">作っています。</span>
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
