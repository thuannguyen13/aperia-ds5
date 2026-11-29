import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { PlusIcon, XIcon } from "lucide-react"
import { Button, Input } from "aperia-ds5"
import { cn } from "@/lib/utils"
import { DoDont, LiveOptions } from "../blocks"

// Live cells for the Options tables of Spacing and Sizes, keyed by each table's ### heading. Every sample prints what the
// browser reads from it, so the page never writes a gap, a height, or a width.

const px = (value: string) => `${Math.round(parseFloat(value) * 100) / 100}px`

/** A sample beside the value the browser reads from the element marked `data-measure` inside it. */
function Measured({
  read,
  children,
}: {
  read: (style: CSSStyleDeclaration) => string
  children: ReactNode
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState("")
  useLayoutEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>("[data-measure]")
    if (el) setValue(read(getComputedStyle(el)))
  }, [read])
  return (
    <span ref={ref} className="flex items-center gap-3">
      {children}
      <code className="font-mono text-xs whitespace-nowrap text-muted-foreground tabular-nums">
        {value}
      </code>
    </span>
  )
}

const gap = (s: CSSStyleDeclaration) => px(s.columnGap)
const height = (s: CSSStyleDeclaration) => px(s.height)
const width = (s: CSSStyleDeclaration) => px(s.width)

/** Two blocks with one step between them. */
function Step({ className }: { className: string }) {
  return (
    <Measured read={gap}>
      <span data-measure className={cn("flex", className)}>
        <span className="size-5 rounded-sm bg-primary/30" />
        <span className="size-5 rounded-sm bg-primary/30" />
      </span>
    </Measured>
  )
}

const spacingSteps = (
  <LiveOptions
    items={{
      "gap-0.5": <Step className="gap-0.5" />,
      "gap-1": <Step className="gap-1" />,
      "gap-1.5": <Step className="gap-1.5" />,
      "gap-2": <Step className="gap-2" />,
      "gap-2.5": <Step className="gap-2.5" />,
      "gap-3": <Step className="gap-3" />,
      "gap-4": <Step className="gap-4" />,
      "gap-5": <Step className="gap-5" />,
      "gap-6 and up": <Step className="gap-6" />,
    }}
  />
)

const controlHeights = (
  <LiveOptions
    items={{
      "h-6": (
        <Measured read={height}>
          <Button data-measure size="xs" variant="outline" tabIndex={-1}>
            Show More
          </Button>
        </Measured>
      ),
      "h-7": (
        <Measured read={height}>
          <Button data-measure size="sm" variant="outline" tabIndex={-1}>
            <PlusIcon />
            Add Filter
          </Button>
        </Measured>
      ),
      "h-8": (
        <Measured read={height}>
          <span className="flex gap-2">
            <Input
              data-measure
              aria-label="Search"
              placeholder="Search"
              className="w-28"
              tabIndex={-1}
            />
            <Button
              variant="outline"
              size="icon"
              aria-label="Clear"
              tabIndex={-1}
            >
              <XIcon />
            </Button>
          </span>
        </Measured>
      ),
      "h-9": (
        <Measured read={height}>
          <Button data-measure size="lg" tabIndex={-1}>
            Sign In
          </Button>
        </Measured>
      ),
    }}
  />
)

/** A popover width, read from an empty box of that width laid out out of sight. */
function Width({ className }: { className: string }) {
  return (
    <Measured read={width}>
      <span className="relative block h-0 w-0 overflow-hidden">
        <span data-measure className={cn("absolute block h-px", className)} />
      </span>
    </Measured>
  )
}

const popoverWidths = (
  <LiveOptions
    items={{
      "w-popover-sm": <Width className="w-popover-sm" />,
      "w-popover-lg": <Width className="w-popover-lg" />,
    }}
  />
)

export const spacingAndSizesOptions = {
  "Spacing steps": spacingSteps,
  "Control heights": controlHeights,
  "Popover widths": popoverWidths,
}

/** A page's sections at one step apart (good), or with the last pushed away by a margin of its own (bad). */
function Sections({ good }: { good: boolean }) {
  return (
    <div className="flex w-56 flex-col gap-5 rounded-lg bg-background p-3 ring-[0.5px] ring-border">
      <span className="text-base font-semibold">Prospects</span>
      <div className="grid grid-cols-2 gap-4">
        <span className="h-10 surface" />
        <span className="h-10 surface" />
      </div>
      <span className={cn("h-16 surface", !good && "mt-6")} />
    </div>
  )
}

export const spacingRuleExamples = {
  "Stay on the scale": (
    <DoDont good={<Sections good />} bad={<Sections good={false} />} />
  ),
}
