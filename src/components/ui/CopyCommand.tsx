import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass'
import { Icon } from './icons'

/** A shell command with a button that copies it. */
export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }
  return (
    <div className="inline-flex max-w-full items-center gap-3 rounded-full border border-line bg-white py-1.5 pr-1.5 pl-4 shadow-[0_6px_20px_-8px_rgb(11_27_47/0.18)]">
      <code className="scroll-row font-mono text-[13px] whitespace-nowrap max-sm:text-[11.5px]">
        <span className="text-faint select-none">$ </span>
        {command}
      </code>
      <GlassButton
        size="sm"
        className="w-8 px-0! text-ink"
        icon={<Icon name={copied ? 'tick' : 'copy'} />}
        aria-label={copied ? 'Copied' : 'Copy the command'}
        onClick={copy}
      />
      <span role="status" className="sr-only">
        {copied ? 'Copied' : ''}
      </span>
    </div>
  )
}
