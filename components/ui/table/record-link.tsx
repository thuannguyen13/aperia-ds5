import * as React from "react"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

// Aperia: a record opens from its name, not from its row (decided 2026-11-30). The name is a link in the Link color, so
// users see what opens the record and can open it in a new tab; a name that opens the record in a sheet is a button
// with the same look. Its text stays on one line and ends in "…" at 20rem, as a cell's plain text does (`TableCell`),
// and a cell's `*:max-w-*` widens it the same way.
// Aperia: the 2px under the text keeps the underline from being clipped by `truncate`, and the same margin back keeps the
// row as tall as a row of plain text.
// Aperia: on a touch screen (`pointer: coarse`) the name takes taps on a 40 band, padded above and below and pulled back
// by the same margin, so the row does not grow.
const recordLink =
  "inline-block max-w-80 truncate rounded-xs -mb-0.5 pb-0.5 pointer-coarse:-my-2.5 pointer-coarse:py-2.5 text-left align-top text-link underline-offset-2 outline-none hover:underline focus-visible:underline focus-visible:ring-3 focus-visible:ring-ring/50"

type RecordLinkProps =
  | (React.ComponentProps<"a"> & {
      /** The record's page. The name renders as an `<a>`. */
      href: string
      asChild?: false
    })
  | (React.ComponentProps<"button"> & {
      href?: undefined
      /**
       * Renders the child, such as the app's router link, in place of the `<a>` or `<button>`, and gives it the look.
       */
      asChild?: boolean
    })

/**
 * The record's name in a table cell, which opens the record: a link to its page with `href`, the app's router link
 * with `asChild`, or a button with `onClick` that opens it in a sheet. All three look the same.
 */
function RecordLink({ className, asChild = false, ...props }: RecordLinkProps) {
  const classes = cn(recordLink, className)
  if (asChild) {
    return (
      <Slot.Root
        data-slot="record-link"
        className={classes}
        {...(props as React.ComponentProps<"button">)}
      />
    )
  }
  if (typeof props.href === "string") {
    return (
      <a
        data-slot="record-link"
        className={classes}
        {...(props as React.ComponentProps<"a">)}
      />
    )
  }
  return (
    <button
      type="button"
      data-slot="record-link"
      className={classes}
      {...(props as React.ComponentProps<"button">)}
    />
  )
}

export { RecordLink, type RecordLinkProps }
