import type { Meta, StoryObj } from "@storybook/react-vite"
import { DownloadIcon } from "lucide-react"
import { Button } from "@/components/ui/button/button"
import { SelectionBar } from "./selection-bar"

const meta: Meta<typeof SelectionBar> = {
  title: "Design Language/Recipes/SelectionBar",
  component: SelectionBar,
  tags: ["!dev"],
  parameters: {
    docs: {
      description: {
        component:
          "The bar that replaces a list's actions while rows are selected.",
      },
    },
  },
  args: { count: 3, label: "Selected merchants", onClear: () => {} },
  argTypes: { children: { control: false } },
  decorators: [
    (Story) => (
      <div className="w-[40rem] max-w-[calc(100vw-2rem)]">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof SelectionBar>

export const Default: Story = {
  render: (args) => (
    <SelectionBar {...args}>
      <Button variant="outline">
        <DownloadIcon data-icon="inline-start" />
        Export Selected
      </Button>
      <Button variant="outline">Edit Selected</Button>
      <Button variant="destructive">Delete Selected</Button>
    </SelectionBar>
  ),
}
