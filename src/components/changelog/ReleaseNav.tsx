import { useEffect, useState } from 'react'

import { GlassTabs } from '@/components/liquid-glass'
import type { Kind } from '@/content/changelog'

type Show = Kind | 'all'
type Props = { versions: { version: string; day: string }[] }

const filters: { value: Show; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'new', label: 'New' },
  { value: 'improved', label: 'Improved' },
  { value: 'fixed', label: 'Fixed' },
]

const articles = () => [...document.querySelectorAll<HTMLElement>('[data-release]')]

/** Jumps between the releases on the page, marks the one in view, and filters their changes. */
export function ReleaseNav({ versions }: Props) {
  const [active, setActive] = useState(versions[0]!.version)
  const [show, setShow] = useState<Show>('all')

  useEffect(() => {
    const update = () => {
      // The last release whose top has passed the upper third of the window.
      const line = innerHeight / 3
      const passed = articles().filter((el) => !el.hidden && el.getBoundingClientRect().top < line)
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2
      const current = atEnd ? articles().findLast((el) => !el.hidden) : passed.at(-1)
      setActive(current?.dataset.release ?? versions[0]!.version)
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  }, [versions, show])

  useEffect(() => {
    for (const article of articles()) {
      article.hidden = show !== 'all' && !article.dataset.kinds!.split(' ').includes(show)
      for (const group of article.querySelectorAll<HTMLElement>('[data-kind]')) {
        group.hidden = show !== 'all' && group.dataset.kind !== show
      }
    }
  }, [show])

  return (
    <div className="lg:sticky lg:top-8">
      <h2 className="text-[11px] tracking-[0.08em] text-slate uppercase max-lg:sr-only">Versions</h2>
      <nav aria-label="Versions" className="scroll-row -mx-2 px-2 lg:mt-4">
        <ul className="flex gap-1.5 lg:flex-col lg:gap-0.5">
          {versions.map(({ version, day }) => (
            <li key={version}>
              <a
                href={`#v${version}`}
                aria-current={version === active ? 'true' : undefined}
                className={`flex items-center justify-between gap-3 rounded-full px-3.5 py-2 font-mono text-[13px] transition-colors lg:rounded-xl ${
                  version === active ? 'bg-ink text-paper' : 'text-ink max-lg:bg-mist hover:bg-mist'
                }`}
              >
                {version}
                <span className={`font-sans text-xs max-lg:hidden ${version === active ? 'text-paper/70' : 'text-slate'}`}>{day}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <h2 className="mt-8 text-[11px] tracking-[0.08em] text-slate uppercase max-lg:sr-only">Show</h2>
      <GlassTabs
        aria-label="Show changes that are"
        size="sm"
        className="mt-4 bg-mist!"
        options={filters}
        value={show}
        onValueChange={setShow}
      />
    </div>
  )
}
