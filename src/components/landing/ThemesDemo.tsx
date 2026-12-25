import { useState } from 'react'

import { InkTabs } from '@/components/ui/InkTabs'
import { SwapShot } from '@/components/ui/SwapShot'
import type { Shot } from '@/lib/shots'

export type ThemeView = { id: string; name: string; light: Shot; dark: Shot }

function Label({ name, dark = false }: { name: string; dark?: boolean }) {
  return (
    <p
      className={`absolute z-10 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-medium whitespace-nowrap shadow-lg ${
        dark ? 'right-5 bottom-full mb-3 bg-night text-white max-lg:right-auto max-lg:left-3' : 'bottom-full left-0 mb-3 bg-white text-night'
      }`}
    >
      <span
        aria-hidden
        className="size-3.5 rounded-full"
        style={{ background: dark ? 'linear-gradient(90deg,#dfe8f8 50%,#5f7fc4 50%)' : 'linear-gradient(90deg,#33508f 50%,#c9d8f3 50%)' }}
      />
      {name} · {dark ? 'Dark' : 'Light'}
    </p>
  )
}

export function ThemesDemo({ themes, start }: { themes: ThemeView[]; start: string }) {
  const [id, setId] = useState(start)
  const theme = themes.find((t) => t.id === id)!
  return (
    <>
      <InkTabs label="Theme" options={themes.map((t) => ({ value: t.id, label: t.name }))} value={id} onChange={setId} />
      <div className="panel panel-aurora mt-8 h-[500px] md:h-[600px] lg:h-[640px]">
        <div className="absolute top-[64px] left-5 w-[760px] md:left-10 md:w-[860px] lg:left-[68px] lg:w-[min(1020px,72%)]">
          <Label name={theme.name} />
          <SwapShot
            shot={theme.light}
            alt={`Swift code in Silica with the light ${theme.name} theme`}
            sizes="(min-width: 1024px) 1020px, 860px"
            className="w-full"
          />
        </div>
        <div className="absolute top-[210px] left-14 w-[760px] md:left-28 md:w-[860px] lg:top-[144px] lg:left-[36%] lg:w-[1040px]">
          {/* The label's box ends where the frame does, not where the window would. */}
          <div className="absolute bottom-full left-0 lg:w-[calc(64vw-60px)] lg:max-w-[980px]">
            <Label name={theme.name} dark />
          </div>
          <SwapShot
            shot={theme.dark}
            alt={`The same code with the dark ${theme.name} theme`}
            sizes="(min-width: 1024px) 1040px, 860px"
            className="w-full"
          />
        </div>
      </div>
    </>
  )
}
