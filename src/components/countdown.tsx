'use client'

import { useEffect, useState } from 'react'

/**
 * クラウドファンディング開始カウントダウン（2026-12-20 指示「lpにも豪華にカウントダウンだそか」）
 * - 開始: 2026-12-24 18:00以降（CAMPFIRE再審査完了・公開可能を2026-12-24 08:25確認）。
 *   2026-12-24T18:00:00+09:00 を目標に刻む。表示文言は「12月24日18:00以降開始予定」を正とする。
 * - 開始時刻を過ぎたら自動で「開始中」表示に切り替わる。
 * - デザイン: 深紺×クリーム×金、ダークガラスパネル、金の細線（豪華仕様の恒久基準）。
 */

export type CountdownLang = 'ja' | 'en' | 'zh' | 'zh-tw' | 'ko'

const START = new Date('2026-12-24T18:00:00+09:00').getTime()
const CAMPFIRE_URL = 'https://camp-fire.jp/projects/1004715/view'
const SURVEY_JA = 'https://forms.gle/dsPubLNbQHk6y3WH8'
const SURVEY_EN =
  'https://docs.google.com/forms/d/e/1FAIpQLSfXc9hGtVQSKDyfUOenCeJDta2Xlo2yWWIPGgbmwvkKYW0p7Q/viewform'

type Copy = {
  aria: string
  chipSoon: string
  chipLive: string
  title: string[]
  sub: string[]
  label: string[]
  units: [string, string, string, string]
  note: string[]
  liveTitle: string[]
  campfire: string
  campfireLive: string
  survey: string
  more: string
}

const COPY: Record<CountdownLang, Copy> = {
  ja: {
    aria: 'クラウドファンディング開始までのカウントダウン',
    chipSoon: 'もうすぐ公開',
    chipLive: '開始中',
    title: ['星宮ゆい🌰', 'クラウドファンディング', '12月24日', '18:00以降', '開始予定'],
    sub: ['CAMPFIREで', 'お気に入り登録すると、', '公開されたときに', '通知が届きます。', '支援の受付は', '12月24日', '18:00以降の', '開始からです。'],
    label: ['クラウドファンディング', '開始まで'],
    units: ['日', '時間', '分', '秒'],
    note: ['12月24日18:00以降開始予定・', '基本目標50万円', '（All-or-Nothing）・', 'ストレッチ目標500万円'],
    liveTitle: ['クラウドファンディング', '開始中🌰'],
    campfire: 'CAMPFIREでお気に入り登録 →',
    campfireLive: 'CAMPFIREプロジェクトを見る →',
    survey: '支援意向アンケートに答える（1分）',
    more: '詳しく見る',
  },
  en: {
    aria: 'Countdown to the crowdfunding launch',
    chipSoon: 'Coming soon',
    chipLive: 'Now live',
    title: ['Hoshimiya Yui 🌰', 'crowdfunding', 'launches', 'December 24', 'after 6 PM JST'],
    sub: ['Favorite the project on CAMPFIRE', 'and you will be notified', 'when it goes public.', 'Support opens at', 'the December 24 launch,', 'after 6 PM JST.'],
    label: ['Crowdfunding', 'starts in'],
    units: ['Days', 'Hours', 'Min', 'Sec'],
    note: ['Launching Dec 24 after 6 PM JST', '¥500,000 base goal', '(All-or-Nothing)', '¥5,000,000 stretch goal'],
    liveTitle: ['Crowdfunding', 'now live 🌰'],
    campfire: 'Favorite it on CAMPFIRE →',
    campfireLive: 'View the CAMPFIRE project →',
    survey: 'Answer the support survey (1 min)',
    more: 'Learn more',
  },
  zh: {
    aria: '众筹上线倒计时',
    chipSoon: '即将上线',
    chipLive: '已上线',
    title: ['星宫结衣 🌰', '众筹将于', '12月24日', '18时（日本时间）后', '上线'],
    sub: ['在CAMPFIRE收藏该项目，', '公开时即可收到通知。', '支持将于12月24日', '18时（日本时间）后', '上线时开启。'],
    label: ['距离众筹', '上线还有'],
    units: ['天', '小时', '分', '秒'],
    note: ['12月24日18时（日本时间）后上线・', '基本目标50万日元', '（All-or-Nothing）・', '延伸目标500万日元'],
    liveTitle: ['众筹', '已上线 🌰'],
    campfire: '在CAMPFIRE收藏 →',
    campfireLive: '查看CAMPFIRE项目 →',
    survey: '回答支持意向问卷（1分钟）',
    more: '了解更多',
  },
  'zh-tw': {
    aria: '群眾募資啟動倒數',
    chipSoon: '即將推出',
    chipLive: '已啟動',
    title: ['星宮結衣 🌰', '群眾募資將於', '12月24日', '18時（日本時間）後', '啟動'],
    sub: ['在 CAMPFIRE 將專案加入最愛，', '公開時就會收到通知。', '贊助將於 12月24日', '18時（日本時間）後', '啟動時開放。'],
    label: ['距離群眾募資', '啟動還有'],
    units: ['天', '小時', '分', '秒'],
    note: ['12月24日18時（日本時間）後啟動・', '基本目標50萬日圓', '（All-or-Nothing）・', '延伸目標500萬日圓'],
    liveTitle: ['群眾募資', '已啟動 🌰'],
    campfire: '在 CAMPFIRE 加入最愛 →',
    campfireLive: '查看 CAMPFIRE 專案 →',
    survey: '回答支持意向問卷（1分鐘）',
    more: '進一步了解',
  },
  ko: {
    aria: '크라우드펀딩 시작 카운트다운',
    chipSoon: '곧 공개',
    chipLive: '진행 중',
    title: ['호시미야 유이 🌰', '크라우드펀딩', '12월 24일', '18시 이후', '시작'],
    sub: ['CAMPFIRE에서', '프로젝트를 찜하면', '공개 시 알림을', '받을 수 있습니다.', '후원은 12월 24일', '18시 이후', '시작과 함께 열립니다.'],
    label: ['크라우드펀딩', '시작까지'],
    units: ['일', '시간', '분', '초'],
    note: ['12월 24일 18시 이후 시작', '기본 목표 50만 엔', '(All-or-Nothing)', '스트레치 목표 500만 엔'],
    liveTitle: ['크라우드펀딩', '진행 중 🌰'],
    campfire: 'CAMPFIRE에서 찜하기 →',
    campfireLive: 'CAMPFIRE 프로젝트 보기 →',
    survey: '지원 의향 설문에 답하기 (1분)',
    more: '자세히 보기',
  },
}

function remaining(now: number) {
  const diff = START - now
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

  const live = left === null
  const values = left ? [left.d, left.h, left.m, left.s] : [0, 0, 0, 0]
  const surveyUrl = lang === 'ja' ? SURVEY_JA : SURVEY_EN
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
              {live ? c.chipLive : c.chipSoon}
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

          {live ? (
            <p
              className="text-display-sm leading-[1.2] font-semibold mb-3 [text-wrap:balance]"
              style={{
                background: 'linear-gradient(180deg, #fdf6df 0%, #ecd28a 55%, #c9a227 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              <Phrases parts={c.liveTitle} spaced={spaced} />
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
              href={CAMPFIRE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tap rounded-full px-7 py-3 text-body leading-body font-semibold w-full sm:w-auto transition hover:opacity-90 hover:-translate-y-0.5"
              style={{
                background: 'linear-gradient(135deg, #f3dd9a 0%, #d4af37 55%, #b8912a 100%)',
                color: '#241a02',
                boxShadow: '0 10px 28px rgba(212,175,55,0.28), inset 0 1px 0 rgba(255,255,255,0.55)',
              }}
            >
              {live ? c.campfireLive : c.campfire}
            </a>
            <a
              href={surveyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tap rounded-full px-7 py-3 text-body leading-body font-semibold w-full sm:w-auto transition hover:-translate-y-0.5"
              style={{
                color: CREAM,
                border: '1px solid rgba(212,175,55,0.7)',
                background: 'rgba(212,175,55,0.08)',
              }}
            >
              {c.survey}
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
