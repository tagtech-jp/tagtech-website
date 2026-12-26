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

const END_JA = new Date('2027-02-06T23:59:00+09:00').getTime()
const END_KS = new Date('2027-01-25T11:54:00+09:00').getTime()
const CAMPFIRE_URL = 'https://camp-fire.jp/projects/1004715/view'
const KICKSTARTER_URL = (lang: CountdownLang) =>
  `https://www.kickstarter.com/projects/tagtech/hoshimiya-yuis-first-global-live?utm_source=lp&utm_medium=referral&utm_campaign=ks_launch&utm_content=tagtech_lp_${lang}`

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
    aria: 'Time left in the Kickstarter campaign',
    chip: 'Now live on Kickstarter',
    chipEnded: 'Campaign ended',
    title: ['Now live', 'on Kickstarter 🌰'],
    sub: ["Hoshimiya Yui's First Global Live", '— an English-subtitled live show,', 'built with you.', 'Digital rewards from ¥1,500.', 'All-or-nothing: funded only if it reaches', '¥1,800,000 in 30 days.'],
    label: ['Funding', 'ends in'],
    units: ['Days', 'Hours', 'Min', 'Sec'],
    note: ['Funding ends', 'January 25, 2027.', 'Every share helps!'],
    endedTitle: ['Thank you', 'for your support 🌰'],
    cta: 'Back this project on Kickstarter →',
    more: 'Learn more',
  },
  zh: {
    aria: 'Kickstarter众筹募集结束倒计时',
    chip: 'Kickstarter已上线',
    chipEnded: '募集已结束',
    title: ['Kickstarter', '已上线 🌰'],
    sub: ['星宫结衣的首次全球直播', '——带英文字幕的直播演出，', '与您共同打造。', '数字回报1,500日元起。', '全有或全无：', '30天内达到180万日元才算成功。'],
    label: ['距离募集', '结束还有'],
    units: ['天', '小时', '分', '秒'],
    note: ['募集截止', '2027年1月25日。', '每一次分享都是帮助！'],
    endedTitle: ['感谢', '您的支持 🌰'],
    cta: '在Kickstarter支持这个项目 →',
    more: '了解更多',
  },
  'zh-tw': {
    aria: 'Kickstarter群眾募資募集結束倒數',
    chip: 'Kickstarter已上線',
    chipEnded: '募集已結束',
    title: ['Kickstarter', '已上線 🌰'],
    sub: ['星宮結衣的首次全球直播', '——附英文字幕的直播演出，', '與您共同打造。', '數位回饋1,500日圓起。', '全有或全無：', '30天內達到180萬日圓才算成功。'],
    label: ['距離募集', '結束還有'],
    units: ['天', '小時', '分', '秒'],
    note: ['募集截止', '2027年1月25日。', '每一次分享都是幫助！'],
    endedTitle: ['感謝', '您的支持 🌰'],
    cta: '在 Kickstarter 支持這個專案 →',
    more: '進一步了解',
  },
  ko: {
    aria: 'Kickstarter 크라우드펀딩 모집 종료까지 남은 시간',
    chip: 'Kickstarter에서 진행 중',
    chipEnded: '모집 종료',
    title: ['Kickstarter에서', '진행 중 🌰'],
    sub: ['호시미야 유이의 첫 글로벌 라이브', '— 영어 자막 라이브 공연을', '여러분과 함께 만듭니다.', '디지털 리워드 1,500엔부터.', 'All-or-Nothing:', '30일 안에 180만 엔을 달성해야 성립합니다.'],
    label: ['모집', '종료까지'],
    units: ['일', '시간', '분', '초'],
    note: ['모집 종료', '2027년 1월 25일.', '공유해 주시면 큰 힘이 됩니다!'],
    endedTitle: ['후원해 주셔서', '감사합니다 🌰'],
    cta: 'Kickstarter에서 이 프로젝트 후원하기 →',
    more: '자세히 보기',
  },
}

function remaining(now: number, end: number) {
  const diff = end - now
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
  const end = lang === 'ja' ? END_JA : END_KS
  const [left, setLeft] = useState(() => remaining(Date.now(), end))

  useEffect(() => {
    const tick = () => setLeft(remaining(Date.now(), end))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const ended = left === null
  const values = left ? [left.d, left.h, left.m, left.s] : [0, 0, 0, 0]
  const ctaUrl = lang === 'ja' ? CAMPFIRE_URL : KICKSTARTER_URL(lang)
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
