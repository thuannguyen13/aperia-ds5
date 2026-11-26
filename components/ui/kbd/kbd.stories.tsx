import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "../button/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "../tooltip/tooltip"
import { Kbd, KbdGroup } from "./kbd"

const meta: Meta<typeof Kbd> = {
  title: "Components/Communication/Kbd",
  component: Kbd,
  tags: ["autodocs"],
  args: {
    children: "Ctrl",
  },
  parameters: {
    docs: {
      description: {
        component:
          "[View in Figma](https://www.figma.com/design/uXivJU4N3R0LWu0mbimHWt/Aperia-Shadcn-Library--Enhanced-?node-id=18665-781)",
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Kbd>

/** One key. */
export const Default: Story = {}

/** Keys pressed together. */
export const Group: Story = {
  render: () => (
    <KbdGroup>
      <Kbd>Ctrl</Kbd>
      <Kbd>Shift</Kbd>
      <Kbd>P</Kbd>
    </KbdGroup>
  ),
}

/** A shortcut inside a sentence. */
export const InText: Story = {
  render: () => (
    <p className="text-sm text-muted-foreground">
      Press{" "}
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>{" "}
      to search accounts.
    </p>
  ),
}

/** A shortcut after a tooltip's label. */
export const InTooltip: Story = {
  render: () => (
    <div className="flex items-center justify-center p-16">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Save</Button>
        </TooltipTrigger>
        <TooltipContent>
          Save changes{" "}
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>S</Kbd>
          </KbdGroup>
        </TooltipContent>
      </Tooltip>
    </div>
  ),
}
