import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { DatePicker, type DayRange } from "./date-picker"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "../field/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select/select"

const meta: Meta<typeof DatePicker> = {
  title: "Components/Selection/Date Picker",
  component: DatePicker,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
  argTypes: {
    // Docgen reads the descriptions from the component's types; it prints a union as "union", so the types are spelled
    // out here.
    mode: {
      control: "radio",
      options: ["single", "range"],
      table: { type: { summary: '"single" | "range"' } },
    },
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
    value: {
      control: false,
      table: { type: { summary: "string | { from: string; to: string }" } },
    },
    onChange: {
      control: false,
      table: { type: { summary: "(value: string | DayRange) => void" } },
    },
  },
}

export default meta
type Story = StoryObj<typeof DatePicker>

// The code Default shows, and the page's Usage: one day, as an app holds it.
function DatePickerDemo() {
  const [day, setDay] = useState("2026-11-25")
  return <DatePicker aria-label="Due Date" value={day} onChange={setDay} />
}

// The controls drive Default. Each mode keeps its own value in state, so switching mode never hands the field a value of
// the other shape.
type PlaygroundArgs = {
  mode?: "single" | "range"
  placeholder?: string
  disabled?: boolean
}

/** A field holding one day, which opens the calendar on that day. */
export const Default: StoryObj<PlaygroundArgs> = {
  args: { mode: "single", disabled: false },
  parameters: { docs: { codeFrom: DatePickerDemo } },
  render: function Render({ mode, placeholder, disabled }) {
    const [day, setDay] = useState("2026-11-25")
    const [range, setRange] = useState<DayRange>({
      from: "2026-11-01",
      to: "2026-11-30",
    })
    return mode === "range" ? (
      <DatePicker
        mode="range"
        aria-label="Due Date"
        placeholder={placeholder}
        disabled={disabled}
        value={range}
        onChange={setRange}
      />
    ) : (
      <DatePicker
        aria-label="Due Date"
        placeholder={placeholder}
        disabled={disabled}
        value={day}
        onChange={setDay}
      />
    )
  },
}

/** With no day picked, the field shows the date format. */
export const Empty: Story = {
  render: function Render() {
    const [day, setDay] = useState("")
    return <DatePicker aria-label="Due Date" value={day} onChange={setDay} />
  },
}

/** A span of days, where the first pick sets the start and the second sets the end. */
export const DateRange: Story = {
  render: function Render() {
    const [range, setRange] = useState<DayRange>({
      from: "2026-11-01",
      to: "2026-11-30",
    })
    return (
      <DatePicker
        mode="range"
        aria-label="Requested"
        value={range}
        onChange={setRange}
      />
    )
  },
}

/** A span with only its start picked, which leaves its end open. */
export const OpenEnd: Story = {
  render: function Render() {
    const [range, setRange] = useState<DayRange>({ from: "2026-11-01", to: "" })
    return (
      <DatePicker
        mode="range"
        aria-label="Requested"
        value={range}
        onChange={setRange}
      />
    )
  },
}

/** A saved span with only its end, such as a filter saved before. */
export const OpenStart: Story = {
  render: function Render() {
    const [range, setRange] = useState<DayRange>({ from: "", to: "2026-11-30" })
    return (
      <DatePicker
        mode="range"
        aria-label="Requested"
        value={range}
        onChange={setRange}
      />
    )
  },
}

/** Open, with a value: the month and year lists in the caption, and Clear under the calendar. */
export const Open: Story = {
  tags: ["!autodocs"],
  parameters: { layout: "padded" },
  render: function Render() {
    const [day, setDay] = useState("2026-11-25")
    return (
      <div className="h-96">
        <DatePicker aria-label="Due Date" value={day} onChange={setDay} />
      </div>
    )
  },
  play: async ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>("[data-slot=date-picker]")?.click()
  },
}

/** A disabled field shows its day and does not open. */
export const Disabled: Story = {
  render: () => (
    <DatePicker
      aria-label="Due Date"
      disabled
      value="2026-11-25"
      onChange={() => {}}
    />
  ),
}

/** Beside a Select in a form, with the same text, icon, height, and error look. */
export const InAForm: Story = {
  name: "In a Form",
  render: () => {
    const [day, setDay] = useState("")
    const [due, setDue] = useState("")
    return (
      <FieldGroup className="w-64">
        <Field>
          <FieldLabel htmlFor="starts">Start Date</FieldLabel>
          <DatePicker id="starts" value={day} onChange={setDay} />
          <FieldDescription>The first day the plan is billed.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="cycle">Billing Cycle</FieldLabel>
          <Select defaultValue="monthly">
            <SelectTrigger id="cycle">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field data-invalid>
          <FieldLabel htmlFor="due">Due Date</FieldLabel>
          <DatePicker
            id="due"
            aria-invalid
            aria-describedby="due-error"
            value={due}
            onChange={setDue}
          />
          <FieldError id="due-error">Pick a due date.</FieldError>
        </Field>
        <Field data-invalid>
          <FieldLabel htmlFor="term">Term</FieldLabel>
          <Select>
            <SelectTrigger id="term" aria-invalid aria-describedby="term-error">
              <SelectValue placeholder="Select a term" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="12">12 months</SelectItem>
              <SelectItem value="24">24 months</SelectItem>
            </SelectContent>
          </Select>
          <FieldError id="term-error">Pick a term.</FieldError>
        </Field>
      </FieldGroup>
    )
  },
}
