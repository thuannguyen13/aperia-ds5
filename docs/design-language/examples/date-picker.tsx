import { useState } from "react"
import { DatePicker, Field, FieldLabel, Input, type DayRange } from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"

// A picker that holds its own day, as an app's form state would.
function Day({ id, label }: { id?: string; label?: string }) {
  const [day, setDay] = useState("2026-12-04")
  return (
    <DatePicker
      id={id}
      aria-label={label}
      className="w-52"
      value={day}
      onChange={setDay}
    />
  )
}

function Span() {
  const [range, setRange] = useState<DayRange>({
    from: "2026-11-01",
    to: "",
  })
  return (
    <DatePicker
      mode="range"
      aria-label="Requested"
      className="w-52"
      value={range}
      onChange={setRange}
    />
  )
}

export const datePickerExamples = {
  Modes: (
    <LiveOptions
      items={{
        single: <Day label="Due Date" />,
        range: <Span />,
      }}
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
  "Label every date picker": (
    <DoDont
      good={
        <Field className="w-52">
          <FieldLabel htmlFor="due-date">Due Date</FieldLabel>
          <Day id="due-date" />
        </Field>
      }
      bad={<Day />}
      badNote="no label: a screen reader says only the day"
    />
  ),
}
