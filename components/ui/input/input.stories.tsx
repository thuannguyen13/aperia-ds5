import type { Meta, StoryObj } from "@storybook/react-vite"
import { Input } from "./input"

const meta: Meta<typeof Input> = {
  title: "Components/Text Inputs/Input",
  component: Input,
  tags: ["autodocs"],
  args: {
    type: "text",
    placeholder: "Type something...",
  },
  // The browser's `input` props, which docgen cannot read: the ones apps set.
  argTypes: {
    type: {
      control: "select",
      options: ["text", "email", "password", "number", "search", "url"],
      table: {
        type: { summary: "string" },
        defaultValue: { summary: '"text"' },
      },
      description:
        "The kind of text the field takes, such as `email` or `password`.",
    },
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
        type: { summary: "(event: ChangeEvent<HTMLInputElement>) => void" },
      },
      description: "Called as people type.",
    },
    placeholder: {
      control: "text",
      table: { type: { summary: "string" } },
      description:
        "A hint of the format, shown while the field is empty. It is never the field's label.",
    },
    disabled: {
      control: "boolean",
      table: { type: { summary: "boolean" } },
      description: "Stops people from typing in the field.",
    },
    "aria-invalid": {
      control: false,
      table: { type: { summary: "boolean" } },
      description: "Marks the field as having an error.",
    },
  },
}

export default meta
type Story = StoryObj<typeof Input>

/** One line of text. */
export const Default: Story = {
  render: (args) => <Input aria-label="Name" {...args} />,
}

/** The text, email, and password types. */
export const Types: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-2">
      <Input aria-label="Name" type="text" placeholder="Jane Doe" />
      <Input aria-label="Email" type="email" placeholder="you@example.com" />
      <Input
        aria-label="Password"
        type="password"
        placeholder="Enter password"
      />
    </div>
  ),
}

/** A field that starts with text. */
export const WithValue: Story = {
  render: () => <Input aria-label="Name" defaultValue="Pre-filled value" />,
}

/** A field that people cannot change. */
export const Disabled: Story = {
  render: () => (
    <Input aria-label="Name" disabled defaultValue="Disabled value" />
  ),
}

/** A field with an error. */
export const Invalid: Story = {
  render: () => (
    <Input aria-label="Name" aria-invalid defaultValue="Bad input" />
  ),
}

/** A field that picks a file. */
export const File: Story = {
  render: () => <Input aria-label="File" type="file" />,
}
