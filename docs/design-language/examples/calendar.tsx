import type { ComponentProps } from "react"
import { Calendar } from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { LiveOptions } from "../blocks"
import { StateCards } from "../states"

// A small grid, so a row of an Options table stays short. November 2026, whichever month it is today.
const MONTH = new Date(2026, 10)
// A fixed today, so the pictures read the same on every day.
const TODAY = new Date(2026, 10, 14)
const small = "surface w-fit [--cell-size:--spacing(6)]"

function Grid(props: ComponentProps<typeof Calendar>) {
  return (
    <Calendar
      defaultMonth={MONTH}
      today={TODAY}
      showOutsideDays={false}
      className={small}
      {...props}
    />
  )
}

const PARTS = [
  <AnatomyPart name="Header">
    The month and year, with an arrow to the previous month and one to the next.
  </AnatomyPart>,
  <AnatomyPart name="Weekdays">
    The row of weekday names above the days.
  </AnatomyPart>,
  <AnatomyPart name="Day">One day of the month. It is a button.</AnatomyPart>,
  <AnatomyPart name="Today">The current day, marked on the grid.</AnatomyPart>,
  <AnatomyPart name="Picked day">A day that was picked.</AnatomyPart>,
  <AnatomyPart name="Neighboring day" optional>
    A day of the month before or after, dimmed, so a week that crosses two
    months stays whole.
  </AnatomyPart>,
]

export const calendarExamples = {
  Modes: (
    <LiveOptions
      items={{
        single: <Grid mode="single" selected={new Date(2026, 10, 12)} />,
        multiple: (
          <Grid
            mode="multiple"
            selected={[
              new Date(2026, 10, 5),
              new Date(2026, 10, 12),
              new Date(2026, 10, 24),
            ]}
          />
        ),
        range: (
          <Grid
            mode="range"
            selected={{
              from: new Date(2026, 10, 9),
              to: new Date(2026, 10, 18),
            }}
          />
        ),
      }}
    />
  ),
  "Caption layouts": (
    <LiveOptions
      items={{
        label: <Grid mode="single" captionLayout="label" />,
        dropdown: <Grid mode="single" captionLayout="dropdown" />,
        "dropdown-months": (
          <Grid mode="single" captionLayout="dropdown-months" />
        ),
        "dropdown-years": <Grid mode="single" captionLayout="dropdown-years" />,
      }}
    />
  ),
  Anatomy: (
    <Anatomy
      story="design-language-examples-anatomy-calendar--month"
      title="A month with a picked day"
      width={340}
      height={340}
      legend={PARTS}
      targets={{
        1: { selector: ".rdp-month_caption", side: "top" },
        2: { selector: ".rdp-weekday", side: "left" },
        3: { selector: 'td[data-day="2026-11-08"] button', side: "left" },
        4: { selector: "td[data-today=true] button", side: "right" },
        5: { selector: "button[data-selected-single=true]", side: "right" },
        6: { selector: 'td[data-day="2026-12-05"] button', side: "right" },
      }}
    />
  ),
  // The live states sit under Behavior's states table.
  "States and feedback": (
    <StateCards
      items={[
        {
          label: "Today, and a picked day",
          node: <Grid mode="single" selected={new Date(2026, 10, 24)} />,
        },
        {
          label: "A span, with its start and end",
          node: (
            <Grid
              mode="range"
              selected={{
                from: new Date(2026, 10, 9),
                to: new Date(2026, 10, 18),
              }}
            />
          ),
        },
        {
          label: "Days that cannot be picked",
          node: (
            <Grid mode="single" disabled={{ before: new Date(2026, 10, 10) }} />
          ),
        },
      ]}
    />
  ),
}
