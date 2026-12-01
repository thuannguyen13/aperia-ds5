"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { useFieldControl } from "../field/field-control"

function Textarea({
  className,
  rows,
  style,
  ...props
}: React.ComponentProps<"textarea">) {
  // Aperia: in a Field, its help text and error describe the textarea, and a disabled one dims the field's label.
  const describedBy = useFieldControl(
    props["aria-describedby"],
    props.disabled || props["aria-disabled"] === true || props["aria-disabled"] === "true"
  )
  return (
    <textarea
      data-slot="textarea"
      rows={rows}
      // Aperia: `rows` sets how many lines tall the field starts, up to the 240 it grows to (`field-sizing-content`
      // sizes it to its text, so the browser ignores `rows`). Without `rows` it starts at 64, about two lines. A minimum
      // height in `className`, such as `min-h-32`, still takes over.
      // Aperia: its text is 14 with a mouse and 16 on a touch screen, as Input's (a phone or an iPad zooms on less).
      style={
        rows ? ({ "--rows": rows, ...style } as React.CSSProperties) : style
      }
      className={cn(
        "flex field-sizing-content min-h-16 max-h-60 w-full rounded-lg bg-control shadow-sm ring-[0.5px] ring-input px-2.5 py-2 text-sm pointer-coarse:text-base transition-[color,background-color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:inset-ring-1 focus-visible:inset-ring-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-foreground/4 disabled:text-muted-foreground/70 disabled:placeholder:text-inherit dark:disabled:bg-control dark:disabled:text-foreground dark:disabled:opacity-50 aria-invalid:inset-ring-1 aria-invalid:inset-ring-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        rows &&
          "min-h-[min(calc(var(--rows)_*_1lh_+_--spacing(4)),--spacing(60))]",
        className
      )}
      {...props}
      aria-describedby={describedBy}
    />
  )
}

export { Textarea }
