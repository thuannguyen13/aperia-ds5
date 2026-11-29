import type { ReactNode } from "react"
import { cn } from "aperia-ds5/utils"

// Small drawings for the Options tables of the panels (Sheet, Drawer, Popover): a panel cannot render inside a table
// cell, so each value shows where its panel opens. They are diagrams of the page's words, not components.

type Side = "top" | "right" | "bottom" | "left"
type Align = "start" | "center" | "end"

function Screen({
  className,
  children,
}: {
  className?: string
  children?: ReactNode
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative inline-flex rounded-md bg-muted ring-[0.5px] ring-border",
        className
      )}
    >
      {children}
    </span>
  )
}

const PANEL = "rounded-sm bg-background shadow-sm ring-[0.5px] ring-border"
// A tooltip is a dark box.
const TIP = "rounded-sm bg-foreground"

const FLUSH: Record<Side, string> = {
  right: "inset-y-0 right-0 w-8 rounded-l-md rounded-r-none",
  left: "inset-y-0 left-0 w-8 rounded-r-md rounded-l-none",
  bottom: "inset-x-0 bottom-0 h-6 rounded-t-md rounded-b-none",
  top: "inset-x-0 top-0 h-6 rounded-b-md rounded-t-none",
}

const EDGE: Record<Side, string> = {
  right: "inset-y-1 right-1 w-7",
  left: "inset-y-1 left-1 w-7",
  bottom: "inset-x-1 bottom-1 h-5",
  top: "inset-x-1 top-1 h-5",
}

/** A screen with its panel against one edge, as a sheet or a drawer opens. A drawer's bottom edge has its handle. */
export function EdgeThumb({
  side,
  handle = false,
  flush = false,
}: {
  side: Side
  handle?: boolean
  /** The panel sits against its edge with no margin, as a drawer does. */
  flush?: boolean
}) {
  return (
    <Screen className="h-14 w-24">
      <span className={cn("absolute", PANEL, flush ? FLUSH[side] : EDGE[side])}>
        {handle && side === "bottom" && (
          <span className="absolute top-1 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-muted-foreground/40" />
        )}
      </span>
    </Screen>
  )
}

const BUTTON = "h-4 w-10 rounded-sm bg-primary"

/** A button and the panel that opens from it, lined up at its start, middle, or end. */
export function AlignThumb({ align }: { align: Align }) {
  return (
    <Screen
      className={cn(
        "h-16 w-40 flex-col gap-1 p-2",
        align === "start" && "items-start",
        align === "center" && "items-center",
        align === "end" && "items-end"
      )}
    >
      <span className={BUTTON} />
      <span className={cn("h-6 w-20", PANEL)} />
    </Screen>
  )
}

/** A button and the panel that opens on one side of it. */
export function PopoverSideThumb({
  side,
  dark = false,
}: {
  side: Side
  /** Draws the panel as a tooltip's dark box. */
  dark?: boolean
}) {
  return (
    <Screen
      className={cn(
        "h-20 w-40 items-center justify-center gap-1 p-2",
        side === "bottom" && "flex-col",
        side === "top" && "flex-col-reverse",
        side === "right" && "flex-row",
        side === "left" && "flex-row-reverse"
      )}
    >
      <span className={BUTTON} />
      <span className={cn("h-6 w-16", dark ? TIP : PANEL)} />
    </Screen>
  )
}
