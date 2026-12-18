'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export type Slide = {
  src: string
  alt: string
  /* 原画など切り抜きたくない画像は contain で全体を見せる */
  fit?: 'cover' | 'contain'
  width?: number
  height?: number
}

/* 多言語対応（2026-12-18）: aria-label の言語。既定は日本語 */
export type Lang = 'ja' | 'en' | 'zh' | 'zh-tw' | 'ko'

const ARIA: Record<
  Lang,
  {
    carousel: string
    prev: (label: string) => string
    next: (label: string) => string
    show: (label: string, i: number) => string
    play: (title: string) => string
  }
> = {
  ja: {
    carousel: 'カルーセル',
    prev: (label) => `${label}：前の画像`,
    next: (label) => `${label}：次の画像`,
    show: (label, i) => `${label}：${i + 1}枚目を表示`,
    play: (title) => `${title}を再生する`,
  },
  en: {
    carousel: 'carousel',
    prev: (label) => `${label}: previous image`,
    next: (label) => `${label}: next image`,
    show: (label, i) => `${label}: show image ${i + 1}`,
    play: (title) => `Play ${title}`,
  },
  zh: {
    carousel: '轮播图',
    prev: (label) => `${label}：上一张图片`,
    next: (label) => `${label}：下一张图片`,
    show: (label, i) => `${label}：显示第 ${i + 1} 张图片`,
    play: (title) => `播放${title}`,
  },
  'zh-tw': {
    carousel: '輪播圖',
    prev: (label) => `${label}：上一張圖片`,
    next: (label) => `${label}：下一張圖片`,
    show: (label, i) => `${label}：顯示第 ${i + 1} 張圖片`,
    play: (title) => `播放${title}`,
  },
  ko: {
    carousel: '캐러셀',
    prev: (label) => `${label}: 이전 이미지`,
    next: (label) => `${label}: 다음 이미지`,
    show: (label, i) => `${label}: ${i + 1}번째 이미지 표시`,
    play: (title) => `${title} 재생`,
  },
}

/**
 * プロダクト画像スライド（カルーセル）。
 * - スマホはスワイプ（scroll-snap）、ドットと前後矢印付き
 * - 自動送りは4.5秒間隔。ホバー/タッチ/フォーカス中は停止
 * - prefers-reduced-motion では自動送りなし
 * - アスペクト比16:9固定でレイアウトシフト防止、2枚目以降は遅延読み込み
 */
export function Slideshow({
  slides,
  label,
  priority = false,
  className = '',
  lang = 'ja',
}: {
  slides: Slide[]
  label: string
  priority?: boolean
  className?: string
  /* 多言語対応（2026-12-18）: aria-label の言語。既定は日本語 */
  lang?: Lang
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const indexRef = useRef(0)
  indexRef.current = index

  const goTo = useCallback(
    (i: number) => {
      const track = trackRef.current
      if (!track) return
      const next = (i + slides.length) % slides.length
      track.scrollTo({ left: next * track.clientWidth, behavior: 'smooth' })
      setIndex(next)
    },
    [slides.length],
  )

  // スワイプ位置から現在地を同期
  const onScroll = useCallback(() => {
    const track = trackRef.current
    if (!track || track.clientWidth === 0) return
    const i = Math.round(track.scrollLeft / track.clientWidth)
    if (i !== indexRef.current && i >= 0 && i < slides.length) setIndex(i)
  }, [slides.length])

  // 自動送り（画面内にあるときだけ）
  useEffect(() => {
    if (slides.length < 2 || paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let visible = false
    const el = trackRef.current
    const io = el
      ? new IntersectionObserver(
          (entries) => {
            visible = entries[0]?.isIntersecting ?? false
          },
          { threshold: 0.4 },
        )
      : null
    if (el && io) io.observe(el)
    const timer = setInterval(() => {
      if (visible && !document.hidden) goTo(indexRef.current + 1)
    }, 4500)
    return () => {
      clearInterval(timer)
      io?.disconnect()
    }
  }, [slides.length, paused, goTo])

  if (slides.length === 0) return null

  return (
    <figure
      className={`relative ${className}`}
      role="group"
      aria-roledescription={ARIA[lang].carousel}
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="slideshow-track flex snap-x snap-mandatory overflow-x-auto rounded-lg border border-slate-edge bg-void"
      >
        {slides.map((slide, i) => (
          <div key={slide.src} className="aspect-video w-full shrink-0 snap-center">
            {/* 静的書き出しのため next/image ではなく素の img（WebP最適化済み） */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slide.src}
              alt={slide.alt}
              width={slide.width ?? 1280}
              height={slide.height ?? 720}
              loading={i === 0 && priority ? 'eager' : 'lazy'}
              fetchPriority={i === 0 && priority ? 'high' : 'auto'}
              decoding="async"
              draggable={false}
              className={`h-full w-full ${
                slide.fit === 'contain' ? 'object-contain bg-[#0a1a38]' : 'object-cover'
              }`}
            />
          </div>
        ))}
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            aria-label={ARIA[lang].prev(label)}
            onClick={() => goTo(index - 1)}
            className="absolute left-2 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-lg text-white backdrop-blur transition hover:bg-black/75"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label={ARIA[lang].next(label)}
            onClick={() => goTo(index + 1)}
            className="absolute right-2 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-lg text-white backdrop-blur transition hover:bg-black/75"
          >
            ›
          </button>
          <div className="mt-3 flex items-center justify-center gap-2">
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                aria-label={ARIA[lang].show(label, i)}
                aria-current={i === index}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? 'w-6 bg-electric-iris' : 'w-2 bg-slate-edge hover:bg-smoke'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </figure>
  )
}

/**
 * YouTube軽量埋め込み。ポスター画像クリックで初めてiframeを読み込む。
 */
export function LiteYouTube({
  videoId,
  title,
  poster,
  posterAlt,
  posterFit = 'cover',
  className = '',
  lang = 'ja',
}: {
  videoId: string
  title: string
  poster: string
  posterAlt: string
  posterFit?: 'cover' | 'contain'
  className?: string
  /* 多言語対応（2026-12-18）: aria-label の言語。既定は日本語 */
  lang?: Lang
}) {
  const [playing, setPlaying] = useState(false)
  return (
    <div className={`relative aspect-video overflow-hidden rounded-lg border border-slate-edge bg-void ${className}`}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={ARIA[lang].play(title)}
          className="group absolute inset-0 h-full w-full cursor-pointer"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={poster}
            alt={posterAlt}
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            draggable={false}
            className={`h-full w-full ${
              posterFit === 'contain' ? 'object-contain bg-[#0a1a38]' : 'object-cover'
            }`}
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover:bg-black/35">
            <span className="flex size-16 items-center justify-center rounded-full bg-black/60 text-2xl text-white backdrop-blur transition group-hover:scale-105">
              ▶
            </span>
          </span>
        </button>
      )}
    </div>
  )
}
