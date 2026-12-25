import type { ReactNode } from 'react'

import { GlassTabs } from '@/components/liquid-glass'

type Props<T extends string> = {
  label: string
  options: readonly { value: T; label: ReactNode }[]
  value: T
  onChange: (value: T) => void
  size?: 'md' | 'lg'
}

// The lens takes the color of the label it lands on from the option itself, not from what is in
// it, so the colors are set on the options.
/** Tabs with a glass lens in the color of ink. On a narrow screen the row scrolls. */
export function InkTabs<T extends string>({ label, options, value, onChange, size = 'lg' }: Props<T>) {
  return (
    // A row that scrolls clips what is in it: the padding is room for the lens in motion, which
    // is larger than the track and casts its shadow below. The margin takes most of it back.
    <div className="scroll-row -mb-7 flex px-4 pt-5 pb-12 sm:px-6">
      <GlassTabs
        aria-label={label}
        size={size}
        value={value}
        onValueChange={onChange}
        className="bg-mist! [&_[role=radio]]:text-slate! [&:not([data-glass-traveling])_[aria-checked=true]]:text-paper!"
        highlightClassName="bg-ink"
        options={options.map((option) => ({
          value: option.value,
          label: <span className="font-medium">{option.label}</span>,
        }))}
      />
    </div>
  )
}
