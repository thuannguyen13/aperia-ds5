"use client"

import * as React from "react"
import { cva } from "class-variance-authority"
import { Tabs as TabsPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root> & {
  // Aperia: Radix's own props, written out so the props table can describe them.
  /** The `value` of the tab that is selected, for tabs the app controls. */
  value?: string
  /** The `value` of the tab that starts selected, for tabs that keep their own state. */
  defaultValue?: string
  /** Called with the `value` of the tab users select. */
  onValueChange?: (value: string) => void
  /** Whether the tabs run in a row or in a column. */
  orientation?: "horizontal" | "vertical"
}) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn(
        "group/tabs flex gap-2 data-horizontal:flex-col",
        className
      )}
      {...props}
    />
  )
}

// Aperia: on a touch screen (`pointer: coarse`) each tab is 36 tall, flush, and the track grows around them; the mouse keeps
// the 32 track. A row wider than its container fills it and no more, and its tabs scroll sideways inside it, with no
// scrollbar (owner, 2026-12-07); the selected tab scrolls into view (`showInRow`). The line's underline sits inside the
// row, 3 under its tabs, so the row has nothing to scroll up or down.
const tabsListVariants = cva(
  "group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-horizontal/tabs:max-w-full group-data-horizontal/tabs:justify-start group-data-horizontal/tabs:overflow-x-auto group-data-horizontal/tabs:overscroll-x-contain group-data-horizontal/tabs:[scrollbar-width:none] group-data-horizontal/tabs:h-8 pointer-coarse:group-data-horizontal/tabs:h-auto group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none",
  {
    variants: {
      variant: {
        default: "bg-muted",
        line: "gap-1 bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function TabsList({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> & {
  // Aperia: written out so the props table can describe it.
  /** `"line"` marks the selected tab with an underline in place of a fill. */
  variant?: "default" | "line"
}) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  )
}

/** Scrolls a row of tabs, and only the row, so the tab shows whole in it. */
function showInRow(tab: HTMLElement) {
  const row = tab.closest<HTMLElement>("[data-slot=tabs-list]")
  if (!row || row.scrollWidth <= row.clientWidth) return
  const box = tab.getBoundingClientRect()
  const edges = row.getBoundingClientRect()
  if (box.left < edges.left) row.scrollLeft -= edges.left - box.left + 3
  else if (box.right > edges.right) row.scrollLeft += box.right - edges.right + 3
}

function TabsTrigger({
  className,
  ref,
  onFocus,
  onClick,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger> & {
  // Aperia: Radix's own props, written out so the props table can describe them.
  /** Names the tab, and its `TabsContent` has the same `value`. */
  value: string
  /** Stops users from selecting the tab. */
  disabled?: boolean
}) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      // Aperia: the selected tab shows whole in a row that scrolls: when the page opens, and as a click or the keys
      // select it. The row scrolls, never the page.
      ref={(tab: HTMLButtonElement | null) => {
        // Again once the font has loaded, since it widens the tabs.
        if (tab?.dataset.state === "active") {
          showInRow(tab)
          document.fonts?.ready.then(() => tab.isConnected && showInRow(tab))
        }
        if (typeof ref === "function") return ref(tab)
        if (ref) ref.current = tab
      }}
      onFocus={(event) => {
        showInRow(event.currentTarget)
        onFocus?.(event)
      }}
      onClick={(event) => {
        showInRow(event.currentTarget)
        onClick?.(event)
      }}
      className={cn(
        "relative inline-flex shrink-0 h-[calc(100%-1px)] pointer-coarse:min-h-9 flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 dark:text-muted-foreground dark:hover:text-foreground group-data-[variant=default]/tabs-list:data-active:shadow-sm group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent",
        "data-active:bg-control data-active:text-foreground data-active:shadow-sm data-active:ring-[0.5px] data-active:ring-input group-data-[variant=line]/tabs-list:data-active:shadow-none group-data-[variant=line]/tabs-list:data-active:ring-0",
        "group-data-[variant=default]/tabs-list:after:hidden after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-3px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 text-sm outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
