import type { Meta, StoryObj } from "@storybook/react-vite"
import { Textarea } from "./textarea"

const meta: Meta<typeof Textarea> = {
  title: "Components/Text Inputs/Textarea",
  component: Textarea,
  args: {
    placeholder: "Type your message here...",
  },
  // The browser's `textarea` props, which docgen cannot read: the ones apps set.
  argTypes: {
    value: {
      control: false,
      table: { type: { summary: "string" } },
      description:
        "The text, for a field the app controls. Pass it with `onChange`.",
    },
    defaultValue: {
      control: false,
      table: { type: { summary: "string" } },
      description:
        "The text at the start, for a field that keeps its own state.",
    },
    onChange: {
      control: false,
      table: {
        type: { summary: "(event: ChangeEvent<HTMLTextAreaElement>) => void" },
      },
      description: "Called as users type.",
    },
    placeholder: {
      control: "text",
      table: { type: { summary: "string" } },
      description:
        "A hint of what to write, shown while the field is empty. It is never the field's label.",
    },
    rows: {
      control: false,
      table: { type: { summary: "number" } },
      description:
        "How many lines tall the field starts, up to 240. It still grows with its text. A minimum height in `className`, such as `min-h-32`, takes over.",
    },
    disabled: {
      control: "boolean",
      table: { type: { summary: "boolean" } },
      description: "Stops users from typing in the field.",
    },
    "aria-invalid": {
      control: false,
      table: { type: { summary: "boolean" } },
      description: "Marks the field as having an error.",
    },
  },
}

export default meta
type Story = StoryObj<typeof Textarea>

/** Several lines of text. */
export const Default: Story = {
  render: (args) => <Textarea aria-label="Message" {...args} />,
}

/** A field that starts with text. */
export const WithValue: Story = {
  render: () => (
    <Textarea
      aria-label="Message"
      defaultValue="This is some pre-filled text content in the textarea."
    />
  ),
}

/** A field that users cannot change. */
export const Disabled: Story = {
  render: () => (
    <Textarea aria-label="Message" disabled placeholder="Disabled textarea" />
  ),
}

/** A field with an error. */
export const Invalid: Story = {
  render: () => (
    <Textarea aria-label="Message" aria-invalid defaultValue="Invalid input" />
  ),
}
