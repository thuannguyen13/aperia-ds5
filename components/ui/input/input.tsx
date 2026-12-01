"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { useFieldControl } from "../field/field-control"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  // Aperia: in a Field, its help text and error describe the input, and a disabled input dims the field's label.
  const describedBy = useFieldControl(
    props["aria-describedby"],
    props.disabled || props["aria-disabled"] === true || props["aria-disabled"] === "true"
  )
  return (
    // Aperia: 36 tall on a touch screen (`pointer: coarse`); the mouse keeps 32. In an InputGroup it takes taps 2px past
    // the group's border (InputGroupInput).
    // Aperia: its text, placeholder included, is 14 with a mouse and 16 on a touch screen, by the input type and not the
    // width: below 16 a phone or an iPad zooms the page when the field takes focus.
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-8 pointer-coarse:min-h-9 w-full min-w-0 rounded-lg bg-control shadow-sm ring-[0.5px] ring-input px-2.5 py-1 text-sm pointer-coarse:text-base transition-[color,background-color,box-shadow] outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:inset-ring-1 focus-visible:inset-ring-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-foreground/4 disabled:text-muted-foreground/70 disabled:placeholder:text-inherit dark:disabled:bg-control dark:disabled:text-foreground dark:disabled:opacity-50 aria-invalid:inset-ring-1 aria-invalid:inset-ring-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
      aria-describedby={describedBy}
    />
  )
}

export { Input }
