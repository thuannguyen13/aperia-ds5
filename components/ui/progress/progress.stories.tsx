import type { Meta, StoryObj } from "@storybook/react-vite"
import { Progress } from "./progress"

const meta: Meta<typeof Progress> = {
  title: "Components/Communication/Progress",
  component: Progress,
  tags: ["autodocs"],
  // A progress bar fills its container, and the canvas has none: without a width it shows nothing.
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
  args: {
    value: 60,
  },
  // Docgen cannot read `value`, which comes from Radix, so it is written here.
  argTypes: {
    value: {
      control: { type: "range", min: 0, max: 100, step: 1 },
      description: "How much is done, from 0 to 100.",
      table: { type: { summary: "number" } },
    },
  },
}

export default meta
type Story = StoryObj<typeof Progress>

/** A bar that shows how much of a task is done. Use the control to change it. */
export const Default: Story = {}

/** Four stages, from a quarter done to done. */
export const Stages: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-4">
      <div className="flex flex-col gap-1">
        <span className="text-sm text-muted-foreground">25%</span>
        <Progress value={25} />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-sm text-muted-foreground">50%</span>
        <Progress value={50} />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-sm text-muted-foreground">75%</span>
        <Progress value={75} />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-sm text-muted-foreground">100%</span>
        <Progress value={100} />
      </div>
    </div>
  ),
}
