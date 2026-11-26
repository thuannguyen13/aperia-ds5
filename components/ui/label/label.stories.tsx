import type { Meta, StoryObj } from "@storybook/react-vite"
import { Label } from "./label"
import { Input } from "../input/input"
import { Checkbox } from "../checkbox/checkbox"

const meta: Meta<typeof Label> = {
  title: "Components/Text Inputs/Label",
  component: Label,
  tags: ["autodocs"],
  // Radix's props, which docgen cannot read: the ones apps set.
  argTypes: {
    htmlFor: {
      control: false,
      table: { type: { summary: "string" } },
      description: "The `id` of the control the label names.",
    },
  },
}

export default meta
type Story = StoryObj<typeof Label>

/** A label above an input. */
export const WithInput: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-1.5">
      <Label htmlFor="name">Full name</Label>
      <Input id="name" placeholder="Jane Doe" />
    </div>
  ),
}

/** A label beside a checkbox. */
export const WithCheckbox: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="agree" />
      <Label htmlFor="agree">I agree to the terms</Label>
    </div>
  ),
}
