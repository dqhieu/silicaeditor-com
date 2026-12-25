// What the pixel art of the site is drawn with, in the manner of hieudinh.com: ordered
// dithering, value noise, and a loop that only runs while its canvas is on the screen.

const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1,
  33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
]

/** The threshold of a cell, from 0 to 1. A shade is drawn where it is above it. */
export const threshold = (x: number, y: number) => (BAYER[(y & 7) * 8 + (x & 7)]! + 0.5) / 64

export const random = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return n - Math.floor(n)
}

export function noise(x: number, y: number) {
  const left = Math.floor(x)
  const top = Math.floor(y)
  const u = (x - left) ** 2 * (3 - 2 * (x - left))
  const v = (y - top) ** 2 * (3 - 2 * (y - top))
  const above = random(left, top) * (1 - u) + random(left + 1, top) * u
  const below = random(left, top + 1) * (1 - u) + random(left + 1, top + 1) * u
  return above * (1 - v) + below * v
}

export const smooth = (from: number, to: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)))
  return t * t * (3 - 2 * t)
}

/** A color as canvas pixels hold it. */
export const pixel = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  return (0xff000000 | ((n & 0xff) << 16) | (n & 0xff00) | (n >> 16)) >>> 0
}

/** A grid of cells, each `size` CSS pixels wide, that fills a canvas. */
export type Grid = { cells: Uint32Array; columns: number; rows: number; size: number; dark: boolean }

/** Sets the canvas to one pixel per cell, which CSS scales up without smoothing. */
export function paint(canvas: HTMLCanvasElement, size: number, draw: (grid: Grid) => void) {
  const columns = Math.ceil(canvas.clientWidth / size)
  const rows = Math.ceil(canvas.clientHeight / size)
  if (!columns || !rows) return
  if (canvas.width !== columns || canvas.height !== rows) {
    canvas.width = columns
    canvas.height = rows
  }
  const context = canvas.getContext('2d')!
  const image = new ImageData(columns, rows)
  const dark = document.documentElement.classList.contains('dark')
  draw({ cells: new Uint32Array(image.data.buffer), columns, rows, size, dark })
  context.putImageData(image, 0, 0)
}

const FRAME = 48

/**
 * Calls `draw` with the time in seconds while the canvas is on the screen, and again when its
 * size or the mode changes. Without `moving`, or for who wants less motion, the time stands still.
 */
export function animate(canvas: HTMLCanvasElement, draw: (time: number) => void, moving = true) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  let request = 0
  let last = 0
  let visible = false
  const still = () => !moving || calm.matches
  const step = (now: number) => {
    request = requestAnimationFrame(step)
    if (now - last < FRAME) return
    last = now
    draw(now / 1000)
  }
  const restart = () => {
    cancelAnimationFrame(request)
    if (!visible) return
    draw(still() ? 0 : performance.now() / 1000)
    if (!still()) request = requestAnimationFrame(step)
  }
  new IntersectionObserver(
    ([entry]) => {
      visible = entry!.isIntersecting
      restart()
    },
    { rootMargin: '200px' },
  ).observe(canvas)
  new ResizeObserver(restart).observe(canvas)
  new MutationObserver(restart).observe(document.documentElement, { attributeFilter: ['class'] })
  calm.addEventListener('change', restart)
}
