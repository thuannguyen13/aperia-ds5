# Calendar

A calendar lets people see a month's days together and pick a day, several days, or a span.

## When to use

Use a calendar when both of these hold:
- People need to see the month around a day, such as which weekday it falls on and what sits beside it.
- The grid belongs on the screen itself, in a card or a side column, not behind a field.

It fits picking separate days from one month, such as the days a schedule skips, and a span shown across two months.

## When not to use

- For a day or a span in a form field, which opens a calendar and closes it after the pick, use a [Date Picker](date-picker.md). It also adds a Clear button, today in Chicago, and a first and last allowed day.

## Principles

- A calendar on a page sits in a card, because it has no surface of its own and shows what it sits on. See [Card](card.md).
- The days of the neighboring months show dimmed around the month, so a week that crosses two months stays whole.
- The current day is marked on the grid, and a picked day stands out from it.

## Behavior

### Layout and sizing

- A calendar shows one month, as wide as its seven columns of days. It does not stretch to fill the card around it.
- A span can show two months side by side. On a phone they stack, one above the other, so the calendar grows taller instead of wider.
- The header shows the month and year with an arrow to each side, or the month and year as lists that jump to another one.
- The year list runs from 100 years back to the current year, unless the app sets the first and last month.

### Interaction

- Tab reaches the previous month button, then the next month button, then one day of the grid, which is the picked day or today. The grid is one Tab stop, and the arrow keys move inside it.
- The arrow keys move one day or one week. Page Up and Page Down move one month, with Shift one year. Home and End move to the start and end of the week.
- Enter, Space, or a click picks the focused day.
- Picking the picked day again unpicks it.
- With several days, each pick adds a day, and picking a picked day removes it.
- In a span, the first pick marks one day as both start and end. The second pick sets the end, and the days between are marked. A pick before the start becomes the new start, and any other pick moves the end.
- A day that cannot be picked is dimmed and does nothing when picked. The month arrow toward a month outside the allowed months is disabled, and the year list leaves out years outside them.
- A screen reader hears each day with its full date, whether it is selected, and "Today" for the current day. It hears the arrows as "Go to the Previous Month" and "Go to the Next Month".

### States and feedback

| State | What people see | What people can do |
|---|---|---|
| Today | The current day marked on the grid | Pick it like any day |
| Picked | The day, or each of the days, stands out | Pick it again to unpick it |
| Span | The start and end stand out, and the days between are marked | Pick a day to move the start or the end |
| A day of a neighboring month | The day dimmed, beside the month's own days | Pick it like any day |
| A day that cannot be picked | The day dimmed | Pick another day |

## The app decides

- Which days are picked, and what picking one does.
- Which days cannot be picked.
- Whether the days of the neighboring months show.
- Whether a span shows two months.
- Whether the header moves by arrows or by lists, and the first and last month it reaches.

## Options

### Modes

| Mode | What it holds | For |
|---|---|---|
| `single` | One day | One day that people see among its neighbors |
| `multiple` | Several separate days | Days that need not touch, such as the days a schedule skips |
| `range` | A start and an end | A span, such as a period across two months |

### Caption layouts

| Layout | What the header shows | For |
|---|---|---|
| `label` | The month and year as text, with an arrow to each side | A calendar where people pick near the shown month |
| `dropdown` | The month and the year as lists | A calendar where people pick a day years away |
| `dropdown-months` | The month as a list, the year as text | A calendar that covers one year |
| `dropdown-years` | The year as a list, the month as text | A calendar where people jump years and move by month with the arrows |

## Choosing a mode

| Rule | Why |
|---|---|
| Use `range` for a span with a start and an end. | The days between the ends are marked, so people see the whole span. |
| Use `multiple` for days that need not touch. | Each pick adds or removes one day. |
| Use `single` for one day. | A pick replaces the last one. |

## Choosing a caption layout

| Rule | Why |
|---|---|
| Use `label` when people pick near the shown month. | The arrows move one month at a time, which is quick for a day close by. |
| Use `dropdown` when people pick a day years away. | The lists reach a far month in two picks. |
| Use `dropdown-months` or `dropdown-years` only when the other list would offer nothing, such as `dropdown-months` for a calendar limited to one year. | A list with one entry is a control that does nothing. |

## Composition

- A calendar on a page sits in a [`Card`](card.md). A date field in a form is a [`DatePicker`](date-picker.md), which holds this calendar in a [`Popover`](popover.md).
- `selected` takes the shape of `mode`, which is a `Date`, an array of dates, or `{ from, to }`, and `onSelect` hands the app the same shape.
- A span with two months takes `numberOfMonths={2}`. The header takes `captionLayout`.
- `disabled` takes the days that cannot be picked, such as `{ before: date }`. `startMonth` and `endMonth` set the first and last month, which the arrows and the year list stop at. A dropdown header with no `endMonth` offers no year after the current one.
- A calendar used on its own marks the browser's today. Pass `today` a `Date` built from `today()` in `aperia-ds5/format`, so it marks the library's day in Chicago, as a Date Picker does.
- `showOutsideDays={false}` hides the days of the neighboring months.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:1885f28854c6 -->

## Usage

```tsx
import { Calendar } from "aperia-ds5"
```

```tsx
<Calendar
  mode="single"
  selected={date}
  onSelect={setDate}
  className="w-fit surface"
/>
```

## Examples

### Default

One day, picked from the month grid.

```tsx
import * as React from "react"
import { Calendar } from "aperia-ds5"

export function CalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      className="w-fit surface"
    />
  )
}
```

### Range Selection

A span of days across two months, where the first pick sets the start and the second sets the end.

```tsx
import * as React from "react"
import { type DateRange } from "react-day-picker"
import { Calendar } from "aperia-ds5"

export function CalendarRangeSelection() {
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
}
```

### With Dropdown Caption

Dropdowns for the month and the year, to jump far.

```tsx
import * as React from "react"
import { Calendar } from "aperia-ds5"

export function CalendarWithDropdownCaption() {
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
}
```

### No Outside Days

Only the days of the shown month.

```tsx
import * as React from "react"
import { Calendar } from "aperia-ds5"

export function CalendarNoOutsideDays() {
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
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `buttonVariant` | `"default" \| "outline" \| "secondary" \| "ghost" \| "destructive" \| "link"` | `"ghost"` | The variant of the buttons that move between months. |
| `showOutsideDays` | `boolean` | `true` | Shows the days of the neighboring months in the grid. |
| `captionLayout` | `"label" \| "dropdown"` | `"label"` | Shows the month and year as text, or as dropdowns to jump to one. |
| `mode` | `"single" \| "multiple" \| "range"` |  | Picks one day, several days, or a span of days. |
| `selected` | `Date \| Date[] \| DateRange` |  | The picked day or days, in the shape that `mode` takes. |
| `onSelect` | `(selected) => void` |  | Called with the new pick. |
| `numberOfMonths` | `number` | `1` | How many months show side by side. |
