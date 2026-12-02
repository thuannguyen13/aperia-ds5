import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ReasonTooltip } from "@/components/ui/reason-tooltip/reason-tooltip"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select/select"

// Test-only stories for tests/behavior/select.spec.ts: the cases of the Select keyboard fix that no story in
// components/ui/select shows (.team/select-keyboard/harness.mjs rendered them by hand).
const meta: Meta = {
  title: "Tests/Select",
  tags: ["!dev", "!autodocs", "behavior-test"],
}

export default meta
type Story = StoryObj

const option = (value: string, label: string, reason?: string) => (
  <SelectItem key={value} value={value} disabled={Boolean(reason)}>
    {reason ? <ReasonTooltip reason={reason}>{label}</ReasonTooltip> : label}
  </SelectItem>
)

/** A form with a select that cannot be changed (Contact) and one with an option that cannot be picked (State). */
export const InAForm: Story = {
  render: () => (
    <form id="f" className="flex gap-2">
      <Select name="contact" defaultValue="dana" disabled>
        <SelectTrigger id="contact" aria-label="Contact" className="w-60">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {option("dana", "Dana Reyes")}
          {option("omar", "Omar Haddad")}
        </SelectContent>
      </Select>
      <Select name="state" defaultValue="ca">
        <SelectTrigger id="state" aria-label="State" className="w-60">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {option("ca", "California")}
          {option("nj", "New Jersey", "Not served.")}
          {option("ny", "New York")}
          {option("nm", "New Mexico")}
        </SelectContent>
      </Select>
    </form>
  ),
}

/** A select whose `open` the app holds. Beta cannot be picked. */
export const ControlledOpen: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <Select open={open} onOpenChange={setOpen}>
        <SelectTrigger aria-label="Controlled" className="w-60">
          <SelectValue placeholder="Controlled open" />
        </SelectTrigger>
        <SelectContent>
          {option("a", "Alpha")}
          {option("b", "Beta", "Beta is in use.")}
          {option("c", "Gamma")}
        </SelectContent>
      </Select>
    )
  },
}

/** The first option cannot be picked: one select with nothing picked, one with Alpha picked. */
export const FirstOptionBlocked: Story = {
  render: () => (
    <div className="flex gap-2">
      <Select>
        <SelectTrigger id="nothing-picked" aria-label="Nothing Picked" className="w-60">
          <SelectValue placeholder="Nothing picked" />
        </SelectTrigger>
        <SelectContent>
          {option("x", "Xenon", "Xenon is in use.")}
          {option("a", "Alpha")}
          {option("c", "Gamma")}
        </SelectContent>
      </Select>
      <Select defaultValue="a">
        <SelectTrigger id="alpha-picked" aria-label="Alpha Picked" className="w-60">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {option("x", "Xenon", "Xenon is in use.")}
          {option("a", "Alpha")}
          {option("c", "Gamma")}
        </SelectContent>
      </Select>
    </div>
  ),
}

/** An item-aligned list whose picked option cannot be picked any more. */
export const ItemAligned: Story = {
  render: () => (
    <Select defaultValue="b">
      <SelectTrigger aria-label="Aligned" className="w-60">
        <SelectValue />
      </SelectTrigger>
      <SelectContent position="item-aligned">
        {option("a", "Alpha")}
        {option("b", "Beta", "Beta is in use.")}
        {option("c", "Gamma")}
      </SelectContent>
    </Select>
  ),
}

/** A select at the bottom of the screen, with no room for its list below it. */
export const AtTheBottom: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="fixed inset-x-0 bottom-4 flex justify-center">
      <Select>
        <SelectTrigger aria-label="Region" className="w-60">
          <SelectValue placeholder="Pick a region" />
        </SelectTrigger>
        <SelectContent>
          {option("ne", "Northeast")}
          {option("se", "Southeast")}
          {option("mw", "Midwest")}
          {option("sw", "Southwest")}
          {option("w", "West")}
        </SelectContent>
      </Select>
    </div>
  ),
}

/** A select wider than 20rem, as a full-width field in a sheet, set in from the left so a list that opens off center shows. */
export const WideField: Story = {
  render: () => (
    <div className="pl-40">
      <Select defaultValue="resolved">
        <SelectTrigger aria-label="Outcome" className="w-[34rem]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {option("resolved", "Resolved")}
          {option("refunded", "Refunded")}
          {option("escalated", "Escalated")}
        </SelectContent>
      </Select>
    </div>
  ),
}
