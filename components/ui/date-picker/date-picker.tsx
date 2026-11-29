"use client"

import * as React from "react"
import { CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { dayRangeLabel, formatDate } from "@/lib/format"
import { Button } from "../button/button"
import { Calendar } from "../calendar/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "../popover/popover"
import { OutsideField, useFieldControl } from "../field/field-control"

/** A span of days, each YYYY-MM-DD or "" to leave that end open. */
export type DayRange = { from: string; to: string }

type DatePickerProps = Omit<
  React.ComponentProps<"button">,
  "value" | "onChange" | "children"
> & {
  /** Picks one day, or a span of days. */
  mode?: "single" | "range"
  /** The picked day, as YYYY-MM-DD, or { from, to } for a range. "" for none. */
  value: string | DayRange
  /** Called with the new day, or the new range. */
  onChange: (value: never) => void
  /** Shown while nothing is picked. Defaults to the date format. */
  placeholder?: string
  /** Stops the field from opening. */
  disabled?: boolean
  /** The first day that can be picked, as YYYY-MM-DD. The calendar disables the days before it. */
  min?: string
  /** The last day that can be picked, as YYYY-MM-DD, such as `today()` for a day that has passed. The calendar disables the days after it. */
  max?: string
}

type DatePickerSingleProps = Omit<
  DatePickerProps,
  "mode" | "value" | "onChange"
> & {
  mode?: "single"
  value: string
  onChange: (day: string) => void
}

type DatePickerRangeProps = Omit<
  DatePickerProps,
  "mode" | "value" | "onChange"
> & {
  mode: "range"
  value: DayRange
  onChange: (range: DayRange) => void
}

// A YYYY-MM-DD day as the calendar's local midnight, and back. Not through `dayOf`, which reads the day in Dallas: the
// calendar's midnight is the browser's, and in a zone ahead of Dallas it falls on the day before there.
const toDate = (day: string) => {
  if (!day) return undefined
  const [y, m, d] = day.split("-").map(Number)
  return new Date(y, m - 1, d)
}
const toDay = (date: Date | undefined) =>
  date
    ? `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
    : ""

/**
 * A field that opens a calendar to pick a day, or a span of days with `mode="range"`. It holds nothing itself: `value`
 * and `onChange` are YYYY-MM-DD days, "" for none. A range's first pick sets its start and leaves its end open; the
 * second sets the end. Clear, under the calendar while there is a value, empties it. The month and year are lists in the
 * calendar's caption, so a far date is a few clicks away. Its accessible name is its label, then the date shown, or
 * "No date" while there is none; the label is an `aria-label`, an `aria-labelledby`, or a `FieldLabel` for its `id`.
 */
function DatePicker(props: DatePickerSingleProps): React.JSX.Element
function DatePicker(props: DatePickerRangeProps): React.JSX.Element
function DatePicker({
  mode = "single",
  value,
  onChange,
  placeholder,
  min,
  max,
  className,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ref,
  ...props
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  // Aperia: in a Field, its help text and error describe the field's button, and a disabled one dims the field's label.
  const describedBy = useFieldControl(props["aria-describedby"], props.disabled)
  // Aperia: a label (an `aria-label`, `aria-labelledby`, or a <label> for its `id`) would replace the date as the
  // button's name, so a screen reader would hear "Due Date, button" and never the day. The name is the label, then the
  // shown date, or "No date" while there is none.
  const uid = React.useId()
  const ownLabelId = `${uid}-label`
  const valueId = `${uid}-value`
  const trigger = React.useRef<HTMLButtonElement>(null)
  const setTrigger = (node: HTMLButtonElement | null) => {
    trigger.current = node
    if (typeof ref === "function") ref(node)
    else if (ref) ref.current = node
  }
  const [forLabels, setForLabels] = React.useState("")
  React.useLayoutEffect(() => {
    if (ariaLabel || ariaLabelledBy || !props.id) return setForLabels("")
    // The <label for> elements of its id, which `labels` finds. Each gets an id, if it has none, to be named by it.
    const labels = Array.from(trigger.current?.labels ?? [])
    labels.forEach((label, index) => {
      if (!label.id) label.id = `${uid}-for-${index}`
    })
    setForLabels(labels.map((label) => label.id).join(" "))
  }, [ariaLabel, ariaLabelledBy, props.id, uid])
  const labelledBy = ariaLabel ? ownLabelId : ariaLabelledBy || forLabels
  const range = mode === "range" ? (value as DayRange) : null
  const day = mode === "range" ? "" : (value as string)
  const shown = range
    ? dayRangeLabel(range.from || null, range.to || null)
    : day && formatDate(day)
  const set = (next: string | DayRange) =>
    (onChange as (next: string | DayRange) => void)(next)
  // Aperia: `min` and `max` disable the days outside them, and the month and year lists stop at their months. A value
  // outside them, from the app's own state, still shows, for the app's own check to report. Without them the lists
  // reach the Calendar's default, 100 years back and 10 ahead, and today is the library's day (in Chicago), both from
  // the Calendar.
  const limits = [
    ...(min ? [{ before: toDate(min) as Date }] : []),
    ...(max ? [{ after: toDate(max) as Date }] : []),
  ]
  const caption = {
    captionLayout: "dropdown",
    ...(min && { startMonth: toDate(min) }),
    ...(max && { endMonth: toDate(max) }),
    disabled: limits.length ? limits : undefined,
  } as const

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          data-slot="date-picker"
          className={cn(
            // Aperia: the field look (as Input and SelectTrigger) on shadcn's outline trigger.
            "justify-start text-left font-normal hover:bg-control disabled:cursor-not-allowed disabled:bg-foreground/4 disabled:text-muted-foreground/70 disabled:opacity-100 aria-expanded:bg-control dark:disabled:bg-control dark:disabled:text-foreground dark:disabled:opacity-50 [&>svg]:text-muted-foreground",
            className
          )}
          {...props}
          ref={setTrigger}
          aria-labelledby={labelledBy ? `${labelledBy} ${valueId}` : undefined}
          aria-describedby={describedBy}
        >
          {shown ? (
            <span id={valueId}>{shown}</span>
          ) : (
            <span className="text-muted-foreground">
              {placeholder ?? (range ? "MM/DD/YYYY–MM/DD/YYYY" : "MM/DD/YYYY")}
            </span>
          )}
          {/* The name's parts that do not show. A hidden element still names what points at it. */}
          {ariaLabel && (
            <span id={ownLabelId} hidden>
              {ariaLabel}
            </span>
          )}
          {!shown && (
            <span id={valueId} hidden>
              {range ? "No dates" : "No date"}
            </span>
          )}
          {/* Aperia: at the right end, where SelectTrigger keeps its chevron. */}
          <CalendarIcon
            data-icon="inline-end"
            className="pointer-events-none ml-auto size-4 text-muted-foreground"
          />
        </Button>
      </PopoverTrigger>
      <OutsideField>
        <PopoverContent
          className="w-auto gap-0 p-0"
          align="start"
          // Aperia: focus lands on the picked day, or today, not on the previous month button. The calendar keeps that
          // day in the tab order (tabindex 0). Focused here, not by the calendar's `autoFocus`, which fires before the
          // popover takes focus over a sheet or dialog, whose focus trap then takes it back.
          onOpenAutoFocus={(event) => {
            event.preventDefault()
            ;(event.currentTarget as HTMLElement)
              .querySelector<HTMLElement>("td[data-day] button[tabindex='0']")
              ?.focus()
          }}
        >
          {range ? (
            <Calendar
              mode="range"
              // Aperia: picking the day of a one-day span keeps the span, where the calendar alone would unpick it and
              // empty both ends. A pick never empties a span; Clear is the one way to.
              required
              defaultMonth={toDate(range.from || range.to)}
              // A range with no start, from an app's own state, shows only on the trigger: the calendar starts a new one.
              selected={
                range.from
                  ? { from: toDate(range.from), to: toDate(range.to) }
                  : undefined
              }
              onSelect={(next) => {
                const from = toDay(next?.from)
                // The calendar makes a first pick a one-day span; here it is the start, with the end left open, or the
                // saved end kept when the start is on or before it.
                const to = range.from
                  ? toDay(next?.to)
                  : range.to && from && from <= range.to
                    ? range.to
                    : ""
                set({ from, to })
              }}
              numberOfMonths={2}
              {...caption}
              // Aperia: one month on a phone, where two stack taller than the screen.
              className="max-md:[&_.rdp-month+.rdp-month]:hidden"
            />
          ) : (
            <Calendar
              mode="single"
              // Aperia: picking the picked day keeps it, where the calendar alone would unpick it and empty the field.
              // Clear is the one way to empty it.
              required
              defaultMonth={toDate(day)}
              selected={toDate(day)}
              onSelect={(next) => {
                set(toDay(next))
                setOpen(false)
              }}
              {...caption}
            />
          )}
          {shown && (
            <div className="flex justify-end p-2 pt-0">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  set(range ? { from: "", to: "" } : "")
                  setOpen(false)
                }}
              >
                Clear
              </Button>
            </div>
          )}
        </PopoverContent>
      </OutsideField>
    </Popover>
  )
}

export { DatePicker }
