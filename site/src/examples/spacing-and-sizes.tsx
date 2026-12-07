import { cn } from "@/lib/utils"
import { DoDont, LiveOptions } from "../blocks"
import { px, Reading, type Read } from "./measured"

// Live cells for the Options tables of Spacing and Sizes, keyed by each row's token. Each table draws its Value
// column from what the browser reads off a probe of the same class or component, so the page never writes a gap or a
// padding.

const gap: Read = (s) => px(s.columnGap)
const inset: Read = (s) => px(s.paddingLeft)
const width: Read = (s) => px(s.width)

/** The grid's base step, read from a box one step wide, and a strip of 4px squares that shows the grid. */
const grid = (
  <LiveOptions
    values={{
      "--spacing": (
        <Reading read={width}>
          <span data-measure className="block w-1" />
        </Reading>
      ),
    }}
    items={{
      "--spacing": (
        <span
          aria-hidden
          className="block h-6 w-24 rounded-sm ring-[0.5px] ring-border"
          style={{
            backgroundImage:
              "linear-gradient(to right, color-mix(in oklab, var(--primary) 25%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--primary) 25%, transparent) 1px, transparent 1px)",
            backgroundSize: "calc(var(--spacing)) calc(var(--spacing))",
          }}
        />
      ),
    }}
  />
)

/** Two blocks with one step between them. */
function Blocks({ className, measure }: { className: string; measure?: true }) {
  return (
    <span data-measure={measure} className={cn("flex", className)}>
      <span className="size-5 rounded-sm bg-primary/30" />
      <span className="size-5 rounded-sm bg-primary/30" />
    </span>
  )
}

const STEPS: [string, string][] = [
  ["gap-0.5", "gap-0.5"],
  ["gap-1", "gap-1"],
  ["gap-1.5", "gap-1.5"],
  ["gap-2", "gap-2"],
  ["gap-2.5", "gap-2.5"],
  ["gap-3", "gap-3"],
  ["gap-4", "gap-4"],
  ["gap-5", "gap-5"],
  ["gap-6", "gap-6"],
]

const spacingSteps = (
  <LiveOptions
    values={{
      ...Object.fromEntries(
        STEPS.map(([name, c]) => [
          name,
          <Reading read={gap}>
            <Blocks measure className={c} />
          </Reading>,
        ])
      ),
    }}
    items={{
      ...Object.fromEntries(
        STEPS.map(([name, c]) => [name, <Blocks className={c} />])
      ),
    }}
  />
)

/** A box with one inset, holding a block that shows how far in its content sits. */
function Inset({ className }: { className: string }) {
  return (
    <span className={cn("block surface", className)}>
      <span className="block h-4 w-10 rounded-sm bg-primary/30" />
    </span>
  )
}

const INSETS: [string, string][] = [
  ["p-5", "p-5"],
  ["p-4", "p-4"],
  ["p-3", "p-3"],
  ["p-1", "p-1"],
]

const insets = (
  <LiveOptions
    values={Object.fromEntries(
      INSETS.map(([name, c]) => [
        name,
        <Reading read={inset}>
          <span data-measure className={cn("block", c)} />
        </Reading>,
      ])
    )}
    items={Object.fromEntries(
      INSETS.map(([name, c]) => [name, <Inset className={c} />])
    )}
  />
)

export const spacingAndSizesOptions = {
  Grid: grid,
  "Spacing steps": spacingSteps,
  Padding: insets,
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
  "Stay on the grid": (
    <DoDont good={<Sections good />} bad={<Sections good={false} />} />
  ),
}
