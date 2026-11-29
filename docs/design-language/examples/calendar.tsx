import type { ComponentProps } from "react"
import { Calendar } from "aperia-ds5"
import { LiveOptions } from "../blocks"

// A small grid, so a row of an Options table stays short. November 2026, whichever month it is today.
const MONTH = new Date(2026, 10)
const small = "surface w-fit [--cell-size:--spacing(6)]"

function Grid(props: ComponentProps<typeof Calendar>) {
  return (
    <Calendar
      defaultMonth={MONTH}
      showOutsideDays={false}
      className={small}
      {...props}
    />
  )
}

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
}
