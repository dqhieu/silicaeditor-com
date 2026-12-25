import type { ReactNode } from 'react'

import { GlassButton, GlassLayer } from '@/components/liquid-glass'
import { Icon, type IconName } from './icons'

// All but the ink look are frosted glass with this color in it, which is another in dark mode.
const fills = { white: 'var(--color-glass-white)', mist: 'var(--color-glass-mist)', glass: 'var(--color-glass-clear)' }

type Props = {
  href: string
  children?: ReactNode
  look?: 'ink' | keyof typeof fills
  size?: 'md' | 'lg'
  icon?: IconName
  iconPosition?: 'start' | 'end'
  /** A quiet number after the label. */
  count?: string
}

/** A link drawn as a glass button. */
export function LinkButton({ href, children, look = 'glass', size = 'lg', icon, iconPosition = 'end', count }: Props) {
  if (look === 'ink')
    return (
      <GlassButton
        asChild
        size={size}
        material="tinted"
        icon={icon && <Icon name={icon} />}
        iconPosition={iconPosition}
        className="bg-ink font-medium! text-paper"
      >
        <a href={href}>{children}</a>
      </GlassButton>
    )
  return (
    <a
      href={href}
      data-glass-host=""
      style={{ backgroundColor: fills[look] }}
      className={`relative isolate inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap text-ink outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 ${
        size === 'lg' ? 'h-12 px-6 text-[15px]' : 'h-10 px-5 text-sm'
      }`}
    >
      <GlassLayer surface="frosted" look={{ color: fills[look], adaptive: false }} />
      {icon && iconPosition === 'start' && <Icon name={icon} />}
      {children}
      {count && <span className="ml-1 font-mono text-xs opacity-60">{count}</span>}
      {icon && iconPosition === 'end' && <Icon name={icon} />}
    </a>
  )
}
