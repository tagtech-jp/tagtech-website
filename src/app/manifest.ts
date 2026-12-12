import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'tagtech',
    short_name: 'tagtech',
    description:
      'tagtechは、AIと一緒に楽しい毎日を作る個人事業です。AIで面倒を引き受けて、楽しい時間を取り戻すプロダクトを作ります。',
    start_url: '/',
    display: 'standalone',
    background_color: '#090a0c',
    theme_color: '#090a0c',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/icon', sizes: '32x32', type: 'image/png' },
      { src: '/apple-icon', sizes: '180x180', type: 'image/png' },
    ],
  }
}
