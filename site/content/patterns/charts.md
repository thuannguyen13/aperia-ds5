# Charts

Charts show how numbers change over time or compare across groups.

## When to use

- A count, an amount, or a rate over time or per group, such as Opportunities by Month or Win Rate by Month.

## When not to use

- One number takes a tile. See the tile rules on [Card](../components/card.md).
- Exact figures to read, sort, or copy take a [table](../components/table.md).

## Principles

- **A chart answers one question.** Its title names what it counts and by what, such as "Opportunities by Month", so users know what they are reading.
- **Details come when users ask.** Pointing at a bar or a point shows its period and each series' value, so the chart stays clean until users need the numbers.

## The app decides

- The chart colors. See [Color](../foundations/color.md).
- Which key figure the card's header shows.

## Options

### Forms

| Form | What tells it apart | For |
|---|---|---|
| Bar | Bars side by side, one for each series | A count or an amount per period or per group, such as Opportunities by Month |
| Stacked bar | The series stacked in one bar | The parts of a whole, such as won, lost, and open |
| Horizontal bar | Bars that run left to right, with the names down the left side | Groups with long names, such as sales reps |
| Line | One line for each series across ordered points | A rate or a running value over many periods, such as Win Rate by Month |
| Funnel | Bars that narrow stage by stage | How many records reach each stage of a process, such as Pipeline Funnel |

## Choosing a form

The rules run in order, and the first one that fits decides.

| Rule, in order | Why |
|---|---|
| Use a funnel chart for how many records reach each stage of a process. | The narrowing shows where records drop out. |
| Use a stacked bar chart for the parts of a whole, per period or per group. | Users compare the lengths of bars more exactly than the angles of slices. |
| Use a line chart for a rate or a running value over many periods. | A line joins points that have an order. |
| Use a horizontal bar chart for groups with long names. | The names read down the left side and never slant. |
| Use a bar chart for a count or an amount per period or per group, with up to three series side by side. | It is the plain comparison, and every other form answers a narrower question. |
| For any other form, such as a scatter chart, raise the case in an issue on aperia-ds5 before an app draws one. | The five forms cover what Aperia apps show. |

## Rules

### Draw shares and groups as bars

Choosing a form gives the reasons. The mistakes are a pie or a donut for a share, and a line across groups with no order.

- **Do:** Show won, lost, and open as one stacked bar for each month.
- **Don't:** Use a pie or a donut for a share, or a line across groups with no order, such as sales reps.

### Color the series from the chart palette, in order

The series take `chart-1`, `chart-2`, and on, in order. Every chart in the app then reads alike, and no color reads as a meaning it does not have. A funnel chart may skip a chart color, so two parts side by side stand apart, such as the moved-on part and the lost part.

- **Do:** Give Created `chart-1` and Won `chart-2` in every chart that shows them.
- **Don't:** Pick a color outside the app's chart palette, a new color for each bar, or a status color for a series.

### Name every series

A chart with two or more series has a legend, so users know which color is which. A funnel chart may put its legend in the card's header.

- **Do:** Add a legend under the plot when the chart shows Created and Won.
- **Don't:** Name the series only in the tooltip, where users must point at the plot to learn what a color means.

### Use the shared axes and grid

Every chart draws its axes and its dashed grid from the chart parts, so every chart looks the same and the data is the loudest thing in the card.

- **Don't:** Add axis lines, tick marks, a solid grid, or slanted labels.

### Give the key figures as text

A chart's key figure shows as text as well as in the tooltip, so keyboard, screen reader, and phone users read it too. A total goes in the card's description under its title, and the page's headline numbers go in tiles above the charts.

- **Do:** Put the total under the title, such as "94 created".
- **Don't:** Show a number only in the tooltip.

## Composition

- Import the chart parts and recharts from `aperia-ds5/chart` in one line. Never install a second copy of `recharts`.
- Put the chart in the titled card of [`Card`](../components/card.md), in its `CardContent`. With no data, render an empty state built from [`Empty`](../components/empty.md) there instead.
- [`ChartContainer`](../components/chart.md) takes a `config` that names each series and gives it a chart color in order. A series then fills with `var(--color-created)`.
- On every chart, set `margin={CHART_MARGIN}`, add `<ChartGrid />` (`vertical` for bars laid across), spread `{...chartAxisProps(narrow)}` on every axis, and add `<ChartTip />`. Add `<ChartLegend content={<ChartLegendContent />} />` for two series or more.
- Write labels as [Money and Numbers](../foundations/money-and-numbers.md) says, and format axis amounts with `formatCurrency` from `aperia-ds5/format`.
- `chartAxisProps` sizes a y-axis to its longest label. A full amount fits, and the labels line up with the card's title.

```tsx
// AppCard is the app's own titled card, built once as Card shows.
const config = {
  created: { label: "Created", color: "var(--chart-1)" },
  won: { label: "Won", color: "var(--chart-2)" },
}

<AppCard title="Opportunities by Month" description="142 created">
  <CardContent className="pb-4">
    <ChartContainer config={config} className="h-64 w-full">
      <BarChart data={months} margin={CHART_MARGIN}>
        <ChartGrid />
        <XAxis dataKey="month" {...chartAxisProps(narrow)} />
        <YAxis allowDecimals={false} {...chartAxisProps(narrow)} />
        <ChartTip />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="created" fill="var(--color-created)" radius={4} />
        <Bar dataKey="won" fill="var(--color-won)" radius={4} />
      </BarChart>
    </ChartContainer>
  </CardContent>
</AppCard>
```

- A stacked bar gives each `Bar` the same `stackId`. A bar chart laid across is `<BarChart layout="vertical">`, with `<XAxis type="number">` and `<YAxis type="category">`.
- A line is `<Line type="monotone" stroke="var(--color-rate)" strokeWidth={2} dot={false} />`.
- A funnel chart is `FunnelChart` with `Funnel` from `aperia-ds5/chart`, and it follows the same rules.
- A chart sits in a titled card, with the plot under the card's header, filling the card's width. A chart with nothing to count keeps its card and shows an empty state in place of the plot, as the rule to keep the card in its place on [Empty States](../foundations/empty-states.md) sets.
