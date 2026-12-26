# Date Picker

A date picker helps users choose a day, or a span of days, from a calendar, with no date to mistype.

## When to use

Use a date picker when both of these hold:
- The value is one day, or one span with a start and an end.
- A calendar helps users choose it, because the day sits in a month or a week they can see, or because some days cannot be picked.

It fits a task's due date, an opportunity's expected close, and the day a figure was counted. A span fits a report's period, such as the days a request was made.

## When not to use

- For a month grid that stays open on the page, instead of opening from a field, use a [Calendar](calendar.md).
- For a few ready-made spans, such as This Quarter or Last 12 Months, use a [Select](select.md). A date picker fits a span that users set themselves.
- For a list's own day filter, use the [List Toolbar](list-toolbar.md), which holds the range picker and applies it at once.
- For a value that is not a day, such as a time of day or an amount, use an [Input](input.md) or a [Money Input](money-input.md).

## Principles

- **Dates read as they do everywhere.** A picked day reads MM/DD/YYYY and a span as From and To, so dates match every other screen of the app.
- **A span can be open at either end.** Users can set a start with no end, or an end with no start.

## Behavior

### Layout and sizing

- The calendar opens under the field, lined up with its start edge. It is as wide as its month, not as wide as the field, and a span shows two months side by side.
- On a phone, a span shows one month at a time.
- On a touch screen, the date picker looks 36px tall and takes taps on 40px, and each day and arrow of its calendar is 36px wide and tall. With a mouse, it is 32px.
- The month and year are lists in the calendar's header. The year list runs from 100 years back to 10 ahead, or only across the allowed days, when the app sets them.
- Today is the day in Chicago, whatever the browser's time zone, so every person and every app sees the same today.

### Interaction

- A click on the field, or Enter or Space while it has focus, opens the calendar. Focus moves to the picked day, or to today when no day is picked.
- Inside the calendar, the keys that move between days, weeks, months, and years work as they do on a [Calendar](calendar.md).
- A pick with Enter or a click closes the calendar and returns focus to the field.
- Picking the picked day again keeps it and closes the calendar, as any pick does. In a field of one day, only Clear empties the field.
- Tab leaves the day grid for Clear, then the previous and next month buttons, then the month and year lists. Clear shows only while a day is picked.
- Clear empties the field, closes the calendar, and returns focus to the field.
- Escape closes the calendar and returns focus to the field. A click outside closes it too, and focus stays where users clicked.
- In a span, the first pick sets the start and leaves the end open, and the second sets the end. The calendar stays open after both, and closes with Escape, a click outside, or Clear.
- In a span with both ends set, a pick before the start moves the start, and any other pick moves the end.
- In a span with only its start, a pick before it makes that day the start and the old start the end. In a span with only its end, a pick on or before that end sets the start. A pick after that end starts a new span with its end open.
- A day outside the allowed days is dimmed and cannot be picked, and the month and year lists do not reach a month or year outside them. A saved day outside them still shows in the field.
- A screen reader hears the field as a button that opens a dialog, named by its label and then its day, or "No date" while none is picked. It hears each day with its full date and whether it is selected or today.
- A disabled field shows its day, does not open, and takes no focus.

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| Empty | The format, MM/DD/YYYY, in muted text | Open the calendar and pick a day |
| Picked | The day, as MM/DD/YYYY | Open the calendar, pick another day, or clear it |
| Span with an open end | "From 11/01/2026", or "Until 11/30/2026" | Open the calendar and set the other end |
| Open | The calendar under the field, with focus on the picked day or today | Move, pick, clear, or close |
| Invalid | A red border, with the error under the field | Pick a day |
| Disabled | The field dimmed, with its day or its format | Read it. The field takes no focus. |
| A day that cannot be picked | The day dimmed in the calendar | Pick another day |

## The app decides

- Which fields take a day, and which take a span.
- Which days can be picked, such as only days that have passed.
- Whether a span may keep an end open.
- The words of the label, and of a description under the field.
- Whether the field must be filled before the form saves, and the words of its error.
- How wide a date picker is, outside a form.

## Options

### Modes

| Mode | What it holds | For |
|---|---|---|
| `single` | One day | A date a record has, such as a task's due date |
| `range` | A start and an end, either one open | A period, such as the days a request was made |

## Choosing a mode

The rules run in order, and the first one that fits decides.

| Rule, in order | Why |
|---|---|
| Use `range` for a period with a start and an end. | Either end can stay empty, so one field covers "since" and "until". |
| Use `single` for every other date. | One pick closes the calendar. |

## Rules

### Pick every date with the Date Picker

Use a Date Picker for every date, whether it is a form field or a filter. A native date input shows a different calendar in each browser, and its today is the browser's day, not the library's.

- **Do:** Use a Date Picker for a task's due date.
- **Don't:** Use a native date input for a due date or a report's period.

## Composition

- Write dates as [Copy](../foundations/copy.md) sets. A date picker in a form is as wide as the controls above and below it, so their borders line up.
- A date field is a `DatePicker` in a [`Field`](field.md), with a `FieldLabel` for its `id`, or an `aria-label` when no label shows. A `FieldDescription` or `FieldError` goes under it. See [Accessibility](../foundations/accessibility.md).
- `value` and `onChange` are YYYY-MM-DD days, and "" for none. A range's value is `{ from, to }`, with "" for an open end.
- `min` and `max` are YYYY-MM-DD days that disable the days outside them. Pass `getToday()` from `aperia-ds5/format` as `max` for a day that has passed. See the rule to prevent an error on [Errors and Validation](../foundations/errors-and-validation.md).
- The calendar is a [`Calendar`](calendar.md) in a [`Popover`](popover.md). The picker adds Clear and the month and year lists.
- Format a saved day with `formatDate` from `aperia-ds5/format`, so it reads as the field does.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:d351c5a31a4d -->

## Usage

```tsx
import { DatePicker } from "aperia-ds5"
```

```tsx
<DatePicker aria-label="Due Date" value={day} onChange={setDay} />
```

## Examples

### Default

A field holding one day, which opens the calendar on that day.

```tsx
import { useState } from "react"
import { DatePicker } from "aperia-ds5"

export function DatePickerDemo() {
  const [day, setDay] = useState("2026-11-25")
  return <DatePicker aria-label="Due Date" value={day} onChange={setDay} />
}
```

### Empty

With no day picked, the field shows the date format.

```tsx
import { useState } from "react"
import { DatePicker } from "aperia-ds5"

export function DatePickerEmpty() {
  const [day, setDay] = useState("")
  return <DatePicker aria-label="Due Date" value={day} onChange={setDay} />
}
```

### Date Range

A span of days, where the first pick sets the start and the second sets the end.

```tsx
import { useState } from "react"
import { type DayRange, DatePicker } from "aperia-ds5"

export function DatePickerDateRange() {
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
}
```

### Open End

A span with only its start picked, which leaves its end open.

```tsx
import { useState } from "react"
import { type DayRange, DatePicker } from "aperia-ds5"

export function DatePickerOpenEnd() {
  const [range, setRange] = useState<DayRange>({ from: "2026-11-01", to: "" })
  return (
    <DatePicker
      mode="range"
      aria-label="Requested"
      value={range}
      onChange={setRange}
    />
  )
}
```

### Open Start

A saved span with only its end, such as a filter saved before.

```tsx
import { useState } from "react"
import { type DayRange, DatePicker } from "aperia-ds5"

export function DatePickerOpenStart() {
  const [range, setRange] = useState<DayRange>({ from: "", to: "2026-11-30" })
  return (
    <DatePicker
      mode="range"
      aria-label="Requested"
      value={range}
      onChange={setRange}
    />
  )
}
```

### Disabled

A disabled field shows its day and does not open.

```tsx
import { DatePicker } from "aperia-ds5"

export function DatePickerDisabled() {
  return (
    <DatePicker
      aria-label="Due Date"
      disabled
      value="2026-11-25"
      onChange={() => {}}
    />
  )
}
```

### In a Form

Beside a Select in a form, with the same text, icon, height, and error look.

```tsx
import { useState } from "react"
import {
  FieldGroup,
  Field,
  FieldLabel,
  DatePicker,
  FieldDescription,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  FieldError,
} from "aperia-ds5"

export function DatePickerInAForm() {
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
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` | `"single" \| "range"` | `"single"` | Picks one day, or a span of days. |
| `value` (required) | `string \| { from: string; to: string }` |  | The picked day, as YYYY-MM-DD, or { from, to } for a range. "" for none. |
| `onChange` (required) | `(value: string \| DayRange) => void` |  | Called with the new day, or the new range. |
| `placeholder` | `string` |  | Shown while nothing is picked. Defaults to the date format. |
| `disabled` | `boolean` |  | Stops the field from opening. |
| `min` | `string` |  | The first day that can be picked, as YYYY-MM-DD. The calendar disables the days before it. |
| `max` | `string` |  | The last day that can be picked, as YYYY-MM-DD, such as `getToday()` for a day that has passed. The calendar disables the days after it. |
