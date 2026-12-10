import { ImageResponse } from 'next/og'

// Apple touch icon: same tag mark (variant B), full-bleed (iOS applies its own mask).
export const dynamic = 'force-static'
export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <svg width="180" height="180" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#5683da" />
            <stop offset="1" stopColor="#ff8964" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" fill="#090a0c" />
        <path fill="url(#g)" d="M11 11h23c1.7 0 3.3.7 4.5 1.9L52 26.4c2.4 2.4 2.4 6.4 0 8.8L35.2 51.9c-2.4 2.4-6.4 2.4-8.8 0L12.9 38.5C11.7 37.3 11 35.7 11 34V13.5C11 12.1 11 11 11 11z" />
        <circle cx="21" cy="21" r="5.2" fill="#090a0c" />
        <circle cx="21" cy="21" r="5.2" fill="none" stroke="#ffffff" strokeWidth="2.2" />
      </svg>
    ),
    { ...size },
  )
}
