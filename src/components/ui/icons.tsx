import {
  ArrowUpRight01Icon,
  Copy01Icon,
  Moon02Icon,
  RssIcon,
  SquareLock02Icon,
  Sun03Icon,
  Tick02Icon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

const strokes = {
  copy: Copy01Icon,
  feed: RssIcon,
  lock: SquareLock02Icon,
  moon: Moon02Icon,
  out: ArrowUpRight01Icon,
  sun: Sun03Icon,
  tick: Tick02Icon,
}

export type IconName = keyof typeof strokes | 'apple' | 'download' | 'x'

export function Icon({ name, size = 18, className }: { name: IconName; size?: number; className?: string }) {
  if (name === 'apple')
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
      </svg>
    )
  if (name === 'x')
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
      </svg>
    )
  if (name === 'download')
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 4v11m-5-4.5 5 5 5-5M5 20h14" />
      </svg>
    )
  return <HugeiconsIcon icon={strokes[name]} size={size} strokeWidth={1.8} className={className} aria-hidden />
}
