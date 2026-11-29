"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Progress({
  className,
  value,
  max = 100,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  // Aperia: shadcn destructures `value` and never passes it on, so the root reports no amount (no `aria-valuenow`, and
  // `data-state="indeterminate"`). The amount is clamped between 0 and `max`: Radix drops a value outside that range
  // and the indicator would otherwise slide out of place.
  const amount =
    typeof value === "number" && Number.isFinite(value)
      ? Math.min(Math.max(value, 0), max)
      : value
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={amount}
      max={max}
      className={cn(
        "relative flex h-1 w-full items-center overflow-x-hidden rounded-full bg-muted",
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="size-full flex-1 bg-primary transition-all"
        style={{ transform: `translateX(-${100 - ((amount || 0) / max) * 100}%)` }}
      />
    </ProgressPrimitive.Root>
  )
}

export { Progress }
