import type { Meta, StoryObj } from "@storybook/react-vite"
import { AppStatusColors } from "../examples/app-status"
import { StatusDot } from "./status-dot"

const meta: Meta<typeof StatusDot> = {
  title: "Design Language/Recipes/StatusDot",
  component: StatusDot,
  tags: ["!dev"],
  parameters: {
    docs: {
      description: {
        component:
          "A small dot and a word that show a condition inside a line of text or a dense cell.",
      },
    },
  },
  args: { dot: "bg-status-red-foreground", children: "2 failed" },
  argTypes: { dot: { control: "text" }, children: { control: "text" } },
  decorators: [
    (Story) => (
      <>
        <AppStatusColors />
        <Story />
      </>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof StatusDot>

export const Default: Story = {}
