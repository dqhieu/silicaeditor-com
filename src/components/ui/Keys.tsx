/** Key caps, such as ⇧ ⌘ F. */
export function Keys({ keys }: { keys: string[] }) {
  return (
    <span className="inline-flex gap-1.5">
      {keys.map((name) => (
        <kbd key={name} className="key h-6 min-w-6 px-1.5 font-sans text-xs font-normal">
          {name}
        </kbd>
      ))}
    </span>
  )
}
