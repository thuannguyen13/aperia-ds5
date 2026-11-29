import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
  SelectGroup,
  SelectLabel,
  SelectSeparator,
} from "./select"
import { Button } from "../button/button"
import { Field, FieldDescription, FieldError, FieldLabel } from "../field/field"
import { ReasonTooltip } from "../reason-tooltip/reason-tooltip"

const meta: Meta<typeof Select> = {
  title: "Components/Selection/Select",
  component: Select,
  parameters: { docs: { subcomponents: { SelectTrigger, SelectItem } } },
  // Radix's props, which docgen cannot read: the ones apps set.
  argTypes: {
    value: {
      control: false,
      table: { type: { summary: "string" } },
      description:
        "The picked option's value, for a select the app controls. Pass it with `onValueChange`.",
    },
    defaultValue: {
      control: false,
      table: { type: { summary: "string" } },
      description:
        "The option picked at the start, for a select that keeps its own state.",
    },
    onValueChange: {
      control: false,
      table: { type: { summary: "(value: string) => void" } },
      description: "Called with the value of the option people pick.",
    },
    disabled: {
      control: false,
      table: { type: { summary: "boolean" } },
      description:
        "Stops people from opening or changing the select. It still takes the keyboard focus, so give its reason in a `FieldDescription` under it.",
    },
  },
}

export default meta
type Story = StoryObj<typeof Select>

/** A closed select that opens its options under it. */
export const Default: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-48">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="mango">Mango</SelectItem>
        <SelectItem value="orange">Orange</SelectItem>
      </SelectContent>
    </Select>
  ),
}

/** A select that starts with an option picked. */
export const WithDefaultValue: Story = {
  render: () => (
    <Select defaultValue="banana">
      <SelectTrigger className="w-48">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="mango">Mango</SelectItem>
      </SelectContent>
    </Select>
  ),
}

/** Options under labels. */
export const WithGroups: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-48">
        <SelectValue placeholder="Select timezone" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Americas</SelectLabel>
          <SelectItem value="est">Eastern (EST)</SelectItem>
          <SelectItem value="cst">Central (CST)</SelectItem>
          <SelectItem value="pst">Pacific (PST)</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Europe</SelectLabel>
          <SelectItem value="gmt">London (GMT)</SelectItem>
          <SelectItem value="cet">Berlin (CET)</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
}

/** A shorter trigger for dense layouts. */
export const SmallTrigger: Story = {
  render: () => (
    <Select>
      <SelectTrigger size="sm" className="w-40">
        <SelectValue placeholder="Choose..." />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="a">Option A</SelectItem>
        <SelectItem value="b">Option B</SelectItem>
        <SelectItem value="c">Option C</SelectItem>
      </SelectContent>
    </Select>
  ),
}

/** A select people cannot change, with why in the line under it. The keyboard still reaches it, and a screen reader reads the line with it. */
export const Disabled: Story = {
  render: () => (
    <Field data-disabled className="w-72">
      <FieldLabel htmlFor="contact">Contact</FieldLabel>
      <Select disabled>
        <SelectTrigger
          id="contact"
          className="w-full"
          aria-describedby="contact-reason"
        >
          <SelectValue placeholder="Pick a contact" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="dana">Dana Reyes</SelectItem>
          <SelectItem value="omar">Omar Haddad</SelectItem>
        </SelectContent>
      </Select>
      <FieldDescription id="contact-reason">
        Pick a prospect first.
      </FieldDescription>
    </Field>
  ),
}

const STAGES = [
  { id: "lead", name: "Lead" },
  { id: "qualified", name: "Qualified" },
  { id: "proposal", name: "Proposal" },
  {
    id: "won",
    name: "Won",
    reason: "Add a signed contract before marking the deal won.",
  },
]

/** A short list in a labeled field. Save shows the error when nothing is picked, and an option says why it cannot be picked. */
export const InAField: Story = {
  name: "In a Field",
  render: () => {
    const [stage, setStage] = useState("")
    const [error, setError] = useState<string>()
    return (
      <form
        noValidate
        className="flex w-96 max-w-full flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          setError(stage ? undefined : "Pick a stage.")
        }}
      >
        <Field data-invalid={Boolean(error)}>
          <FieldLabel htmlFor="stage">Stage</FieldLabel>
          <Select
            value={stage}
            onValueChange={(next) => {
              setStage(next)
              setError(undefined)
            }}
          >
            <SelectTrigger
              id="stage"
              className="w-full"
              aria-invalid={Boolean(error)}
            >
              <SelectValue placeholder="Pick a stage" />
            </SelectTrigger>
            <SelectContent>
              {STAGES.map((each) => (
                <SelectItem
                  key={each.id}
                  value={each.id}
                  disabled={Boolean(each.reason)}
                >
                  <ReasonTooltip reason={each.reason}>
                    {each.name}
                  </ReasonTooltip>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError>{error}</FieldError>
        </Field>
        <Button type="submit" className="self-start">
          Save
        </Button>
      </form>
    )
  },
}
