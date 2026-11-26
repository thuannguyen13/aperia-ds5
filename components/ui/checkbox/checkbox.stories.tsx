import type { Meta, StoryObj } from "@storybook/react-vite"
import { Checkbox } from "./checkbox"
import { Label } from "../label/label"

const meta: Meta<typeof Checkbox> = {
  title: "Components/Selection/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  // Radix's props, which docgen cannot read: the ones apps set.
  argTypes: {
    checked: {
      control: false,
      table: { type: { summary: 'boolean | "indeterminate"' } },
      description:
        "Whether the box is checked, or `\"indeterminate\"` for a box that stands for a mixed group of boxes. Pass it with `onCheckedChange`.",
    },
    defaultChecked: {
      control: false,
      table: { type: { summary: 'boolean | "indeterminate"' } },
      description: "Whether the box starts checked, for a box that keeps its own state.",
    },
    onCheckedChange: {
      control: false,
      table: { type: { summary: "(checked: boolean | 'indeterminate') => void" } },
      description: "Called when people check or uncheck the box.",
    },
    disabled: {
      control: "boolean",
      table: { type: { summary: "boolean" } },
      description: "Stops people from changing the box.",
    },
  },
}

export default meta
type Story = StoryObj<typeof Checkbox>

/** A checkbox with its label, which people can click to toggle it. */
export const Default: Story = {
  render: (args) => (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" {...args} />
      <Label htmlFor="terms">Accept terms and conditions</Label>
    </div>
  ),
}

/** A box that starts checked. */
export const Checked: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="updates" defaultChecked />
      <Label htmlFor="updates">Product updates</Label>
    </div>
  ),
}

/** A disabled box, unchecked and checked. */
export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Checkbox id="off" disabled />
        <Label htmlFor="off">Unchecked</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="on" disabled defaultChecked />
        <Label htmlFor="on">Checked</Label>
      </div>
    </div>
  ),
}

/** A line of help text under the label. */
export const WithDescription: Story = {
  render: () => (
    <div className="flex items-start gap-2">
      <Checkbox id="notify" className="mt-0.5" />
      <div className="flex flex-col gap-0.5">
        <Label htmlFor="notify">Email notifications</Label>
        <p className="text-sm text-muted-foreground">
          Receive updates about your account activity.
        </p>
      </div>
    </div>
  ),
}
