"use client"

import * as React from "react"
import { SheetFooter } from "./sheet"
import { cn } from "@/lib/utils"

/**
 * Aperia: the fixed footer of a phone's tool sheet, such as the list toolbar's Filters, and the Sort sheet. It stays at
 * the sheet's foot while the body above it scrolls. `start` sits at its left, such as Clear All; `children` at its
 * right, with the sheet's primary action last, such as Show 24 items or Done. A row at every width, rather than the
 * stack a form sheet's footer becomes on a phone, because a tool sheet's actions are short. Not exported from the
 * package.
 */
export function SheetBar({
  start,
  className,
  children,
}: {
  /** What sits at the footer's left, such as Clear All. */
  start?: React.ReactNode
  className?: string
  /** The footer's actions at its right, the primary last. */
  children: React.ReactNode
}) {
  return (
    <SheetFooter
      data-sheet-bar=""
      className={cn("flex-row items-center justify-between", className)}
    >
      {start ?? <span />}
      <div className="flex items-center gap-2">{children}</div>
    </SheetFooter>
  )
}
