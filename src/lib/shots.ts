// Screenshots of the app, in the sizes a browser can choose from. Call it from Astro
// frontmatter: images are made at build time, and islands take the result as a prop.
import type { ImageMetadata } from 'astro'
import { getImage } from 'astro:assets'

export type Shot = { src: string; srcSet: string; width: number; height: number }

const files = import.meta.glob<{ default: ImageMetadata }>(
  ['../assets/screenshots/*.webp', '../assets/crops/*.webp', '../assets/art/*.webp'],
  { eager: true },
)

async function make(path: string, widths: number[], to: { format: string; quality: number } = { format: 'webp', quality: 85 }): Promise<Shot> {
  const file = files[`../assets/${path}.webp`]?.default
  if (!file) throw new Error(`No image at src/assets/${path}.webp`)
  const image = await getImage({ src: file, ...to, widths: widths.filter((w) => w <= file.width) })
  return { src: image.src, srcSet: image.srcSet.attribute, width: file.width, height: file.height }
}

export const shot = (name: string, mode: 'light' | 'dark') => make(`screenshots/${name}-${mode}`, [640, 1024, 1600, 2560])
/** A window in both modes, for what follows the site's own. */
export type Shots = { light: Shot; dark: Shot }
export const shots = async (name: string): Promise<Shots> => ({
  light: await shot(name, 'light'),
  dark: await shot(name, 'dark'),
})
export const crop = (name: string) => make(`crops/${name}`, [400, 800, 1280, 2000])
export const art = (name: string) => make(`art/${name}`, [700, 1400, 2160])
// See-through all over, which takes AVIF half the bytes of WebP.
const seeThrough = (name: string, quality: number) => make(`art/${name}`, [400, 700, 1400], { format: 'avif', quality })
export const crystalFlower = () => seeThrough('flower', 60)
/** The flower with the words "Clear as glass" bent by its petals. Without them it is out of place. */
export const flowerOverWords = (mode: 'light' | 'dark') => seeThrough(`flower-words-${mode}`, 70)
