import { useSyncExternalStore } from 'react'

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
    <button type="button" aria-label="Dark mode" aria-pressed={dark} onClick={toggle} className="key key-press pointer-events-auto size-[29px]">
      {/* Both are there, so the right one shows before this has loaded. */}
      <span className="dark:hidden">
        <Icon name="sun" size={14} />
      </span>
      <span className="hidden dark:block">
        <Icon name="moon" size={14} />
      </span>
    </button>
  )
}
