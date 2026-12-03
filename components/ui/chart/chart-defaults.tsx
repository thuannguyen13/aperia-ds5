"use client"

// House chart chrome. It lives beside chart.tsx rather than inside it because chart.tsx
// is refreshed with `npx shadcn@latest add chart --overwrite` and diffed, which would
// clobber anything added there.

import * as React from "react"
import * as RechartsPrimitive from "recharts"

import { cn } from "@/lib/utils"
import { ChartTooltip, ChartTooltipContent } from "./chart"

/** Axis chrome: no axis line, no tick marks, 8px between the plot and its labels. */
const CHART_AXIS = { tickLine: false, axisLine: false, tickMargin: 8 } as const

/**
 * Left stays 0 because <YAxis> takes the width of its labels (`chartAxisProps`); the gap it needs is not margin.
 * Bottom stays 0 because tickMargin already holds the x labels off the plot.
 */
const CHART_MARGIN = { top: 4, right: 8, bottom: 0, left: 0 } as const

/** The dashed grid, horizontal by default. */
function ChartGrid({
  vertical = false,
}: {
  /** Draws the lines top to bottom instead, for a chart whose bars run left to right. */
  vertical?: boolean
}) {
  return (
    <RechartsPrimitive.CartesianGrid
      vertical={vertical}
      horizontal={!vertical}
      strokeDasharray="3 3"
    />
  )
}

// The row is justify-between, so without a wider min-w the label and its value nearly
// touch at the default min-w-32.
const TOOLTIP_SPACING = "min-w-44 [&_.justify-between]:gap-6"

/** ChartTooltip carrying the house spacing. Takes whatever ChartTooltipContent takes. */
function ChartTip({
  className,
  indicator = "dot",
  ...props
}: React.ComponentProps<typeof ChartTooltipContent> & {
  // Aperia: written out, so the docs read their types.
  /** The mark beside each value: a dot, a line, or a dashed line. */
  indicator?: "dot" | "line" | "dashed"
  /** Leaves out the label above the values, as in a pie or a single bar. */
  hideLabel?: boolean
  /** The key whose value names each row, instead of the series' own key. */
  nameKey?: string
}) {
  return (
    <ChartTooltip
      content={
        <ChartTooltipContent
          indicator={indicator}
          className={cn(TOOLTIP_SPACING, className)}
          {...props}
        />
      }
    />
  )
}

/**
 * CHART_AXIS plus the tick density a width allows; spread onto every axis. Recharts
 * measures label collisions in pixels, so a 390px axis has room for two or three dates,
 * not eight. Pass `narrow` from whatever measures the chart's width.
 */
function chartAxisProps(narrow = false) {
  return {
    ...CHART_AXIS,
    tick: { fontSize: narrow ? 10 : 11 },
    // preserveStartEnd keeps the first and last label whatever else drops, so a narrow
    // axis still says what range it covers. Never interval={0}, which forces every label
    // and switches collision handling off entirely.
    interval: "preserveStartEnd" as const,
    minTickGap: narrow ? 24 : 8,
    // Aperia: a y-axis is as wide as its widest label, so the plot starts right after the labels and the labels start on
    // the card's content edge; recharts reserves a fixed 60px otherwise. An x-axis ignores it.
    width: "auto" as const,
  }
}

export { CHART_AXIS, CHART_MARGIN, ChartGrid, ChartTip, chartAxisProps }
