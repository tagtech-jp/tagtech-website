// Serves /favicon.ico (16x16 + 32x32 PNG-in-ICO) for browsers and tools that
// request the legacy path directly. PNG payloads are the tag-mark (variant B)
// renders; regenerate from src/app/icon.svg if the mark changes.
export const dynamic = 'force-static'

const PNG_16 =
  'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACpUlEQVR4nGWTTWhcVRiGn+/cO/dvTlKq9gexaSlpaa1QtCsXBd24ke5cCjFCceuisW5cZSHYZVd2USuFOopQEBVx464FwYb4l2oCaTMZFCW0ONN777mZcz4XM9M29CzO7nnf73vPewQgLYp5I9EHImYG1ADC+AgQggLK+AogqwILZdn/WrKimBOJrmjwDJsKMQIIqoqOdVqtDGMMqg9FBGgC4Yxkuf0L/P4k3+2fevZ41FQ1wQ9pZzGxASGw2V3BuYokSQkhAHggAl2LTRTt364f8PTh49Grb17mxIGYmT0ZK7/eBddnVyL07ixx6eoig7JPOhKJRpPIrAFFRHB1zYkDMa2t61y//A6njinxsMSX//LCoSOcn3+fqcLiGocxZhKPmklUfjjk0L6cmzd+4FrnSyLpszsz5Hi2yy2ef26Gxfl3mS4sdeMwIgAihZ3Wph5w8MjLzJ29yKljivr7NP/l9FY3mE6VVBtiX7G3nbK28ScLVz5m4ByRMZhRrEJsANdn+ad/6P7hd8AZDTYOVA+2OD17kDMvvYira4wI8eTBRQO7EsEPS6j8DjiTbVrqsC1w5X1+3+wSxTGqiglBabUyNrsr9O4s8UyRk+CehI3HRp7znS/4cW2dLE0IqhhQjDG4puLS1UW63d/Y006JffUEvPBZh29uLWOLfNxOMICqKkkrZVD2ufDJh6xv3GafTZFhiTUBG3nOXevw7dLPTNk2flSm0ep5YSdFl9EkDVN5zkdzZ3nl6GGqwT3e63zOd8u/MGXbDP0jeCzQXgWZndRzImLzjNdPnmSl1+PW+l1skT/u7IFIlb8lLYrXDOYrIJ1MIiL4EHB1jcQxRZo83PkxbxT/lnFl+b0gb4DcHn3VUSaRMdh2myLZAevYfT3A23VZfvo/9NVDuBedsf4AAAAASUVORK5CYII='
const PNG_32 =
  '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'

function buildIco(entries: { size: number; png: Buffer }[]): Buffer {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0) // reserved
  header.writeUInt16LE(1, 2) // type: icon
  header.writeUInt16LE(entries.length, 4)
  const dir = Buffer.alloc(16 * entries.length)
  let offset = 6 + 16 * entries.length
  entries.forEach((e, i) => {
    const o = i * 16
    dir.writeUInt8(e.size % 256, o)
    dir.writeUInt8(e.size % 256, o + 1)
    dir.writeUInt8(0, o + 2) // palette colors
    dir.writeUInt8(0, o + 3) // reserved
    dir.writeUInt16LE(1, o + 4) // planes
    dir.writeUInt16LE(32, o + 6) // bits per pixel
    dir.writeUInt32LE(e.png.length, o + 8)
    dir.writeUInt32LE(offset, o + 12)
    offset += e.png.length
  })
  return Buffer.concat([header, dir, ...entries.map((e) => e.png)])
}

export function GET() {
  const ico = buildIco([
    { size: 16, png: Buffer.from(PNG_16, 'base64') },
    { size: 32, png: Buffer.from(PNG_32, 'base64') },
  ])
  return new Response(new Uint8Array(ico), {
    headers: {
      'Content-Type': 'image/x-icon',
      'Cache-Control': 'public, max-age=86400',
    },
  })
}
