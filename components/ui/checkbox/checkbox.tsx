"use client"

import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { CheckIcon, MinusIcon } from "lucide-react"
import { useFieldControl } from "../field/field-control"

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  // Aperia: in a Field, its help text and error describe the checkbox, and a disabled one dims the field's label.
  const describedBy = useFieldControl(props["aria-describedby"], props.disabled)
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        // Aperia: indeterminate is a filled box with a dash, like checked.
        // Aperia: it takes taps on a 40 wide, 32 tall area; alone in a table cell it is 40 tall on a touch screen, so a box alone in a
        // table cell is a touch target too.
        "group/checkbox peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] bg-control shadow-sm ring-[0.5px] ring-input transition-colors outline-none group-has-disabled/field:opacity-50 after:absolute after:-inset-x-3 after:-inset-y-2 pointer-coarse:in-data-[slot=table-cell]:after:-inset-y-3 pointer-coarse:in-data-[slot=table-head]:after:-inset-y-3 focus-visible:inset-ring-1 focus-visible:inset-ring-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:inset-ring-1 aria-invalid:inset-ring-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:inset-ring-0 dark:aria-invalid:ring-destructive/40 data-checked:ring-primary data-checked:bg-primary data-checked:text-primary-foreground dark:data-checked:bg-primary data-[state=indeterminate]:ring-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground dark:data-[state=indeterminate]:bg-primary aria-invalid:data-[state=indeterminate]:inset-ring-0",
        className
      )}
      {...props}
      aria-describedby={describedBy}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-3.5"
      >
        <CheckIcon className="group-data-[state=indeterminate]/checkbox:hidden" />
        <MinusIcon className="hidden group-data-[state=indeterminate]/checkbox:block" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
