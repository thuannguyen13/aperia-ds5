import type { Meta, StoryObj } from "@storybook/react-vite"
import { Checkbox } from "./checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "../field/field"

const meta: Meta<typeof Checkbox> = {
  title: "Components/Selection/Checkbox",
  component: Checkbox,
  // Radix's props, which docgen cannot read: the ones apps set.
  argTypes: {
    checked: {
      control: false,
      table: { type: { summary: 'boolean | "indeterminate"' } },
      description:
        'Whether the box is checked, or `"indeterminate"` for a box that stands for a mixed group of boxes. Pass it with `onCheckedChange`.',
    },
    defaultChecked: {
      control: false,
      table: { type: { summary: 'boolean | "indeterminate"' } },
      description:
        "Whether the box starts checked, for a box that keeps its own state.",
    },
    onCheckedChange: {
      control: false,
      table: {
        type: { summary: "(checked: boolean | 'indeterminate') => void" },
      },
      description: "Called when users check or uncheck the box.",
    },
    disabled: {
      control: "boolean",
      table: { type: { summary: "boolean" } },
      description: "Stops users from changing the box.",
    },
  },
}

export default meta
type Story = StoryObj<typeof Checkbox>

/** A checkbox with its label, which users can click to toggle it. */
export const Default: Story = {
  render: (args) => (
    <Field orientation="horizontal" className="w-fit">
      <Checkbox id="terms" {...args} />
      <FieldLabel htmlFor="terms">Accept terms and conditions</FieldLabel>
    </Field>
  ),
}

/** A box that starts checked. */
export const Checked: Story = {
  render: () => (
    <Field orientation="horizontal" className="w-fit">
      <Checkbox id="updates" defaultChecked />
      <FieldLabel htmlFor="updates">Product updates</FieldLabel>
    </Field>
  ),
}

/** A disabled box, unchecked and checked. */
export const Disabled: Story = {
  render: () => (
    <FieldGroup data-slot="checkbox-group">
      <Field orientation="horizontal" className="w-fit" data-disabled="true">
        <Checkbox id="off" disabled />
        <FieldLabel htmlFor="off">Unchecked</FieldLabel>
      </Field>
      <Field orientation="horizontal" className="w-fit" data-disabled="true">
        <Checkbox id="on" disabled defaultChecked />
        <FieldLabel htmlFor="on">Checked</FieldLabel>
      </Field>
    </FieldGroup>
  ),
}

/** A line of help text under the label. */
export const WithDescription: Story = {
  render: () => (
    <Field orientation="horizontal" className="w-80">
      <Checkbox id="notify" />
      <FieldContent>
        <FieldLabel htmlFor="notify">Email notifications</FieldLabel>
        <FieldDescription>
          Receive updates about your account activity.
        </FieldDescription>
      </FieldContent>
    </Field>
  ),
}

/** A choice card for each option that needs a title and a line of explanation. The whole card is the target. */
export const AsChoiceCards: Story = {
  render: () => (
    <FieldGroup data-slot="checkbox-group" className="w-96">
      {[
        ["in-app", "In-app alerts", "Shown in the notification panel."],
        ["email", "Email alerts", "Sent to the address on your account."],
      ].map(([id, title, text], index) => (
        <FieldLabel key={id} htmlFor={id}>
          <Field orientation="horizontal">
            <Checkbox id={id} defaultChecked={index === 0} />
            <FieldContent>
              <FieldTitle>{title}</FieldTitle>
              <FieldDescription>{text}</FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
      ))}
    </FieldGroup>
  ),
}
