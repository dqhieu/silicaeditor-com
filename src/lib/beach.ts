// The pixel beach: its colors by day and by night, and its sand. Shared by the top of a page
// (Scene.astro) and its end (SandGlass.astro).
import { noise, pixel, smooth, threshold, type Grid } from './dither'

const light = {
  sky: '#a3cdf8', haze: '#5aa2f2', cloud: '#e6f2ff', disc: '#ffd76a', crater: '#ffd76a',
  sea: '#2f7be0', wave: '#8db8f0', foam: '#e6f2ff', glint: '#ffe9a8',
  sand: ['#f7dfb4', '#f0cd97', '#e0b277'], ridge: '#fff1d3', grain: ['#e9b872', '#d99a52', '#c4803c'],
  ink: '#0b1730', rim: '#ffffff', shade: '#3f86de',
}
const dark: typeof light = {
  sky: '#0a0a0a', haze: '#1f4f94', cloud: '#132748', disc: '#f7ecc6', crater: '#dccb96',
  sea: '#132f5e', wave: '#1f4f94', foam: '#54a2ff', glint: '#f7ecc6',
  sand: ['#6d5f73', '#584c66', '#443b57'], ridge: '#9a8794', grain: ['#d8b48c', '#b98f72', '#957064'],
  ink: '#050a16', rim: '#dcebff', shade: '#24477c',
}

export type Palette = { [K in keyof typeof light]: (typeof light)[K] extends string ? number : number[] }
const compile = (mode: typeof light) =>
  Object.fromEntries(Object.entries(mode).map(([k, v]) => [k, Array.isArray(v) ? v.map(pixel) : pixel(v)])) as Palette

export const palettes = { light: compile(light), dark: compile(dark) }

type Dunes = { seed: number; height: number; base: number }

/** Draws a line of dunes down to the last row, and returns the top row of each column. */
export function dunes({ cells, columns, rows, dark }: Grid, { seed, height, base }: Dunes) {
  const p = palettes[dark ? 'dark' : 'light']
  const at = (x: number) => base - height * (noise(x / 46 + seed, seed) + 0.25 * noise(x / 13, seed + 4)) + 3
  return Array.from({ length: columns }, (_, x) => {
    const top = Math.round(at(x))
    const slope = at(x + 2) - at(x - 2)
    for (let y = Math.max(0, top); y < rows; y++) {
      const depth = (y - top) / (rows - top + 1)
      // The side that faces the sun is lit, and the wind has drawn lines on both.
      const ripple = Math.sin(y * 1.5 + noise(x / 9, y / 5 + seed) * 7 + x * 0.06) > 0.72 ? 0.35 : 0
      const shade = depth * 0.75 + smooth(-0.4, 1.4, -slope) * 0.55 * (1 - smooth(0, 0.7, depth)) + ripple - 0.1
      const tone = shade > 0.5 + threshold(x, y) * 0.8 ? 2 : shade > threshold(x, y) * 0.9 ? 1 : 0
      cells[y * columns + x] = y === top ? p.ridge : p.sand[tone]!
    }
    return top
  })
}
