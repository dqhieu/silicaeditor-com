import { useSyncExternalStore } from 'react'

import { GlassLayer } from '@/components/liquid-glass'
import { Icon } from './icons'

const root = () => document.documentElement

function subscribe(changed: () => void) {
  const watch = new MutationObserver(changed)
  watch.observe(root(), { attributes: true, attributeFilter: ['class'] })
  return () => watch.disconnect()
}

/** Turns dark mode on or off. src/layouts/Base.astro reads the choice before the page is drawn. */
export function ThemeToggle() {
  const dark = useSyncExternalStore(
    subscribe,
    () => root().classList.contains('dark'),
    () => false,
  )
  const toggle = () => {
    root().classList.toggle('dark', !dark)
    try {
      localStorage.setItem('theme', dark ? 'light' : 'dark')
    } catch {
      // Without storage the choice lasts as long as the page.
    }
  }
  return (
    <button
      type="button"
      aria-label="Dark mode"
      aria-pressed={dark}
      onClick={toggle}
      data-glass-host=""
      className="relative isolate inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-glass-white text-ink outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2"
    >
      <GlassLayer surface="frosted" look={{ color: 'var(--color-glass-white)', adaptive: false }} />
      {/* Both are there, so the right one shows before this has loaded. */}
      <span className="dark:hidden">
        <Icon name="moon" />
      </span>
      <span className="hidden dark:block">
        <Icon name="sun" />
      </span>
    </button>
  )
}
