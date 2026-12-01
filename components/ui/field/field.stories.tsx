import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldSet,
  FieldLegend,
  FieldContent,
} from "./field"
import { Input } from "../input/input"
import { Checkbox } from "../checkbox/checkbox"
import { Switch } from "../switch/switch"

const meta: Meta<typeof Field> = {
  title: "Components/Text Inputs/Field",
  component: Field,
  args: {
    orientation: "vertical",
  },
  parameters: { docs: { subcomponents: { FieldLegend, FieldError } } },
  argTypes: {
    orientation: {
      control: "select",
      options: ["vertical", "horizontal", "responsive"],
      table: {
        type: { summary: '"vertical" | "horizontal" | "responsive"' },
        defaultValue: { summary: '"vertical"' },
      },
      description:
        "Stacks the label over the control, or puts them on one line. `responsive` stacks on a narrow container.",
    },
  },
}

export default meta
type Story = StoryObj<typeof Field>

/** A label over a control. */
export const Default: Story = {
  render: ({ orientation }) => (
    <Field orientation={orientation} className="w-80">
      <FieldLabel htmlFor="email">Email Address</FieldLabel>
      <Input id="email" type="email" placeholder="you@example.com" />
    </Field>
  ),
}

/** A line of help text under the control. */
export const WithDescription: Story = {
  render: () => (
    <Field className="w-80">
      <FieldLabel htmlFor="username">Username</FieldLabel>
      <Input id="username" placeholder="johndoe" />
      <FieldDescription>This will be your public display name.</FieldDescription>
    </Field>
  ),
}

/** An error under the control, with the field marked invalid. */
export const WithError: Story = {
  render: () => (
    <Field data-invalid className="w-80">
      <FieldLabel htmlFor="pw">Password</FieldLabel>
      <Input id="pw" type="password" aria-invalid />
      <FieldError>Password must be at least 8 characters.</FieldError>
    </Field>
  ),
}

/** The label and the control on one line, as for a switch. */
export const Horizontal: Story = {
  render: () => (
    <Field orientation="horizontal" className="w-80">
      <FieldContent>
        <FieldLabel htmlFor="notifications">Notifications</FieldLabel>
        <FieldDescription>Receive email updates.</FieldDescription>
      </FieldContent>
      <Switch id="notifications" defaultChecked />
    </Field>
  ),
}

/** Fields stacked with the same space between each. */
export const FieldGroupExample: Story = {
  name: "FieldGroup",
  render: () => (
    <FieldGroup className="w-80">
      <Field>
        <FieldLabel htmlFor="first">First Name</FieldLabel>
        <Input id="first" placeholder="Jane" />
      </Field>
      <Field>
        <FieldLabel htmlFor="last">Last Name</FieldLabel>
        <Input id="last" placeholder="Doe" />
      </Field>
    </FieldGroup>
  ),
}

/** Related fields under one legend. */
export const FieldSetExample: Story = {
  name: "FieldSet",
  render: () => (
    <FieldSet className="w-80">
      <FieldLegend>Preferences</FieldLegend>
      <FieldGroup data-slot="checkbox-group">
        <Field orientation="horizontal">
          <Checkbox id="marketing" />
          <FieldLabel htmlFor="marketing">Marketing Emails</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="updates" defaultChecked />
          <FieldLabel htmlFor="updates">Product Updates</FieldLabel>
        </Field>
      </FieldGroup>
    </FieldSet>
  ),
}
