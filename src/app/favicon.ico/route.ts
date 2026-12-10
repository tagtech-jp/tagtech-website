// Serves /favicon.ico (16x16 + 32x32 PNG-in-ICO) for browsers and tools that
// request the legacy path directly. PNG payloads are the node-t mark renders;
// regenerate from src/app/icon.svg if the mark changes.
export const dynamic = 'force-static'

const PNG_16 =
  'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABmUlEQVR4nJ2ST0sbURTFf3cI1hkniRrSRRYzWKygbeNGBJHWLuwqRfELuAju/A7d1U+hqcWPUOhmXPhno7aCLmxiFi0G0kCFLhJnIsHmuhBtEydaPPDg3XfPOfe8xxMAy4q+VXgHOgp0cTcuQA5RWazXq7tyJdZP94jC0ECNl2Ja0S+gYw8wAGXDAE2H9VzXIfBrBH4N13XCDYQJg/vvfBceGf9Wdr+LnegwDRhKRHmaiLaGMC1bAfpSz5mcX0VEeJ91GEx1t6orP9C1JVSV1yseX8u/AYhc97t6EohcBar6f26P96sIICIke/6a3yRABCc9SzzeSzJS4nEySS63DEA2u8Dp6S/GzQaVnxU+HnxHtd2gDa7rkP92BMDwyDNOTkqh72KEngK+H9zsY7F4J1rnBACF/BGO45AvFFj31jkuFsnlPrSSTMs+Ny1bw9bM7JzWamd6jc2trXbOeQRhB2UqLIHnebxIj/JmepqBJwOUy+U2hh6KacbGkeY2D/iRQjNj1OvVPdR4BbIPXPyHrgG6JzQzQRB8vgQy65JNlJqWjQAAAABJRU5ErkJggg=='
const PNG_32 =
  'iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAC5klEQVR4nO2XS2gTQRjHf7NJtEk2UBULxfqgvq2tglqomB5ExRdoxXoQFVS8KqhQjz5oBa8erdaLFCt4EimKRayCaH3gQYvVGuMT+kjSTRNiszseQoJxNyGJaXrxDwvLN983v//MzszuCv6QqqoVhsFxCTtALgbhpjgKAe+Q3IhGw1eAWLJBJG+cTrUZuIrAUySotST9ul00/dK0/pQBp1NtRnDzT0OTrBFDVxpisbEBoapqha7zYdJHbtabaCS8RjEMjk8BHKCuzO05qEjYOQVwAIQhDynAwnwLG71eIuNa2tXo9RbggNUKoOZfWTSVK1MIB+C/AXumBveMKiqXbQYp+d5/n0jwW14dV89U2bN8LhK4/dbPp8C4ZZ5wulT5d7C8sob1B9qx2acnXCqSC4fnU105PTf6Dx90XoL4BADRiTibOnp49WPUlGr5CBbWH0zBAeKG4M7TQG5wgOf3UnAAp8POiYallqmWBqa5Z5hioYieu4GoZgrNVstyNzDse2aK1S5w5m5g3jJT6OHgT8tUyzWg2BzUbmlhTs02pBR49AFWzvIjSKTOrapi377mtJqurlt8+foVABuSjfpPlsRH0HVJ55tPnOp+yYRu5GYg1SgSEyRlemGj10t399202Nat23nU25s+EJF4uxsyIyLzNrQC56ts4KSm/CAqyIBhMTMOh6N0BkZHzWfCqlV1BRnIugYyaXBwkEgkgsvlSsVazrQQGhvjyeMnxH4lPnoDgSDBYDBrX1l3QTZd77hm2op/q7XtIq2tbVlzCl6EZ8+dIxDI43jOYiBUSKHP95ldu5vw+/0FwwWMKQheF9pBX98L1q6r5+Sp0zzo6WFoaIh4PJ5zvYSPoszlOSqQ7YWa+BcJOC8Au9OlvgRqS8wP2W1ikQLEDV3sBUZKCJdIjmiaNqwAxGLae90mNgh4VwJ4CMneaDR8G8w/o9NcLvWYhP3ACqC8SNAw8F7AHZtNXNY0bTjZ8BtFL/98g2UeUAAAAABJRU5ErkJggg=='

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
