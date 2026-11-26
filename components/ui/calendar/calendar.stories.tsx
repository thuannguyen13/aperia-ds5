import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Calendar } from "./calendar"
import type { DateRange } from "react-day-picker"

const meta: Meta<typeof Calendar> = {
  title: "Components/Selection/Calendar",
  component: Calendar,
  tags: ["autodocs"],
  // react-day-picker's props, which docgen cannot read: the ones apps set.
  argTypes: {
    buttonVariant: {
      control: false,
      table: {
        type: {
          summary:
            '"default" | "outline" | "secondary" | "ghost" | "destructive" | "link"',
        },
        defaultValue: { summary: '"ghost"' },
      },
      description: "The variant of the buttons that move between months.",
    },
    mode: {
      control: false,
      table: { type: { summary: '"single" | "multiple" | "range"' } },
      description: "Picks one day, several days, or a span of days.",
    },
    selected: {
      control: false,
      table: { type: { summary: "Date | Date[] | DateRange" } },
      description: "The picked day or days, in the shape that `mode` takes.",
    },
    onSelect: {
      control: false,
      table: { type: { summary: "(selected) => void" } },
      description: "Called with the new pick.",
    },
    numberOfMonths: {
      control: false,
      table: { type: { summary: "number" }, defaultValue: { summary: "1" } },
      description: "How many months show side by side.",
    },
    captionLayout: {
      control: false,
      table: {
        type: { summary: '"label" | "dropdown"' },
        defaultValue: { summary: '"label"' },
      },
      description:
        "Shows the month and year as text, or as dropdowns to jump to one.",
    },
    showOutsideDays: {
      control: false,
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
      description: "Shows the days of the neighboring months in the grid.",
    },
  },
}

export default meta
type Story = StoryObj<typeof Calendar>

/** One day, picked from the month grid. */
export const Default: Story = {
  render: () => {
    const [date, setDate] = React.useState<Date | undefined>(new Date())
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="w-fit surface"
      />
    )
  },
}

/** A span of days across two months, where the first pick sets the start and the second sets the end. */
export const RangeSelection: Story = {
  render: () => {
    const [range, setRange] = React.useState<DateRange | undefined>()
    return (
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
        numberOfMonths={2}
        className="w-fit surface"
      />
    )
  },
}

/** Dropdowns for the month and the year, to jump far. */
export const WithDropdownCaption: Story = {
  render: () => {
    const [date, setDate] = React.useState<Date | undefined>(new Date())
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        captionLayout="dropdown"
        className="w-fit surface"
      />
    )
  },
}

/** Only the days of the shown month. */
export const NoOutsideDays: Story = {
  render: () => {
    const [date, setDate] = React.useState<Date | undefined>()
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        showOutsideDays={false}
        className="w-fit surface"
      />
    )
  },
}
