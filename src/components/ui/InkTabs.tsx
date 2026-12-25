import type { ReactNode } from 'react'

import { GlassTabs } from '@/components/liquid-glass'

type Props<T extends string> = {
  label: string
  options: readonly { value: T; label: ReactNode }[]
  value: T
  onChange: (value: T) => void
}

// The lens takes the color of the label it lands on from the option itself, not from what is in
// it, so the colors are set on the options.
/** Tabs on a white track with a dark glass lens. On a narrow screen the row scrolls. */
export function InkTabs<T extends string>({ label, options, value, onChange }: Props<T>) {
  return (
    // A row that scrolls clips what is in it: the padding is room for the lens in motion, which
    // is larger than the track and casts its shadow below. The margins take that room back.
    <div className="scroll-row -mx-2 -mt-4 -mb-11 flex px-5 pt-7 pb-14 md:-mx-4 md:px-8 lg:overflow-visible">
      <GlassTabs
        aria-label={label}
        size="lg"
        value={value}
        onValueChange={onChange}
        className="mx-auto bg-white shadow-[0_8px_30px_-10px_rgb(11_27_47/0.18),0_0_0_1px_rgb(11_27_47/0.05)] [&_[role=radio]]:text-slate! [&:not([data-glass-traveling])_[aria-checked=true]]:text-white!"
        highlightClassName="bg-ink"
        options={options.map((option) => ({
          value: option.value,
          label: <span className="font-medium">{option.label}</span>,
        }))}
      />
    </div>
  )
}
