/** Key caps, such as ⇧ ⌘ F. */
export function Keys({ keys }: { keys: string[] }) {
  return (
    <span className="inline-flex gap-1.5">
      {keys.map((key) => (
        <kbd
          key={key}
          className="inline-flex h-7 min-w-7 items-center justify-center rounded-lg border border-line bg-white px-1.5 font-sans text-[13px] font-normal text-ink"
        >
          {key}
        </kbd>
      ))}
    </span>
  )
}
