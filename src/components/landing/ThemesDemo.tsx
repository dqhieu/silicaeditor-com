import { useState } from 'react'

import { InkTabs } from '@/components/ui/InkTabs'
import { SwapShot } from '@/components/ui/SwapShot'
import type { Shot } from '@/lib/shots'

export type ThemeView = { id: string; name: string; light: Shot; dark: Shot }

function Label({ name, dark = false }: { name: string; dark?: boolean }) {
  return (
    <p className="absolute bottom-full left-0 mb-2.5 rounded-sm bg-paper px-2 py-1 font-mono text-xs whitespace-nowrap text-slate shadow-[0_0_0_1px_var(--color-line)]">
      {name} · {dark ? 'Dark' : 'Light'}
    </p>
  )
}

export function ThemesDemo({ themes, start }: { themes: ThemeView[]; start: string }) {
  const [id, setId] = useState(start)
  const theme = themes.find((t) => t.id === id)!
  return (
    <>
      <InkTabs label="Theme" size="md" options={themes.map((t) => ({ value: t.id, label: t.name }))} value={id} onChange={setId} />
      <div className="relative isolate h-[440px] overflow-hidden border-y border-line sm:h-[580px]">
        {/* Drawn by src/components/pixels/Stage.astro. */}
        <canvas data-stage="both" className="pixels absolute inset-0 -z-10 size-full" aria-hidden />
        <div className="absolute top-14 left-4 w-[600px] sm:left-6 sm:w-[700px]">
          <Label name={theme.name} />
          <SwapShot shot={theme.light} alt={`Swift code in Silica with the light ${theme.name} theme`} sizes="700px" className="w-full" />
        </div>
        <div className="absolute top-[180px] left-16 w-[600px] sm:top-[190px] sm:left-[34%] sm:w-[760px]">
          <Label name={theme.name} dark />
          <SwapShot shot={theme.dark} alt={`The same code with the dark ${theme.name} theme`} sizes="760px" className="w-full" />
        </div>
      </div>
    </>
  )
}
