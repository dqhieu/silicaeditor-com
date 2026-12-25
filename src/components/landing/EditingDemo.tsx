import { useState } from 'react'

import { InkTabs } from '@/components/ui/InkTabs'
import { Keys } from '@/components/ui/Keys'
import { SwapShots } from '@/components/ui/SwapShot'
import type { Shots } from '@/lib/shots'

export type EditingView = { id: string; name: string; text: string; keys?: string[]; alt: string; shot: Shots }

export function EditingDemo({ views }: { views: EditingView[] }) {
  const [id, setId] = useState(views[0]!.id)
  const view = views.find((v) => v.id === id)!
  return (
    <>
      <InkTabs label="Editing features" options={views.map((v) => ({ value: v.id, label: v.name }))} value={id} onChange={setId} />
      <div className="flex min-h-[72px] items-center justify-between gap-5 px-4 pb-5 sm:min-h-[60px] sm:px-6">
        <p className="lead max-w-[640px] text-pretty">{view.text}</p>
        {view.keys && <Keys keys={view.keys} />}
      </div>
      <div className="relative isolate overflow-hidden border-t border-b border-line px-4 py-6 sm:px-6 sm:py-10">
        {/* Drawn by src/components/pixels/Stage.astro. */}
        <canvas data-stage="dusk" className="pixels absolute inset-0 -z-10 size-full" aria-hidden />
        <SwapShots
          shots={view.shot}
          alt={view.alt}
          sizes="(min-width: 960px) 912px, (min-width: 640px) 95vw, 640px"
          className="w-full max-sm:w-[640px]"
        />
      </div>
    </>
  )
}
