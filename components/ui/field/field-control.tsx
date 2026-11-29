"use client"

import * as React from "react"

// Aperia: how a Field ties its help text and its error to its control, and learns that its control is disabled, so
// apps need not wire `aria-describedby` or mark the field `data-disabled` by hand. Internal: not in the package's
// exports. The controls the library ships read it: Input (and so InputGroupInput, MoneyInput and ComboboxInput),
// Textarea, SelectTrigger, ComboboxChipsInput, ComboboxTrigger, DatePicker, Checkbox, Switch, RadioGroup and
// RadioGroupItem.

type Kind = "description" | "error"

/** For FieldDescription and FieldError: the Field or FieldSet whose control (or group) they describe. */
const FieldDescribes = React.createContext<
  ((id: string, kind: Kind) => () => void) | null
>(null)

/** For a control: the ids that describe it, and where it says whether it is disabled. */
const FieldControl = React.createContext<{
  describedBy: string | undefined
  report: (key: object, disabled: boolean) => () => void
} | null>(null)

/** Joins ids for an `aria-describedby`, each once and in order, or undefined when there are none. */
export const joinIds = (...lists: (string | undefined)[]) =>
  [...new Set(lists.join(" ").split(/\s+/).filter(Boolean))].join(" ") ||
  undefined

/**
 * A Field's or a FieldSet's side: the ids of its help text and errors (help text first, then errors, each in the order
 * they appeared), and whether every control that reported is disabled.
 */
export function useFieldState() {
  const [lines, setLines] = React.useState<{ id: string; kind: Kind }[]>([])
  const [controls, setControls] = React.useState<Map<object, boolean>>(
    () => new Map()
  )
  const describe = React.useCallback((id: string, kind: Kind) => {
    setLines((now) =>
      now.some((line) => line.id === id) ? now : [...now, { id, kind }]
    )
    return () => setLines((now) => now.filter((line) => line.id !== id))
  }, [])
  const report = React.useCallback((key: object, disabled: boolean) => {
    setControls((now) =>
      now.get(key) === disabled ? now : new Map(now).set(key, disabled)
    )
    return () =>
      setControls((now) => {
        if (!now.has(key)) return now
        const next = new Map(now)
        next.delete(key)
        return next
      })
  }, [])
  const describedBy = joinIds(
    ...lines.filter((l) => l.kind === "description").map((l) => l.id),
    ...lines.filter((l) => l.kind === "error").map((l) => l.id)
  )
  const control = React.useMemo(
    () => ({ describedBy, report }),
    [describedBy, report]
  )
  const disabled = controls.size > 0 && [...controls.values()].every(Boolean)
  return { describe, control, describedBy, disabled }
}

/** Wraps a Field's content: its lines describe its control, and its control reports to it. */
export function FieldProvider({
  state,
  children,
}: {
  state: ReturnType<typeof useFieldState>
  children: React.ReactNode
}) {
  return (
    <FieldDescribes value={state.describe}>
      <FieldControl value={state.control}>{children}</FieldControl>
    </FieldDescribes>
  )
}

/**
 * Wraps a FieldSet's content: its lines describe the field set itself, and a control in it outside a Field of its own
 * is not described again.
 */
export function FieldSetProvider({
  state,
  children,
}: {
  state: ReturnType<typeof useFieldState>
  children: React.ReactNode
}) {
  return (
    <FieldDescribes value={state.describe}>
      <FieldControl value={null}>{children}</FieldControl>
    </FieldDescribes>
  )
}

/**
 * Ends the Field's reach, for what sits inside a control and is not the control: a radio group's options (each in its
 * own Field, if any), the buttons at the end of a combobox, the search in a combobox's list.
 */
export function OutsideField({ children }: { children: React.ReactNode }) {
  return <FieldControl value={null}>{children}</FieldControl>
}

/** For FieldDescription and FieldError: ties the line to its Field's control while `shown`. */
export function useFieldLine(id: string, kind: Kind, shown = true) {
  const describe = React.use(FieldDescribes)
  React.useLayoutEffect(() => {
    if (!describe || !shown) return
    return describe(id, kind)
  }, [describe, id, kind, shown])
}

/**
 * For a control: its `aria-describedby`, which is its own ids, then its Field's help text and error. It also tells the
 * Field whether it is disabled (`disabled`, or `aria-disabled` on a control that stays focusable), so the Field dims
 * its label.
 */
export function useFieldControl(
  describedBy: string | undefined,
  disabled: boolean | undefined
) {
  const field = React.use(FieldControl)
  const [key] = React.useState(() => ({}))
  const report = field?.report
  const off = Boolean(disabled)
  React.useLayoutEffect(() => {
    if (!report) return
    return report(key, off)
  }, [report, key, off])
  return joinIds(describedBy, field?.describedBy)
}
