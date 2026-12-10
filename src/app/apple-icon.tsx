import { ImageResponse } from 'next/og'

// Apple touch icon: same node-t mark, full-bleed (iOS applies its own mask).
export const dynamic = 'force-static'
export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <svg width="180" height="180" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <rect width="64" height="64" fill="#090a0c" />
        <path fill="#ffffff" d="M27.5 12h9v12h10v9h-10v8c0 3.4 2 4.8 5.4 4.8H47v8.2h-5.6c-8.4 0-13.9-4.6-13.9-12.8V33h-9v-9h9z" />
        <circle cx="16" cy="28.5" r="5.6" fill="#5683da" />
        <circle cx="48" cy="28.5" r="5.6" fill="#ff8964" />
      </svg>
    ),
    { ...size },
  )
}
