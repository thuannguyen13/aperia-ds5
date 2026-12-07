import { useEffect } from "react"
import {
  Bar,
  BarChart,
  CHART_MARGIN,
  ChartContainer,
  ChartGrid,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  XAxis,
  YAxis,
  chartAxisProps,
  type ChartConfig,
} from "@/components/ui/chart"
import { Anatomy, AnatomyPart } from "../anatomy"
import { TitledCard } from "../recipes"

// The Anatomy drawing of the Charts page: a bar chart of created and won opportunities in a titled card, with the
// tooltip open on one month. The chart is the one the page's Composition builds, from the same parts (the
// `@/components/ui/chart` module is what the `aperia-ds5/chart` subpath publishes). Each part is marked in the order of
// PARTS.

const MONTHS = [
  { month: "Jun", created: 15, won: 5 },
  { month: "Jul", created: 13, won: 4 },
  { month: "Aug", created: 16, won: 4 },
  { month: "Sep", created: 12, won: 4 },
  { month: "Oct", created: 21, won: 5 },
  { month: "Nov", created: 17, won: 4 },
]

const CONFIG: ChartConfig = {
  created: { label: "Created", color: "var(--chart-1)" },
  won: { label: "Won", color: "var(--chart-2)" },
}

const axis = chartAxisProps()

/**
 * recharts dismisses an open tooltip on Escape, with a listener on the document. The drawing is a picture, so Escape
 * must not change it: the key is stopped before it reaches that listener, except while a dialog or menu is open.
 */
function useKeepTooltipOpen() {
  useEffect(() => {
    const keep = (event: KeyboardEvent) => {
      if (
        event.key === "Escape" &&
        !document.querySelector("[role=dialog], [role=menu]")
      )
        event.stopPropagation()
    }
    window.addEventListener("keydown", keep, true)
    return () => window.removeEventListener("keydown", keep, true)
  }, [])
}

function ChartDrawing() {
  useKeepTooltipOpen()
  return (
    <div className="w-[36rem] max-w-full">
      <TitledCard title="Opportunities by Month" description="94 created">
        <div className="px-4 pb-4">
          <ChartContainer config={CONFIG} className="h-64 w-full">
            <BarChart data={MONTHS} margin={CHART_MARGIN}>
              <ChartGrid />
              <XAxis dataKey="month" {...axis} />
              <YAxis allowDecimals={false} {...axis} />
              {/* Held open on the third month: the drawing has no pointer, and Escape cannot dismiss a tooltip that is `active`. */}
              <ChartTooltip
                active
                defaultIndex={2}
                content={
                  <ChartTooltipContent
                    indicator="dot"
                    className="min-w-44 [&_.justify-between]:gap-6"
                  />
                }
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="created" fill="var(--color-created)" radius={4} />
              <Bar dataKey="won" fill="var(--color-won)" radius={4} />
            </BarChart>
          </ChartContainer>
        </div>
      </TitledCard>
    </div>
  )
}

/** The chart's parts, numbered like the drawing's markers. */
const PARTS = [
  <AnatomyPart name="Card header">
    The top row of the card, with a title that names what the chart counts and
    by what, and a figure with the key number as text.
  </AnatomyPart>,
  <AnatomyPart name="Plot">
    The area that draws the data, as bars or lines in the chart colors in order.
  </AnatomyPart>,
  <AnatomyPart name="Grid" optional>
    Dashed lines across the plot, one at each value label.
  </AnatomyPart>,
  <AnatomyPart name="Axes">
    The labels along the plot, with values up the left side and periods or
    groups along the bottom.
  </AnatomyPart>,
  <AnatomyPart name="Legend" optional>
    A row under the plot that names each series beside its color.
  </AnatomyPart>,
  <AnatomyPart name="Tooltip">
    A small card over the plot that opens while someone points at a bar or a
    point.
  </AnatomyPart>,
]

export const chartsAnatomy = (
  <Anatomy
    readingOrder={false}
    readingOrderReason="The parts are layers drawn over one another, numbered from the plot out."
    legend={PARTS}
    targets={{
      1: { selector: "[data-slot=card-header]", side: "left" },
      2: { selector: ".recharts-bar-rectangle path", side: ["top", "right"] },
      3: { selector: ".recharts-cartesian-grid", side: "right" },
      // recharts draws the labels in a layer of their own, apart from the axis group, which measures 0 by 0.
      4: { selector: ".recharts-yAxis-tick-labels", side: "left" },
      5: { selector: ".recharts-legend-wrapper", side: "bottom" },
      6: { selector: ".recharts-tooltip-wrapper", side: "right" },
    }}
  >
    <ChartDrawing />
  </Anatomy>
)
