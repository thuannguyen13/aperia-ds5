import { useLayoutEffect, useRef, useState, type ReactNode } from "react"

// The Value column of an Options table, for pages whose values live in the library's own classes and variables: the
// browser reads the value from a probe, so a page never writes a gap, a size, or a time.

export const px = (value: string) =>
  `${Math.round(parseFloat(value) * 100) / 100}px`

export type Read = (style: CSSStyleDeclaration) => string

/**
 * What the browser reads from the element marked `data-measure` in the probe, a copy of the sample laid out out of
 * sight, printed as the Value cell.
 */
export function Reading({
  read,
  children,
}: {
  read: Read
  children: ReactNode
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState("")
  useLayoutEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>("[data-measure]")
    if (el) setValue(read(getComputedStyle(el)))
  }, [read])
  return (
    <>
      <span
        ref={ref}
        aria-hidden
        className="pointer-events-none relative block h-0 w-0 overflow-hidden"
      >
        <span className="invisible absolute top-0 left-0 block">
          {children}
        </span>
      </span>
      <code className="font-mono text-xs whitespace-nowrap text-muted-foreground tabular-nums">
        {value}
      </code>
    </>
  )
}
