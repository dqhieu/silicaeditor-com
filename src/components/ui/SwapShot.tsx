import { useEffect, useState } from 'react'

import type { Shot, Shots } from '@/lib/shots'

type Props = { shot: Shot; alt: string; sizes: string; className?: string }

/** A screenshot that fades to the next one once that has loaded, so switching never flashes. */
export function SwapShot({ shot, alt, sizes, className = '' }: Props) {
  const [shown, setShown] = useState(shot)
  const [ready, setReady] = useState<string | null>(null)
  const layers = shown.src === shot.src ? [shown] : [shown, shot]
  const fading = ready === shot.src && shown.src !== shot.src

  useEffect(() => {
    if (!fading) return
    const done = setTimeout(() => setShown(shot), 280)
    return () => clearTimeout(done)
  }, [fading, shot])

  return (
    <div className={`app-window relative ${className}`} style={{ aspectRatio: `${shot.width} / ${shot.height}` }}>
      {layers.map((layer) => {
        const current = layer.src === shot.src
        return (
          <img
            key={layer.src}
            src={layer.src}
            srcSet={layer.srcSet}
            sizes={sizes}
            alt={current ? alt : ''}
            loading="lazy"
            decoding="async"
            onLoad={() => setReady(layer.src)}
            className={`absolute inset-0 size-full transition-opacity duration-250 motion-reduce:transition-none ${
              layer.src === shown.src || fading ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )
      })}
    </div>
  )
}

/** The classes of a picture that is only there in one mode. One that is not shown is not loaded either, if lazy. */
export const inMode = { light: 'dark:hidden', dark: 'hidden dark:block' }

/** SwapShot in the mode the site is in. */
export function SwapShots({ shots, className = '', ...rest }: Omit<Props, 'shot'> & { shots: Shots }) {
  return (['light', 'dark'] as const).map((mode) => (
    <SwapShot key={mode} shot={shots[mode]} className={`${className} ${inMode[mode]}`} {...rest} />
  ))
}
