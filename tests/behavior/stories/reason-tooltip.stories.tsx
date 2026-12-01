import type { Meta, StoryObj } from "@storybook/react-vite"
import { Checkbox } from "@/components/ui/checkbox/checkbox"
import { Field, FieldLabel } from "@/components/ui/field/field"
import { ReasonTooltip } from "@/components/ui/reason-tooltip/reason-tooltip"

// Test-only stories for tests/behavior/reason-tooltip.spec.ts: a ReasonTooltip around a single control in a horizontal
// Field, the same Field with none, and one around a whole row. Each Field carries `data-case`.
const meta: Meta = {
  title: "Tests/Reason Tooltip",
  tags: ["!dev", "!autodocs", "behavior-test"],
  parameters: { layout: "padded" },
}

export default meta
type Story = StoryObj

export const AroundAControl: Story = {
  render: () => (
    <div className="grid w-96 gap-4">
      <Field orientation="horizontal" data-case="plain">
        <Checkbox id="plain" />
        <FieldLabel htmlFor="plain">Email the owner</FieldLabel>
      </Field>
      <Field orientation="horizontal" data-case="box">
        <ReasonTooltip reason="Only the owner can change this.">
          <Checkbox id="box" disabled />
        </ReasonTooltip>
        <FieldLabel htmlFor="box">Email the owner</FieldLabel>
      </Field>
      <div className="flex" data-case="row">
        <ReasonTooltip reason="Only the owner can change this.">
          <Field orientation="horizontal" data-disabled>
            <Checkbox id="row" disabled />
            <FieldLabel htmlFor="row">Email the owner</FieldLabel>
          </Field>
        </ReasonTooltip>
      </div>
    </div>
  ),
}
