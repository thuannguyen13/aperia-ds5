"use client"

import * as React from "react"
import { Label as LabelPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    // Aperia: a label around a checkbox, radio or switch is the option's row, so on a touch screen it is 44px tall, a
    // target the size of a finger (as Field's rows). The mouse keeps it as it is.
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 pointer-coarse:has-[>[data-slot=checkbox],>[data-slot=radio-group-item],>[data-slot=switch]]:min-h-11",
        className
      )}
      {...props}
    />
  )
}

export { Label }
