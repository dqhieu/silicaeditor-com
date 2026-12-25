import { useEffect, useRef, useState, type MouseEvent } from 'react'

import { GlassLens } from '@/components/liquid-glass'

export type Page = 'landing' | 'changelog'
type NavId = 'overview' | 'features' | 'themes' | 'changelog'

const links: { id: NavId; label: string; href: string }[] = [
  { id: 'overview', label: 'Overview', href: '/' },
  { id: 'features', label: 'Features', href: '/#features' },
  { id: 'themes', label: 'Themes', href: '/#themes' },
  { id: 'changelog', label: 'Changelog', href: '/changelog/' },
]

/** The landing page's part at the upper third of the window. What follows Themes is about features again. */
function partInView(): NavId {
  const line = innerHeight / 3
  const box = (id: string) => document.getElementById(id)!.getBoundingClientRect()
  const themes = box('themes')
  if (themes.top <= line && themes.bottom > line) return 'themes'
  return box('features').top <= line ? 'features' : 'overview'
}

/** The site's sections on a frosted track, with the one you are in under the lens. */
export function SiteNav({ page }: { page: Page }) {
  const start = page === 'landing' ? 'overview' : 'changelog'
  const [active, setActive] = useState<NavId>(start)
  // While a click scrolls the page, the lens stays on what was clicked and not on what passes by.
  const settling = useRef(0)

  const update = () => setActive(page === 'landing' ? partInView() : start)
  const settle = () => {
    clearTimeout(settling.current)
    settling.current = window.setTimeout(() => {
      settling.current = 0
      update()
    }, 200)
  }

  useEffect(() => {
    const onScroll = () => (settling.current ? settle() : update())
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    // Back from another page, this one can return just as it was left.
    addEventListener('pageshow', update)
    return () => {
      clearTimeout(settling.current)
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
      removeEventListener('pageshow', update)
    }
  }, [page])

  const onClick = (event: MouseEvent, id: NavId) => {
    // A new tab or window leaves this page as it is.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    setActive(id)
    if (page !== 'landing' || id === 'changelog') return
    settle()
    if (id === 'overview') {
      event.preventDefault()
      history.pushState(null, '', '/')
      scrollTo({ top: 0 })
    }
  }

  return (
    <nav
      aria-label="Main"
      data-glass-host=""
      className="relative isolate inline-flex items-center gap-1 rounded-full bg-[#e3e9f1]/85 dark:bg-[#16213f]/85 p-1 shadow-[inset_0_0_0_1px_var(--color-rim),0_6px_20px_-8px_rgb(11_27_47/0.18)] text-sm font-medium text-ink backdrop-blur-xl"
    >
      <GlassLens value={active} orientation="horizontal" />
      {links.map((link) => (
        <a
          key={link.id}
          href={link.href}
          aria-label={link.label}
          aria-current={link.id !== active ? undefined : link.id === start ? 'page' : 'location'}
          onClick={(event) => onClick(event, link.id)}
          className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF]"
        >
          {/* The lens looks for tabs. These are links, so the tab is only there for the lens. */}
          <span role="tab" aria-hidden className="relative flex px-4 py-2">
            {link.id === active && (
              <span
                data-glass-highlight=""
                className="absolute inset-0 rounded-full bg-white dark:bg-[#424d6b] shadow-[0_2px_8px_-2px_rgb(11_27_47/0.16)] [[data-glass-moving]_&]:opacity-0"
              />
            )}
            <span className="relative z-20">{link.label}</span>
          </span>
        </a>
      ))}
    </nav>
  )
}
