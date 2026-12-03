import type { Meta, StoryObj } from "@storybook/react-vite"
import { Line, LineChart, XAxis, YAxis } from "@/components/ui/chart"
import { ChartContainer, type ChartConfig } from "@/components/ui/chart/chart"
import {
  CHART_MARGIN,
  ChartGrid,
  chartAxisProps,
} from "@/components/ui/chart/chart-defaults"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card/card"

// Charts for tests/behavior/chart.spec.ts: a chart in a titled card, with y labels of three digits (Titan's MC Score).

const meta = {
  title: "Tests/Chart",
  tags: ["!dev", "!autodocs", "behavior-test"],
  parameters: { layout: "padded" },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const config = {
  score: { label: "Score", color: "var(--chart-1)" },
} satisfies ChartConfig
const scores = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month, at) => ({
  month,
  score: 420 + at * 97,
}))
const axis = chartAxisProps()

export const ChartInCard: Story = {
  render: () => (
    <div style={{ width: "min(560px, calc(100vw - 32px))" }}>
      <Card>
        <CardHeader>
          <CardTitle>Score</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={config} className="h-48 w-full">
            <LineChart data={scores} margin={CHART_MARGIN}>
              <ChartGrid />
              <XAxis dataKey="month" {...axis} />
              <YAxis domain={[0, 1000]} {...axis} />
              <Line
                dataKey="score"
                stroke="var(--color-score)"
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  ),
}
