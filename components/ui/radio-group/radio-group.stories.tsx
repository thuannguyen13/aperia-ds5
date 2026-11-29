import type { Meta, StoryObj } from "@storybook/react-vite"
import { RadioGroup, RadioGroupItem } from "./radio-group"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "../field/field"

const meta: Meta<typeof RadioGroup> = {
  title: "Components/Selection/Radio Group",
  component: RadioGroup,
  parameters: { docs: { subcomponents: { RadioGroupItem } } },
  // Radix's props, which docgen cannot read: the ones apps set.
  argTypes: {
    value: {
      control: false,
      table: { type: { summary: "string" } },
      description:
        "The picked option's value, for a group the app controls. Pass it with `onValueChange`.",
    },
    defaultValue: {
      control: false,
      table: { type: { summary: "string" } },
      description:
        "The option picked at the start, for a group that keeps its own state.",
    },
    onValueChange: {
      control: false,
      table: { type: { summary: "(value: string) => void" } },
      description: "Called with the value of the option people pick.",
    },
    disabled: {
      control: false,
      table: { type: { summary: "boolean" } },
      description: "Stops people from picking any option.",
    },
  },
}

export default meta
type Story = StoryObj<typeof RadioGroup>

/** Options in a column, one picked. */
export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue="option-1">
      <Field orientation="horizontal" className="w-fit">
        <RadioGroupItem value="option-1" id="opt-1" />
        <FieldLabel htmlFor="opt-1">Option 1</FieldLabel>
      </Field>
      <Field orientation="horizontal" className="w-fit">
        <RadioGroupItem value="option-2" id="opt-2" />
        <FieldLabel htmlFor="opt-2">Option 2</FieldLabel>
      </Field>
      <Field orientation="horizontal" className="w-fit">
        <RadioGroupItem value="option-3" id="opt-3" />
        <FieldLabel htmlFor="opt-3">Option 3</FieldLabel>
      </Field>
    </RadioGroup>
  ),
}

/** Options in a row. */
export const Horizontal: Story = {
  render: () => (
    <RadioGroup defaultValue="month" orientation="horizontal">
      <Field orientation="horizontal" className="w-fit">
        <RadioGroupItem value="day" id="day" />
        <FieldLabel htmlFor="day">Day</FieldLabel>
      </Field>
      <Field orientation="horizontal" className="w-fit">
        <RadioGroupItem value="week" id="week" />
        <FieldLabel htmlFor="week">Week</FieldLabel>
      </Field>
      <Field orientation="horizontal" className="w-fit">
        <RadioGroupItem value="month" id="month" />
        <FieldLabel htmlFor="month">Month</FieldLabel>
      </Field>
    </RadioGroup>
  ),
}

/** One option that cannot be picked. */
export const Disabled: Story = {
  render: () => (
    <RadioGroup defaultValue="standard">
      <Field orientation="horizontal" className="w-fit">
        <RadioGroupItem value="standard" id="plan-standard" />
        <FieldLabel htmlFor="plan-standard">Standard</FieldLabel>
      </Field>
      <Field orientation="horizontal" className="w-fit">
        <RadioGroupItem value="pro" id="plan-pro" />
        <FieldLabel htmlFor="plan-pro">Pro</FieldLabel>
      </Field>
      <Field orientation="horizontal" className="w-fit" data-disabled="true">
        <RadioGroupItem value="enterprise" id="plan-enterprise" disabled />
        <FieldLabel htmlFor="plan-enterprise">
          Enterprise (contact sales)
        </FieldLabel>
      </Field>
    </RadioGroup>
  ),
}

/** A choice card for each option that needs a title and a line of explanation. The whole card is the target. */
export const AsChoiceCards: Story = {
  render: () => (
    <RadioGroup defaultValue="standard" className="w-96 gap-3">
      {[
        ["standard", "Standard", "Reviewed within two business days."],
        ["priority", "Priority", "Reviewed the same day."],
      ].map(([value, title, text]) => (
        <FieldLabel key={value} htmlFor={`card-${value}`}>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>{title}</FieldTitle>
              <FieldDescription>{text}</FieldDescription>
            </FieldContent>
            <RadioGroupItem value={value} id={`card-${value}`} />
          </Field>
        </FieldLabel>
      ))}
    </RadioGroup>
  ),
}
