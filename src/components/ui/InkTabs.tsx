import type { ReactNode } from 'react'

import { GlassTabs } from '@/components/liquid-glass'

type Props<T extends string> = {
  label: string
  options: readonly { value: T; label: ReactNode }[]
  value: T
  onChange: (value: T) => void
}

/** Tabs on a white track with a dark glass lens. On a narrow screen the row scrolls. */
export function InkTabs<T extends string>({ label, options, value, onChange }: Props<T>) {
  return (
    // The padding leaves room for the lens and the shadow, which are larger than the track.
    <div className="scroll-row -mx-2 -my-4 flex px-4 py-7 md:-mx-4 md:px-8">
      <GlassTabs
        aria-label={label}
        size="lg"
        value={value}
        onValueChange={onChange}
        className="mx-auto bg-white shadow-[0_8px_30px_-10px_rgb(11_27_47/0.18),0_0_0_1px_rgb(11_27_47/0.05)]"
        highlightClassName="bg-ink"
        options={options.map((option) => ({
          value: option.value,
          label: (
            <span
              className={`font-medium ${option.value === value ? 'text-white' : 'text-slate'}`}
            >
              {option.label}
            </span>
          ),
        }))}
      />
    </div>
  )
}
