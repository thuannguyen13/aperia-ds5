import { useLayoutEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { LiveOptions } from "../blocks"

// The Screen Sizes page's Options: the three screen sizes, each with its live window widths and a small drawing.
// The regions' drawing is the page's Anatomy, in screen-sizes-anatomy.tsx.

// ─── Options: the three screen sizes ───────────────────────────────────────

/** A breakpoint's width in pixels, read from the theme the browser runs, so the page never writes it. */
function useBreakpoints() {
  const ref = useRef<HTMLSpanElement>(null)
  const [widths, setWidths] = useState<{ sm: number; lg: number } | null>(null)
  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const style = getComputedStyle(element)
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
    const read = (name: string) => {
      const value = style.getPropertyValue(name).trim()
      return value.endsWith("rem") ? parseFloat(value) * rem : parseFloat(value)
    }
    setWidths({ sm: read("--breakpoint-sm"), lg: read("--breakpoint-lg") })
  }, [])
  return { ref, widths }
}

/** The Value column: the window widths each size covers, as the browser reads the breakpoints. */
function Range({ size }: { size: "Phone" | "Tablet" | "Desktop" }) {
  const { ref, widths } = useBreakpoints()
  const text = widths
    ? {
        Phone: `< ${widths.sm}px`,
        Tablet: `${widths.sm}px to ${widths.lg - 1}px`,
        Desktop: `${widths.lg}px and up`,
      }[size]
    : ""
  return (
    <>
      <span ref={ref} hidden className="w-(--breakpoint-sm)" />
      <code className="font-mono text-xs whitespace-nowrap text-muted-foreground tabular-nums">
        {text}
      </code>
    </>
  )
}

/** A screen at one size, drawn small: a window wider the larger the size, its sidebar (a rail) from the tablet up. */
function SizeDrawing({ size }: { size: "Phone" | "Tablet" | "Desktop" }) {
  const wide = size === "Desktop"
  return (
    <span
      className={cn(
        "flex h-14 overflow-hidden rounded-md bg-background ring-[0.5px] ring-border",
        { Phone: "w-10", Tablet: "w-24", Desktop: "w-40" }[size]
      )}
    >
      {size !== "Phone" && <span className="w-3 shrink-0 bg-muted" />}
      <span className="flex min-w-0 flex-1 flex-col gap-1 p-1.5">
        <span className="h-1.5 w-1/2 rounded-full bg-muted" />
        <span className={cn("grid gap-1", wide && "grid-cols-[3fr_1fr]")}>
          <span className="h-4 rounded-sm bg-muted" />
          {wide && <span className="h-4 rounded-sm bg-muted" />}
        </span>
        {!wide && <span className="h-4 rounded-sm bg-muted" />}
      </span>
    </span>
  )
}

const SIZES = ["Phone", "Tablet", "Desktop"] as const

export const screenSizesExamples = {
  "Screen sizes": (
    <LiveOptions
      values={Object.fromEntries(
        SIZES.map((size) => [size, <Range size={size} />])
      )}
      items={Object.fromEntries(
        SIZES.map((size) => [size, <SizeDrawing size={size} />])
      )}
    />
  ),
}
