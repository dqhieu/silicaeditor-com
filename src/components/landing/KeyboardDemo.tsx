import { SegmentedControl, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { useState, type ReactNode } from 'react'

import { GlassLens } from '@/components/liquid-glass'
import { Keys } from '@/components/ui/Keys'
import { inMode, SwapShots } from '@/components/ui/SwapShot'
import { presets, shortcuts, type PresetId } from '@/content/shortcuts'
import type { Shots } from '@/lib/shots'
import { useMedia } from '@/lib/use-media'

export type KeyboardView = { id: string; name: string; alt: string; shot: Shots }

type Props = { views: KeyboardView[]; settings: Shots; children?: ReactNode }

const order: PresetId[] = ['silica', 'xcode', 'vscode']
const options = [
  ...order.map((id) => ({ id: id as PresetId | 'custom', name: presets.find((p) => p.id === id)!.name as string })),
  { id: 'custom' as const, name: 'Custom' },
]

export function KeyboardDemo({ views, settings, children }: Props) {
  const [viewId, setViewId] = useState(views[0]!.id)
  const [preset, setPreset] = useState<PresetId | 'custom'>('silica')
  // Rows as wide as a tablet's would swell past the panel, which clips them. There the selection just moves.
  const tooWide = useMedia('(min-width: 768px) and (max-width: 1023px)')
  const view = views.find((v) => v.id === viewId)!
  const keysOf = (id: string) => shortcuts.find((s) => s.id === id)!.keys[preset === 'custom' ? 'silica' : preset]

  return (
    <div className="panel panel-keys lg:min-h-[800px]">
      <div className="px-6 pt-10 md:px-8 md:pt-14 lg:w-[432px] lg:pt-20 lg:pr-0 lg:pl-[72px]">
        {children}
        <SegmentedControl
          aria-label="Shortcuts"
          value={viewId}
          onValueChange={(next) => next !== null && setViewId(next)}
          orientation="vertical"
          data-glass-host=""
          // The lens is drawn to 16px past this box and swells past the rows, so the box is wider.
          className="relative isolate -mx-6 mt-8 flex flex-col gap-2 px-6 lg:-mx-12 lg:px-12"
        >
          <GlassLens value={viewId} orientation="vertical" disabled={tooWide} />
          {views.map((item, index) => {
            const selected = item.id === viewId
            return (
              <SegmentedControlItem
                key={item.id}
                value={item.id}
                className={`relative flex h-[52px] w-full cursor-pointer items-center justify-between rounded-2xl border border-rim bg-white/35 dark:bg-white/6 pr-3 pl-4 text-[15px] outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] ${
                  selected ? 'font-medium text-ink' : 'text-slate hover:bg-white/60'
                } ${index > 2 ? 'max-lg:hidden' : ''}`}
              >
                {selected && (
                  <span
                    aria-hidden
                    data-glass-highlight=""
                    className="absolute inset-0 rounded-2xl bg-white dark:bg-[#424d6b] [[data-glass-moving]_&]:opacity-0"
                  />
                )}
                <span className="relative z-20">{item.name}</span>
                {/* The lens draws the letters but not the caps around them: those fade in once it has landed. */}
                <span
                  className={`relative z-20 [&_kbd]:transition-colors [&_kbd]:duration-300 ${selected ? '[[data-glass-moving]_&]:[&_kbd]:border-transparent' : ''}`}
                >
                  <Keys keys={keysOf(item.id)} />
                </span>
              </SegmentedControlItem>
            )
          })}
        </SegmentedControl>
        <SegmentedControl
          aria-label="Keybind preset"
          value={preset}
          onValueChange={(next) => next !== null && setPreset(next as PresetId | 'custom')}
          className="mt-6 flex flex-wrap items-center gap-2 text-sm"
        >
          <span className="mr-1 text-[13px] text-slate">Presets</span>
          {options.map((option) => (
            <SegmentedControlItem
              key={option.id}
              value={option.id}
              className={`cursor-pointer rounded-full border px-3 py-1 text-[13px] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] ${
                option.id === preset ? 'border-ink bg-ink text-paper' : 'border-transparent bg-card text-ink hover:bg-card/70'
              } ${option.id === 'custom' && preset !== 'custom' ? 'border-dashed border-slate/60! bg-transparent' : ''}`}
            >
              {option.name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      <div className="relative mt-10 h-[380px] pl-5 md:h-[440px] md:pl-8 lg:absolute lg:top-[88px] lg:left-[484px] lg:mt-0 lg:h-auto lg:pl-0">
        <SwapShots
          shots={view.shot}
          alt={view.alt}
          sizes="(min-width: 1024px) 1040px, 860px"
          className="w-[760px] md:w-[860px] lg:w-[1040px]"
        />
        {preset === 'custom' &&
          (['light', 'dark'] as const).map((mode) => (
            <img
              key={mode}
              loading="lazy"
              src={settings[mode].src}
              srcSet={settings[mode].srcSet}
              sizes="600px"
              width={settings[mode].width}
              height={settings[mode].height}
              alt="The Keybinds page of Silica's settings, where you can record a keybind for any command"
              className={`app-window appear absolute top-[8%] left-10 w-[330px] md:left-24 md:w-[520px] lg:left-20 lg:w-[620px] ${inMode[mode]}`}
            />
          ))}
      </div>
    </div>
  )
}
