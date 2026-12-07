// A record's facts: label and value rows in a detail sheet or card. A fact, the label over its value, is `PageProperty`.
// Missing values are `EmptyValue`; an empty optional field is `NoneText` ("No priority").

/**
 * One label and value, two columns, values left-aligned so a column of them reads down. The value is the record's own
 * detail, so it shows in full and wraps inside its column (`wrap-anywhere`), even a website, an email or an ID with no
 * spaces. The label is one line that ends in "…".
 */
export function DetailRow({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)] items-baseline gap-4 py-1">
      <dt className="truncate text-muted-foreground">{label}</dt>
      <dd className="min-w-0 wrap-anywhere">{children}</dd>
    </div>
  )
}

/** A block of `DetailRow`s. Inside a tab, the tab names the block, so the heading is optional. */
export function DetailSection({
  title,
  children,
}: {
  title?: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-1">
      {title && <h3 className="text-sm font-semibold">{title}</h3>}
      <dl className="text-sm">{children}</dl>
    </section>
  )
}
