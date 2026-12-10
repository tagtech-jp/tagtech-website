import Link from 'next/link'

const cols = [
  {
    title: 'プロダクト',
    items: [
      { href: 'https://tagdeck.jp/', label: 'TagDeck' },
      { href: 'https://oborozuki.jp/', label: '朧月' },
      { href: '/tagdeck', label: 'TagDeckの機能詳細' },
    ],
  },
  {
    title: 'プロジェクト',
    items: [
      { href: 'https://yui.tagtech.jp/', label: '星宮ゆい' },
      { href: 'https://www.youtube.com/@aishishokukai', label: 'AI試食会' },
      { href: 'https://www.youtube.com/@aifukugyolab1022', label: 'AI副業ラボ' },
    ],
  },
  {
    title: 'tagtech',
    items: [
      { href: '/business', label: '事業構造' },
      { href: '/about', label: 'About' },
      { href: 'https://note.com/erupi1022/n/n0aaf590f2d2d', label: 'AI相談の募集' },
      { href: 'https://x.com/tagtech_jp', label: 'X @tagtech_jp' },
      { href: '/contact', label: 'お問い合わせ' },
      { href: '/privacy', label: 'プライバシーポリシー' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-slate-edge bg-void mt-auto">
      <div className="max-w-[var(--page-max-width)] mx-auto px-4 py-12">
        <div className="grid gap-10 md:grid-cols-[1fr_auto_auto_auto] mb-10">
          <div>
            <p className="font-semibold text-subheading leading-subheading tracking-subheading text-snow mb-2">
              tagtech
            </p>
            <p className="text-body leading-body tracking-body text-smoke max-w-xs">
              配信者・個人事業主のためのAI事業。配信の判断を、数字で支えます。
            </p>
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
