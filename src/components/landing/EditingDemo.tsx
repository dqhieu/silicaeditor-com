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
      <div className="panel panel-details mt-8 h-[480px] md:h-[640px] lg:h-[760px]">
        <div className="flex min-h-[116px] flex-col items-center justify-center gap-3 px-6 pt-6 text-center md:min-h-[104px] md:flex-row md:gap-5">
          <p className="max-w-[460px] text-[15px] leading-snug text-balance text-ink/80">{view.text}</p>
          {view.keys && <Keys keys={view.keys} />}
        </div>
        <SwapShots
          shots={view.shot}
          alt={view.alt}
          sizes="(min-width: 1024px) 1080px, (min-width: 768px) 900px, 760px"
          className="ml-5 w-[760px] md:ml-12 md:w-[900px] lg:mx-auto lg:w-[min(1080px,calc(100%-128px))]"
        />
      </div>
    </>
  )
}
