import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'
export const alt = 'tagtech — AIと一緒に、楽しい毎日を。'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

async function loadFont(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@700&display=swap',
      { headers: { 'User-Agent': 'Mozilla/5.0' } },
    ).then((r) => r.text())
    const url = css.match(/url\((https:[^)]+\.woff2)\)/)?.[1]
    if (!url) return null
    return await fetch(url).then((r) => r.arrayBuffer())
  } catch {
    return null
  }
}

export default async function OgImage() {
  const font = await loadFont()
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          backgroundColor: '#090a0c',
          backgroundImage:
            'linear-gradient(115deg, #090a0c 55%, rgba(86,131,218,0.35) 78%, rgba(255,137,100,0.4) 100%)',
          color: '#ffffff',
          fontFamily: font ? 'Noto Sans JP' : 'sans-serif',
        }}
      >
        <div style={{ fontSize: 110, fontWeight: 700, letterSpacing: -2 }}>tagtech</div>
        <div style={{ fontSize: 42, fontWeight: 700, marginTop: 24, color: '#e5e5e7' }}>
          AIと一緒に、楽しい毎日を。
        </div>
        <div style={{ fontSize: 42, fontWeight: 700, marginTop: 12, color: '#8fb0ec' }}>
          AIで面倒を引き受けて、楽しい時間を取り戻す。
        </div>
        <div style={{ fontSize: 30, marginTop: 64, color: '#95979e' }}>
          星宮ゆい / えるらん / 個別の数字 / TagDeck
        </div>
      </div>
    ),
    {
      ...size,
      fonts: font
        ? [{ name: 'Noto Sans JP', data: font, weight: 700 as const, style: 'normal' as const }]
        : undefined,
    },
  )
}
