import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { MoneyField, MoneyInput } from "./money-input"
import { Field, FieldLabel } from "../field/field"

const meta: Meta<typeof MoneyInput> = {
  title: "Pattern Components/MoneyInput",
  // Shown on its pattern page's Code tab (site.ts), not in the sidebar or the Components index.
  component: MoneyInput,
  tags: ["!dev"],
  parameters: {
    docs: {
      // Its props get a table too.
      subcomponents: { MoneyField },
    },
  },
  args: { amountHidden: false, placeholder: "0" },
  argTypes: {
    amountHidden: { control: "boolean" },
    // Docgen cannot read the props MoneyInput passes on to the input.
    placeholder: {
      control: "text",
      description: "Shown while the field is empty, such as 0.",
      table: { type: { summary: "string" } },
    },
    value: { control: false },
    onChange: { control: false },
  },
}

export default meta
type Story = StoryObj<typeof MoneyInput>

/** A money field holding 1250000, which it shows as $1,250,000. */
export const Default: Story = {
  render: function Render(args) {
    const [value, setValue] = useState("1250000")
    return (
      <Field className="w-72">
        <FieldLabel htmlFor="deal-value">Deal Value</FieldLabel>
        <MoneyInput
          {...args}
          id="deal-value"
          value={value}
          onChange={setValue}
        />
      </Field>
    )
  },
}

/** Right-aligned in a table's rate column, with the row's placeholder for an unpriced line. */
export const InATable: Story = {
  render: function Render() {
    const [rate, setRate] = useState("")
    return (
      <div className="w-48">
        <MoneyInput
          aria-label="Rate"
          placeholder="Not priced yet"
          className="text-right"
          value={rate}
          onChange={setRate}
        />
      </div>
    )
  },
}

/** MoneyField, which adds the label and a description under the field. */
export const Labeled: Story = {
  render: function Render() {
    const [value, setValue] = useState("48000")
    return (
      <div className="w-72">
        <MoneyField
          id="annual-volume"
          label="Annual Volume"
          description="Card volume across every location."
          value={value}
          onChange={setValue}
        />
      </div>
    )
  },
}

/** An error under the field, which also marks the field invalid. */
export const WithError: Story = {
  render: function Render() {
    const [value, setValue] = useState("")
    return (
      <div className="w-72">
        <MoneyField
          id="setup-fee"
          label="Setup Fee"
          error="Enter the setup fee, or 0 for none."
          value={value}
          onChange={setValue}
        />
      </div>
    )
  },
}

/** An amount the viewer may not see, shown as its hidden shape in a disabled field with the reason under it. */
export const Hidden: Story = {
  render: () => (
    <div className="w-72">
      <MoneyField
        id="contract-value"
        label="Contract Value"
        reason="Only the deal's owner and managers see its value."
        value="98765"
        onChange={() => {}}
      />
    </div>
  ),
}
