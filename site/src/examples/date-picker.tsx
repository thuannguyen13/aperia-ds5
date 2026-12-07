import { useState } from "react"
import {
  DatePicker,
  Field,
  FieldDescription,
  FieldError,
  Input,
} from "aperia-ds5"
import type { DayRange } from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont, LiveOptions } from "../blocks"
import { StateTable } from "../states"

const PARTS = [
  <AnatomyPart name="Field">
    The button that shows the picked day, or the date format while none is
    picked, and opens the calendar.
  </AnatomyPart>,
  <AnatomyPart name="Calendar icon">
    The icon at the end of the field that shows it opens a calendar.
  </AnatomyPart>,
  <AnatomyPart name="Calendar">
    The panel under the field that holds the month.
  </AnatomyPart>,
  <AnatomyPart name="Header">
    The month and year, as lists that jump to another month or year, between the
    arrows to the previous and the next month.
  </AnatomyPart>,
  <AnatomyPart name="Today">The current day, marked on the grid.</AnatomyPart>,
  <AnatomyPart name="Picked day">The day the field holds.</AnatomyPart>,
  <AnatomyPart name="Clear button" optional>
    The button under the calendar that empties the field. It shows while a day
    is picked.
  </AnatomyPart>,
]

// A picker that holds its own day, as an app's form state would.
function Day({
  id,
  label,
  start = "2026-12-04",
  className = "w-52",
  ...props
}: {
  id?: string
  label?: string
  start?: string
  className?: string
  disabled?: boolean
  "aria-invalid"?: boolean
  "aria-describedby"?: string
}) {
  const [day, setDay] = useState(start)
  return (
    <DatePicker
      id={id}
      aria-label={label}
      className={className}
      value={day}
      onChange={setDay}
      {...props}
    />
  )
}

function Span({
  start = { from: "2026-11-01", to: "" },
  className = "w-52",
}: {
  start?: DayRange
  className?: string
}) {
  const [range, setRange] = useState<DayRange>(start)
  return (
    <DatePicker
      mode="range"
      aria-label="Requested"
      className={className}
      value={range}
      onChange={setRange}
    />
  )
}

// A cell of the States row: the real picker in each state.
const cell = (children: React.ReactNode) => (
  <Field className="w-44 text-left">{children}</Field>
)

export const datePickerExamples = {
  Modes: (
    <LiveOptions
      items={{
        single: <Day label="Due Date" />,
        range: <Span />,
      }}
    />
  ),
  Anatomy: (
    <Anatomy
      readingOrder={false}
      readingOrderReason="Today and the picked day sit where their dates fall in the month, so their places change with the data."
      story="design-language-examples-anatomy-date-picker--open"
      title="A Due Date field, open"
      width={420}
      height={360}
      legend={PARTS}
      targets={{
        1: {
          selector: "[data-slot=date-picker]",
          side: "top",
          align: "start",
        },
        2: {
          selector: "[data-slot=date-picker] > svg",
          side: "top",
          align: "end",
        },
        3: {
          selector: "[data-slot=popover-content]",
          side: "left",
          align: "end",
        },
        4: { selector: ".rdp-nav", side: "left" },
        5: { selector: "td[data-today=true] button", side: "right" },
        6: { selector: "button[data-selected-single=true]", side: "right" },
        7: {
          selector: "[data-slot=popover-content] > div:last-child > button",
          side: "bottom",
          align: "end",
        },
      }}
    />
  ),
  // The live states sit under Behavior's states table.
  "States and feedback": (
    <StateTable
      states={["Empty", "Picked", "Invalid", "Disabled"]}
      rows={[
        {
          cells: [
            cell(<Day label="Due Date" start="" className="w-full" />),
            cell(<Day label="Due Date" className="w-full" />),
            cell(
              <>
                <Day
                  label="Due Date"
                  start=""
                  className="w-full"
                  aria-invalid
                  aria-describedby="due-error"
                />
                <FieldError id="due-error">Pick a due date.</FieldError>
              </>
            ),
            cell(
              <>
                <Day
                  label="Due Date"
                  className="w-full"
                  disabled
                  aria-describedby="due-reason"
                />
                <FieldDescription id="due-reason">
                  Set by the plan.
                </FieldDescription>
              </>
            ),
          ],
        },
      ]}
    />
  ),
  "Pick every date with the Date Picker": (
    <DoDont
      good={<Day label="Due Date" />}
      goodNote="the library's calendar, in every browser"
      bad={
        <Input
          type="date"
          aria-label="Due Date"
          defaultValue="2026-12-04"
          className="w-52"
        />
      }
      badNote="the browser's own calendar"
    />
  ),
}
