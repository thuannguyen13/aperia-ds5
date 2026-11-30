import type { Meta, StoryObj } from "@storybook/react-vite"
import { Separator } from "./separator"

const meta: Meta<typeof Separator> = {
  title: "Components/Layout/Separator",
  component: Separator,
  args: {
    orientation: "horizontal",
  },
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
      description: "Whether the line runs across or down.",
      table: {
        type: { summary: '"horizontal" | "vertical"' },
        defaultValue: { summary: '"horizontal"' },
      },
    },
    decorative: {
      control: "boolean",
      description:
        "Whether screen readers skip the line. Set `false` when it divides content that users read as separate.",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Separator>

/** A line between two blocks of text. */
export const Horizontal: Story = {
  render: () => (
    <div className="w-64">
      <p className="text-sm">Above the separator</p>
      <Separator className="my-3" />
      <p className="text-sm">Below the separator</p>
    </div>
  ),
}

/** A line between items in a row. */
export const Vertical: Story = {
  render: () => (
    <div className="flex h-8 items-center gap-3">
      <span className="text-sm">Docs</span>
      <Separator orientation="vertical" />
      <span className="text-sm">Components</span>
      <Separator orientation="vertical" />
      <span className="text-sm">Blog</span>
    </div>
  ),
}

/** A line between two groups of a list. */
export const InNav: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-1">
      <p className="px-2 text-sm font-medium">Section A</p>
      <p className="px-2 text-sm text-muted-foreground">Item 1</p>
      <p className="px-2 text-sm text-muted-foreground">Item 2</p>
      <Separator className="my-1" />
      <p className="px-2 text-sm font-medium">Section B</p>
      <p className="px-2 text-sm text-muted-foreground">Item 3</p>
    </div>
  ),
}
