import type { Meta, StoryObj } from "@storybook/react-vite"
import { StatTile } from "./stat-tile"
import { CardContent } from "@/components/ui/card/card"
import { Progress } from "@/components/ui/progress/progress"
import { TitledCard } from "./titled-card"
import { formatCurrency } from "@/lib/format"

const meta: Meta<typeof StatTile> = {
  title: "Design Language/Recipes/StatTile",
  component: StatTile,
  tags: ["!dev"],
  parameters: {
    docs: {
      description: {
        component:
          "One headline number on a surface, with what it counts above it.",
      },
    },
  },
  args: {
    label: "Open Prospects",
    value: "24",
    plain: false,
  },
  argTypes: {
    label: { control: "text" },
    value: { control: "text" },
    hint: { control: "text" },
    plain: { control: "boolean" },
    children: { control: false },
  },
}

export default meta
type Story = StoryObj<typeof StatTile>

// One tile at the width it takes in a row of three.
const oneTile: NonNullable<Story["decorators"]> = [
  (Story) => (
    <div className="w-56">
      <Story />
    </div>
  ),
]

export const Default: Story = { decorators: oneTile }

export const WithHint: Story = {
  decorators: oneTile,
  args: {
    label: "Won This Quarter",
    value: formatCurrency(1_840_000),
    hint: "Up 8% on last quarter",
  },
}

/** `children` go under the number, such as a bar. */
export const WithBar: Story = {
  decorators: oneTile,
  args: {
    label: "Quota Attained",
    value: "68%",
    hint: `${formatCurrency(2_040_000)} of ${formatCurrency(3_000_000)}`,
  },
  render: (args) => (
    <StatTile {...args}>
      <Progress value={68} className="mt-2" aria-label="Quota Attained" />
    </StatTile>
  ),
}

/** Hints pin to the foot, so they line up across a row whether or not a tile has a bar. */
export const Row: Story = {
  decorators: [
    (Story) => (
      <div className="w-[48rem] max-w-[calc(100vw-2rem)]">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      <StatTile label="Open Prospects" value="24" hint="6 added this week" />
      <StatTile
        label="Quota Attained"
        value="68%"
        hint={`${formatCurrency(2_040_000)} of ${formatCurrency(3_000_000)}`}
      >
        <Progress value={68} className="mt-2" aria-label="Quota Attained" />
      </StatTile>
      <StatTile
        label="Average Deal"
        value={formatCurrency(48_500)}
        hint="Across 18 closed deals"
      />
    </div>
  ),
}

/** Inside a card the card is the surface, so the tiles are `plain`. */
export const PlainInCard: Story = {
  decorators: [
    (Story) => (
      <div className="w-[40rem] max-w-[calc(100vw-2rem)]">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <TitledCard title="Merchant Volume">
      <CardContent className="grid grid-cols-2 gap-4 pb-4 sm:grid-cols-3">
        <StatTile plain label="This Month" value={formatCurrency(312_400)} />
        <StatTile plain label="Last Month" value={formatCurrency(298_150)} />
        <StatTile plain label="Chargebacks" value="4" hint="0.3% of volume" />
      </CardContent>
    </TitledCard>
  ),
}

/** A figure too wide for its tile shrinks to fit, to a floor of 12px: never cut, never broken in the middle of a number. */
export const LongFigure: Story = {
  decorators: [
    (Story) => (
      <div className="w-[24rem] max-w-[calc(100vw-2rem)]">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <div className="grid grid-cols-2 gap-4">
      <StatTile label="Total Volume" value={formatCurrency(1_234_567_890)} />
      <StatTile label="Open Prospects" value="24" />
      <StatTile
        label="Pipeline Value"
        value={formatCurrency(98_765_432_109.5)}
        hint="Across all stages"
      />
      <StatTile label="Won This Quarter" value={formatCurrency(1_840_000)} />
    </div>
  ),
}

/**
 * A negative amount in parentheses, in the body color, beside the same amount with `markNegative`, for an app that marks
 * negatives in the destructive color.
 */
export const Negative: Story = {
  render: () => (
    <div className="grid w-[36rem] grid-cols-2 gap-4">
      <StatTile label="Net Amount" value={formatCurrency(-1_250.5)} />
      <StatTile label="Net Amount" value={formatCurrency(-1_250.5)} markNegative />
    </div>
  ),
}
