'use client'

import { useEffect, useState } from 'react'

/**
 * クラウドファンディング公開中パネル（2026-12-25 GO「両LPとも公開中表示に直して実測までやって」）
 * - CAMPFIREは2026-12-24公開済み・支援受付中。募集終了2027-02-06 23:59 JSTまでの
 *   残り時間を表示する（旧: 開始までのカウントダウン）。
 * - CTAは言語で分離する: 日本語版はCAMPFIRE支援ボタンのみ、他言語版は
 *   Kickstarter（海外向け）のみ。同一画面に両リンクを置かない。
 * - デザイン: 深紺×クリーム×金、ダークガラスパネル、金の細線（豪華仕様の恒久基準）。
 */

export type CountdownLang = 'ja' | 'en' | 'zh' | 'zh-tw' | 'ko'

const END = new Date('2027-02-06T23:59:00+09:00').getTime()
const CAMPFIRE_URL = 'https://camp-fire.jp/projects/1004715/view'
const KICKSTARTER_URL =
  'https://www.kickstarter.com/projects/tagtech/hoshimiya-yuis-first-global-live'

type Copy = {
  aria: string
  chip: string
  chipEnded: string
  title: string[]
  sub: string[]
  label: string[]
  units: [string, string, string, string]
  note: string[]
  endedTitle: string[]
  cta: string
  more: string
}

const COPY: Record<CountdownLang, Copy> = {
  ja: {
    aria: 'クラウドファンディング募集終了までの残り時間',
    chip: '支援受付中',
    chipEnded: '募集終了',
    title: ['星宮ゆい🌰', 'クラウドファンディング', 'CAMPFIREで', '公開中'],
    sub: ['基本目標50万円、', '500円の', '純応援コースから', '支援できます。', '募集は', '2027年2月6日', '23:59までです。'],
    label: ['募集終了まで'],
    units: ['日', '時間', '分', '秒'],
    note: ['基本目標50万円', '（All-or-Nothing）・', 'ストレッチ目標500万円・', '2027年2月6日23:59まで'],
    endedTitle: ['ご支援', 'ありがとうございました🌰'],
    cta: 'CAMPFIREで支援する →',
    more: '詳しく見る',
  },
  en: {
    aria: 'Time left in the crowdfunding campaign in Japan',
    chip: 'Now live in Japan',
    chipEnded: 'Campaign ended',
    title: ['Hoshimiya Yui 🌰', 'crowdfunding', 'now live', 'in Japan'],
    sub: ['The CAMPFIRE campaign in Japan', 'is open until', 'February 6, 2027.', 'Outside Japan,', 'follow us on Kickstarter', 'to be notified at launch.'],
    label: ['Japan campaign', 'ends in'],
    units: ['Days', 'Hours', 'Min', 'Sec'],
    note: ['¥500,000 base goal', '(All-or-Nothing)', '¥5,000,000 stretch goal', 'until Feb 6, 2027'],
    endedTitle: ['Thank you', 'for your support 🌰'],
    cta: 'Follow on Kickstarter →',
    more: 'Learn more',
  },
  zh: {
    aria: '日本国内众筹募集结束倒计时',
    chip: '日本国内已上线',
    chipEnded: '募集已结束',
    title: ['星宫结衣 🌰', '众筹已在日本', '上线'],
    sub: ['CAMPFIRE众筹', '面向日本国内支持者，', '募集至2027年2月6日。', '日本以外的支持者', '请在Kickstarter关注，', '上线时即可收到通知。'],
    label: ['距离日本国内', '募集结束还有'],
    units: ['天', '小时', '分', '秒'],
    note: ['基本目标50万日元', '（All-or-Nothing）・', '延伸目标500万日元・', '募集至2027年2月6日'],
    endedTitle: ['感谢', '您的支持 🌰'],
    cta: '在Kickstarter关注 →',
    more: '了解更多',
  },
  'zh-tw': {
    aria: '日本國內群眾募資募集結束倒數',
    chip: '日本國內已啟動',
    chipEnded: '募集已結束',
    title: ['星宮結衣 🌰', '群眾募資已在日本', '啟動'],
    sub: ['CAMPFIRE 群眾募資', '面向日本國內贊助者，', '募集至2027年2月6日。', '日本以外的贊助者', '請在 Kickstarter 追蹤，', '啟動時即可收到通知。'],
    label: ['距離日本國內', '募集結束還有'],
    units: ['天', '小時', '分', '秒'],
    note: ['基本目標50萬日圓', '（All-or-Nothing）・', '延伸目標500萬日圓・', '募集至2027年2月6日'],
    endedTitle: ['感謝', '您的支持 🌰'],
    cta: '在 Kickstarter 追蹤 →',
    more: '進一步了解',
  },
  ko: {
    aria: '일본 크라우드펀딩 모집 종료까지 남은 시간',
    chip: '일본에서 진행 중',
    chipEnded: '모집 종료',
    title: ['호시미야 유이 🌰', '크라우드펀딩', '일본에서', '진행 중'],
    sub: ['CAMPFIRE 프로젝트는', '일본 국내 후원자 대상이며', '2027년 2월 6일까지', '진행됩니다.', '일본 외 지역에서는', 'Kickstarter를 팔로우하면', '시작 알림을 받을 수 있습니다.'],
    label: ['일본 모집', '종료까지'],
    units: ['일', '시간', '분', '초'],
    note: ['기본 목표 50만 엔', '(All-or-Nothing)', '스트레치 목표 500만 엔', '2027년 2월 6일까지'],
    endedTitle: ['후원해 주셔서', '감사합니다 🌰'],
    cta: 'Kickstarter 팔로우하기 →',
    more: '자세히 보기',
  },
}

function remaining(now: number) {
  const diff = END - now
  if (diff <= 0) return null
  const sec = Math.floor(diff / 1000)
  return {
    d: Math.floor(sec / 86400),
    h: Math.floor((sec % 86400) / 3600),
    m: Math.floor((sec % 3600) / 60),
    s: sec % 60,
  }
}

function Phrases({ parts, spaced = false }: { parts: string[]; spaced?: boolean }) {
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          <span className="keep">{p}</span>
          {i < parts.length - 1 && (spaced ? <> <wbr /></> : <wbr />)}
        </span>
      ))}
    </>
  )
}

const GOLD = '#d4af37'
const CREAM = '#f7ecd2'

export function CrowdfundingCountdown({ lang = 'ja' }: { lang?: CountdownLang }) {
  const c = COPY[lang]
  const [left, setLeft] = useState(() => remaining(Date.now()))

  useEffect(() => {
    const tick = () => setLeft(remaining(Date.now()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const ended = left === null
  const values = left ? [left.d, left.h, left.m, left.s] : [0, 0, 0, 0]
  const ctaUrl = lang === 'ja' ? CAMPFIRE_URL : KICKSTARTER_URL
  const spaced = lang === 'en' || lang === 'ko'

  return (
    <section
      aria-label={c.aria}
      className="relative overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 70% 90% at 50% -10%, rgba(212,175,55,0.20) 0%, rgba(212,175,55,0) 55%), radial-gradient(ellipse 60% 80% at 85% 110%, rgba(86,131,218,0.22) 0%, rgba(86,131,218,0) 60%), linear-gradient(160deg, #050b1d 0%, #0d1b3e 52%, #071026 100%)',
        borderTop: `1px solid rgba(212,175,55,0.55)`,
        borderBottom: `1px solid rgba(212,175,55,0.55)`,
        boxShadow: 'inset 0 1px 0 rgba(247,236,210,0.14), inset 0 -1px 0 rgba(247,236,210,0.10)',
      }}
    >
      <div
        aria-hidden="true"
        className="cd-glow pointer-events-none absolute left-1/2 top-0 h-40 w-[min(720px,90%)] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(ellipse, rgba(212,175,55,0.28) 0%, rgba(212,175,55,0) 70%)' }}
      />
      <div className="relative max-w-[var(--page-max-width)] mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-10 lg:py-12">
        <div
          className="mx-auto max-w-3xl rounded-[30px] px-5 py-7 sm:px-10 sm:py-9 text-center"
          style={{
            background: 'linear-gradient(165deg, rgba(16,28,58,0.78) 0%, rgba(7,14,32,0.82) 100%)',
            border: '1px solid rgba(212,175,55,0.45)',
            boxShadow:
              'inset 0 1px 0 rgba(247,236,210,0.16), 0 24px 60px rgba(0,0,0,0.45), 0 0 0 1px rgba(5,11,29,0.6)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <p className="mb-3">
            <span
              className="inline-block rounded-full px-4 py-1 text-caption leading-caption font-semibold"
              style={{
                color: GOLD,
                border: '1px solid rgba(212,175,55,0.65)',
                background: 'rgba(212,175,55,0.10)',
                letterSpacing: '0.08em',
              }}
            >
              {ended ? c.chipEnded : c.chip}
            </span>
          </p>

          <p
            className="text-subheading leading-subheading md:text-heading-sm md:leading-heading-sm font-semibold mb-2 [text-wrap:balance]"
            style={{ color: CREAM }}
          >
            <Phrases parts={c.title} spaced={spaced} />
          </p>
          <p className="text-body leading-body text-ash max-w-xl mx-auto mb-6"><Phrases parts={c.sub} spaced={spaced} /></p>

          <div
            aria-hidden="true"
            className="mx-auto mb-6 h-px w-40"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.8), transparent)' }}
          />

          {ended ? (
            <p
              className="text-display-sm leading-[1.2] font-semibold mb-3 [text-wrap:balance]"
              style={{
                background: 'linear-gradient(180deg, #fdf6df 0%, #ecd28a 55%, #c9a227 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              <Phrases parts={c.endedTitle} spaced={spaced} />
            </p>
          ) : (
            <>
              <p
                className="text-body-lg leading-body-lg font-semibold mb-4"
                style={{ color: GOLD, letterSpacing: '0.06em' }}
              >
                🌰 <Phrases parts={c.label} spaced={spaced} />
              </p>
              <div
                className="mx-auto grid max-w-xl grid-cols-4 gap-2 sm:gap-3"
                role="timer"
                aria-label={c.aria}
              >
                {values.map((v, i) => (
                  <div
                    key={c.units[i]}
                    className="rounded-2xl px-1 py-3 sm:py-4"
                    style={{
                      background: 'linear-gradient(170deg, rgba(247,236,210,0.09) 0%, rgba(247,236,210,0.03) 100%)',
                      border: '1px solid rgba(212,175,55,0.38)',
                      boxShadow: 'inset 0 1px 0 rgba(247,236,210,0.18)',
                    }}
                  >
                    <div
                      suppressHydrationWarning
                      className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-none tabular-nums"
                      style={{
                        background: 'linear-gradient(180deg, #fdf6df 0%, #ecd28a 55%, #c9a227 100%)',
                        WebkitBackgroundClip: 'text',
                        backgroundClip: 'text',
                        color: 'transparent',
                      }}
                    >
                      {String(v).padStart(2, '0')}
                    </div>
                    <div className="mt-2 text-caption leading-caption font-medium" style={{ color: GOLD }}>
                      {c.units[i]}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          <p className="text-body leading-body mt-5 mb-6" style={{ color: '#e8dcc0' }}>
            <Phrases parts={c.note} spaced={spaced} />
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
            <a
              href={ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tap rounded-full px-7 py-3 text-body leading-body font-semibold w-full sm:w-auto transition hover:opacity-90 hover:-translate-y-0.5"
              style={{
                background: 'linear-gradient(135deg, #f3dd9a 0%, #d4af37 55%, #b8912a 100%)',
                color: '#241a02',
                boxShadow: '0 10px 28px rgba(212,175,55,0.28), inset 0 1px 0 rgba(255,255,255,0.55)',
              }}
            >
              {c.cta}
            </a>
            <a
              href="#crowdfunding"
              className="btn-tap rounded-full px-7 py-3 text-body leading-body w-full sm:w-auto transition hover:-translate-y-0.5"
              style={{ color: '#d8d2c4', border: '1px solid rgba(247,236,210,0.28)' }}
            >
              {c.more}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
