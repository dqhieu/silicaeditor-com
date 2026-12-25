import { GlassLayer } from '@/components/liquid-glass'

export type NavId = 'overview' | 'features' | 'themes' | 'changelog'

const links: { id: NavId; label: string; href: string }[] = [
  { id: 'overview', label: 'Overview', href: '/' },
  { id: 'features', label: 'Features', href: '/#features' },
  { id: 'themes', label: 'Themes', href: '/#themes' },
  { id: 'changelog', label: 'Changelog', href: '/changelog/' },
]

/** The site's sections on a track of glass. */
export function SiteNav({ active }: { active?: NavId }) {
  return (
    <nav
      aria-label="Main"
      data-glass-host=""
      className="relative isolate inline-flex items-center gap-1 rounded-full bg-white/45 p-1 text-sm font-medium backdrop-blur-md"
    >
      <GlassLayer surface="frosted" look={{ color: '#ffffff66', adaptive: false }} swell={false} />
      {links.map((link) => (
        <a
          key={link.id}
          href={link.href}
          aria-current={link.id === active ? 'page' : undefined}
          className={`relative rounded-full px-4 py-2 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] ${
            link.id === active ? 'bg-white shadow-[0_2px_8px_-2px_rgb(11_27_47/0.16)]' : 'hover:bg-white/50'
          }`}
        >
          {link.label}
        </a>
      ))}
    </nav>
  )
}
