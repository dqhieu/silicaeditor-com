import { SegmentedControl, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { useState } from 'react'

import { GlassLens } from '@/components/liquid-glass'
import { Keys } from '@/components/ui/Keys'
import { inMode, SwapShots } from '@/components/ui/SwapShot'
import { presets, shortcuts, type PresetId } from '@/content/shortcuts'
import type { Shots } from '@/lib/shots'
import { useMedia } from '@/lib/use-media'

/** `at` is the part of the window to show where it is wider than its stage: its left, unless set. */
export type KeyboardView = { id: string; name: string; alt: string; shot: Shots; at?: 'start' | 'center' | 'end' }

type Props = { views: KeyboardView[]; settings: Shots }

const order: PresetId[] = ['silica', 'xcode', 'vscode']
const options = [
  ...order.map((id) => ({ id: id as PresetId | 'custom', name: presets.find((p) => p.id === id)!.name as string })),
  { id: 'custom' as const, name: 'Custom' },
]

// The stage has padding on its left only, so the gap on the right is part of these.
const places = {
  start: 'left-0',
  center: 'left-[min(0px,50%-368px)] sm:left-[min(0px,50%-442px)]',
  end: 'left-[min(0px,100%-736px)] sm:left-[min(0px,100%-884px)]',
}

export function KeyboardDemo({ views, settings }: Props) {
  const [viewId, setViewId] = useState(views[0]!.id)
  const [preset, setPreset] = useState<PresetId | 'custom'>('silica')
  // Rows as wide as a tablet's would swell past the frame. There the selection just moves.
  const tooWide = useMedia('(min-width: 480px) and (max-width: 1023px)')
  const view = views.find((v) => v.id === viewId)!
  const keysOf = (id: string) => shortcuts.find((s) => s.id === id)!.keys[preset === 'custom' ? 'silica' : preset]

  return (
    <div className="grid border-t border-line lg:grid-cols-[360px_minmax(0,1fr)]">
      <div className="border-line px-4 pt-5 pb-6 sm:px-6 lg:border-r">
        <SegmentedControl
          aria-label="Shortcuts"
          value={viewId}
          onValueChange={(next) => next !== null && setViewId(next)}
          orientation="vertical"
          data-glass-host=""
          // The lens is drawn to 16px past this box and swells past the rows, so the box is wider.
          className="relative isolate -mx-6 flex flex-col gap-1 px-6"
        >
          <GlassLens value={viewId} orientation="vertical" disabled={tooWide} />
          {views.map((item) => {
            const selected = item.id === viewId
            return (
              <SegmentedControlItem
                key={item.id}
                value={item.id}
                className={`relative flex h-11 w-full cursor-pointer items-center justify-between rounded-xl pr-2.5 pl-3 text-sm outline-none select-none focus-visible:ring-2 focus-visible:ring-primary ${
                  selected ? 'font-medium text-ink' : 'text-slate transition-colors hover:text-ink'
                }`}
              >
                {selected && (
                  <span
                    aria-hidden
                    data-glass-highlight=""
                    className="absolute inset-0 rounded-xl bg-[#ececec] dark:bg-[#333] [[data-glass-moving]_&]:opacity-0"
                  />
                )}
                <span className="relative z-20">{item.name}</span>
                <span className="relative z-20">
                  <Keys keys={keysOf(item.id)} />
                </span>
              </SegmentedControlItem>
            )
          })}
        </SegmentedControl>
        <p className="mt-6">
          <span className="paper-label">Presets</span>
        </p>
        <SegmentedControl
          aria-label="Keybind preset"
          value={preset}
          onValueChange={(next) => next !== null && setPreset(next as PresetId | 'custom')}
          className="mt-3 flex flex-wrap items-center gap-2"
        >
          {options.map((option) => (
            <SegmentedControlItem
              key={option.id}
              value={option.id}
              className={`cursor-pointer rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                option.id === preset ? 'bg-ink text-paper' : 'bg-mist text-slate hover:text-ink'
              }`}
            >
              {option.name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      <div className="relative isolate h-[340px] overflow-hidden pt-6 pl-4 max-lg:border-t max-lg:border-line sm:h-[440px] sm:pl-6 lg:h-[472px]">
        {/* Drawn by src/components/pixels/Stage.astro. */}
        <canvas data-stage="sea" className="pixels absolute inset-0 -z-10 size-full" aria-hidden />
        <SwapShots shots={view.shot} alt={view.alt} sizes="860px" className={`w-[720px] transition-[left] duration-300 ease-out motion-reduce:transition-none sm:w-[860px] ${places[view.at ?? 'start']}`} />
        {preset === 'custom' &&
          (['light', 'dark'] as const).map((mode) => (
            <img
              key={mode}
              loading="lazy"
              src={settings[mode].src}
              srcSet={settings[mode].srcSet}
              sizes="500px"
              width={settings[mode].width}
              height={settings[mode].height}
              alt="The Keybinds page of Silica's settings, where you can record a keybind for any command"
              className={`app-window appear absolute top-[14%] left-6 w-[320px] sm:left-14 sm:w-[500px] ${inMode[mode]}`}
            />
          ))}
      </div>
    </div>
  )
}
