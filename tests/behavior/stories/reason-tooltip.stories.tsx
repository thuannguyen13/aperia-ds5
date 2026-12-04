import type { Meta, StoryObj } from "@storybook/react-vite"
import { Checkbox } from "@/components/ui/checkbox/checkbox"
import { Field, FieldLabel } from "@/components/ui/field/field"
import { ReasonTooltip } from "@/components/ui/reason-tooltip/reason-tooltip"
import { Button } from "@/components/ui/button/button"
import { SheetFooter } from "@/components/ui/sheet/sheet"
import { PageHeader } from "@/components/ui/app-shell/app-header"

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

/**
 * A disabled button with its reason in a row of buttons (reported by Titan, 2026-12-04: it drifted to the row's start):
 * a sheet's footer (`#footer`) and a page header's actions (`#header`).
 */
export const InARowOfButtons: Story = {
  render: () => {
    const buttons = (
      <>
        <ReasonTooltip reason="Closed cases cannot change.">
          <Button variant="outline" disabled>
            Edit Case
          </Button>
        </ReasonTooltip>
        <Button>Open in VisionWeb</Button>
      </>
    )
    return (
      <div className="flex w-full max-w-3xl flex-col gap-8">
        <div id="footer" className="border">
          <SheetFooter>{buttons}</SheetFooter>
        </div>
        <div id="header">
          <PageHeader title="Foreign Card Dispute" actions={buttons} />
        </div>
      </div>
    )
  },
}
