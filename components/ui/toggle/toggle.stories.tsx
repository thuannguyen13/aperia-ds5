import type { Meta, StoryObj } from "@storybook/react-vite"
import { Toggle } from "./toggle"
import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react"

const meta: Meta<typeof Toggle> = {
  title: "Components/Actions/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  // Docgen cannot read these props' types, which come from Radix and from the variants, so they are written here.
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "outline"],
      description: "The type of toggle.",
      table: {
        type: { summary: '"default" | "outline"' },
        defaultValue: { summary: '"default"' },
      },
    },
    size: {
      control: "select",
      options: ["sm", "default", "lg"],
      description: "Sets the height of the toggle.",
      table: {
        type: { summary: '"default" | "sm" | "lg"' },
        defaultValue: { summary: '"default"' },
      },
    },
    pressed: {
      control: "boolean",
      description:
        "Whether the option is on. Set it with `onPressedChange` to control the toggle.",
      table: { type: { summary: "boolean" } },
    },
    defaultPressed: {
      control: false,
      description:
        "Whether the option starts on, when the toggle holds its own state.",
      table: { type: { summary: "boolean" } },
    },
    onPressedChange: {
      control: false,
      description: "Called with the new state when people press the toggle.",
      table: { type: { summary: "(pressed: boolean) => void" } },
    },
    disabled: {
      control: "boolean",
      description: "Stops the toggle from taking input.",
      table: { type: { summary: "boolean" } },
    },
  },
}

export default meta
type Story = StoryObj<typeof Toggle>

/** A toggle that people press to turn its option on and off. */
export const Default: Story = {
  args: { children: "Toggle" },
}

/** The outline type. */
export const Outline: Story = {
  args: { variant: "outline", children: "Toggle" },
}

/** Icon toggles, each named by its `aria-label`. */
export const WithIcon: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Toggle aria-label="Bold">
        <BoldIcon />
      </Toggle>
      <Toggle aria-label="Italic">
        <ItalicIcon />
      </Toggle>
      <Toggle aria-label="Underline">
        <UnderlineIcon />
      </Toggle>
    </div>
  ),
}

/** The three sizes. */
export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Toggle size="sm">Small</Toggle>
      <Toggle size="default">Default</Toggle>
      <Toggle size="lg">Large</Toggle>
    </div>
  ),
}

/** A toggle that starts on. */
export const Pressed: Story = {
  args: { defaultPressed: true, children: "Active" },
}

/** A disabled toggle ignores the pointer and the keyboard. */
export const Disabled: Story = {
  args: { disabled: true, children: "Disabled" },
}
