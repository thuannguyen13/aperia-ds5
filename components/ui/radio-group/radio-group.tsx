"use client"

import * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { OutsideField, useFieldControl } from "../field/field-control"

function RadioGroup({
  className,
  children,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  // Aperia: in a Field, its help text and error describe the group, and a disabled group dims the field's label. Its
  // options are not described by them again; an option in a Field of its own has its own help text.
  const describedBy = useFieldControl(props["aria-describedby"], props.disabled)
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      // Aperia: orientation="horizontal" lays the options in a row that wraps on a narrow screen.
      // Aperia: options in a column are 4 apart with a mouse and flush on a touch screen (`pointer: coarse`), where each
      // option's Field row is 36 tall already. Choice cards (FieldLabels around Fields) are 12 apart.
      className={cn(
        "grid w-full gap-1 pointer-coarse:gap-0 has-[>[data-slot=field-label]]:gap-3 data-[orientation=horizontal]:flex data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-4",
        className
      )}
      {...props}
      aria-describedby={describedBy}
    >
      <OutsideField>{children}</OutsideField>
    </RadioGroupPrimitive.Root>
  )
}

function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item> & {
  // Aperia: Radix's own props, written out so the props table can describe them.
  /** The value the group takes when users pick this option. */
  value: string
  /** Stops users from picking this option. */
  disabled?: boolean
}) {
  // Aperia: in a Field of its own, its help text describes the option, and a disabled option dims its label.
  const describedBy = useFieldControl(props["aria-describedby"], props.disabled)
  return (
    // Aperia: it takes taps on a 40 wide, 32 tall area; alone in a table cell it is 40 tall on a touch screen, so a radio button alone in a
    // table cell is a touch target too.
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "group/radio-group-item peer relative flex aspect-square size-4 shrink-0 rounded-full bg-control shadow-sm ring-[0.5px] ring-input outline-none after:absolute after:-inset-x-3 after:-inset-y-2 pointer-coarse:in-data-[slot=table-cell]:after:-inset-y-3 pointer-coarse:in-data-[slot=table-head]:after:-inset-y-3 focus-visible:ring-3 focus-visible:inset-ring-1 focus-visible:ring-ring/50 focus-visible:inset-ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-3 aria-invalid:inset-ring-1 aria-invalid:ring-destructive/20 aria-invalid:inset-ring-destructive aria-invalid:aria-checked:inset-ring-0 dark:aria-invalid:ring-destructive/40 data-checked:bg-primary data-checked:text-primary-foreground data-checked:ring-primary dark:data-checked:bg-primary",
        className
      )}
      {...props}
      aria-describedby={describedBy}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="flex size-4 items-center justify-center"
      >
        <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-foreground" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }
