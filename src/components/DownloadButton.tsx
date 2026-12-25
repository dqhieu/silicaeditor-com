import { GlassButton } from '@/components/liquid-glass'
import { site } from '@/content/site'

export function DownloadButton() {
  return (
    <GlassButton asChild size="lg" material="tinted" className="bg-neutral-900 text-white">
      <a href={site.download}>Download for Mac</a>
    </GlassButton>
  )
}
