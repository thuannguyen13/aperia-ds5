import type { Meta, StoryObj } from "@storybook/react-vite"
import { DirectionProvider } from "./direction"
import { Slider } from "../slider/slider"

const meta: Meta<typeof DirectionProvider> = {
  title: "Components/Layout/Direction",
  component: DirectionProvider,
  tags: ["autodocs"],
  args: {
    dir: "ltr",
  },
  argTypes: {
    dir: {
      control: "select",
      options: ["ltr", "rtl"],
      description: "Whether content runs left to right or right to left.",
      table: { type: { summary: '"ltr" | "rtl"' } },
    },
  },
  render: ({ dir }) => (
    <DirectionProvider dir={dir}>
      {/* The provider only feeds Radix context; the DOM still needs dir for text and flex order. */}
      <div dir={dir} className="flex w-64 flex-col gap-3">
        <p className="text-sm text-muted-foreground">Volume</p>
        <Slider defaultValue={[30]} />
      </div>
    </DirectionProvider>
  ),
}

export default meta
type Story = StoryObj<typeof DirectionProvider>

/** A slider that runs left to right. */
export const Default: Story = {}

/** The same slider, right to left. */
export const RightToLeft: Story = { args: { dir: "rtl" } }
