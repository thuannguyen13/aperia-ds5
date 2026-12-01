"use client"

import * as React from "react"

import { endWithEllipsis } from "@/lib/end-with-ellipsis"
import { cn } from "@/lib/utils"

function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b [&_tr]:hover:bg-transparent", className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
        className
      )}
      {...props}
    />
  )
}

// Aperia: the fill under the pointer is a reading aid that keeps the eye on one row across the columns, not a sign that
// the row opens (decided 2026-11-30): a record opens from its name (`RecordLink`), so the row keeps the arrow pointer,
// even over its text, and only a link or a button in it shows the hand.
function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "cursor-default border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",
        className
      )}
      {...props}
    />
  )
}

// Aperia: a heading or cell whose only child is a checkbox (row selection), a button or a menu trigger (the More actions
// menu) shrinks to it (`w-px` on a nowrap cell takes the column's content width), and so does an empty heading (the
// column's width comes from its cells), so that column needs no width class. An app's own unprefixed `w-*` wins: the
// hug is left off then, because two width classes on one element do not resolve by order.
const hugsControl =
  "empty:w-px has-[>[data-slot=checkbox]:only-child]:w-px has-[>[data-slot=button]:only-child]:w-px has-[>[data-slot=dropdown-menu-trigger]:only-child]:w-px"
const ownsWidth = (className?: string) =>
  (className ?? "").split(/\s+/).some((token) => /^!?w-/.test(token))

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        // Aperia: 16 at each side (shadcn's 8), so columns sit 32 apart and the edge cells meet a card's 16px line.
        "h-10 px-4 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",
        !ownsWidth(className) && hugsControl,
        className
      )}
      {...props}
    />
  )
}

// Aperia: a cell's text is a short value (a name, an email, a title), so it stays on one line and ends in "…" at 20rem,
// and one long name cannot push the other columns out of the table (the long-text rule on Screen Sizes). The text sits in a span that caps
// it, and an element in the cell (a Badge, a button, an amount's own component) stays whole, so no focus ring is
// clipped. A cell's `*:max-w-*` class widens the span (`*:max-w-none` shows it whole). The text is left as it is in a
// cell that spans columns, which holds a message or a group rather than a column's value, and in a cell whose own
// unprefixed classes wrap, cut or cap its text (`whitespace-normal`, `whitespace-pre*`, `truncate`, `max-w-*`).
const cellText = "inline-block max-w-80 overflow-hidden text-ellipsis align-top"

// Whether the cell's own unprefixed classes wrap, cut or cap its text, so the app has taken the text over. A prefixed
// one (`sm:whitespace-normal`, or `*:` on the children) applies only in its case, so the cap holds outside it.
const ownsText = (className?: string) =>
  (className ?? "")
    .split(/\s+/)
    .some((token) =>
      /^!?(whitespace-(normal|pre|pre-line|pre-wrap|break-spaces)!?$|truncate!?$|max-w-)/.test(
        token
      )
    )

// Where a breakpoint's class wraps the cell's text (`sm:whitespace-normal`), the span's cap comes off at that
// breakpoint, so the text wraps at the cell's width there and keeps the cap below it. Written out whole so Tailwind
// generates each class.
const uncapAt: Record<string, string> = {
  sm: "sm:max-w-none",
  md: "md:max-w-none",
  lg: "lg:max-w-none",
  xl: "xl:max-w-none",
  "2xl": "2xl:max-w-none",
}
const wrapsAt = (className?: string) =>
  (className ?? "").split(/\s+/).flatMap((token) => {
    const wrap = token.match(
      /^(sm|md|lg|xl|2xl):!?whitespace-(normal|pre|pre-line|pre-wrap|break-spaces)!?$/
    )
    return wrap ? [uncapAt[wrap[1]]] : []
  })

function TableCell({
  className,
  colSpan,
  children,
  ...props
}: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      colSpan={colSpan}
      className={cn(
        // Aperia: 16 at each side, 8 above and below (shadcn's 8 all round), as the heading.
        "px-4 py-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0",
        !ownsWidth(className) && hugsControl,
        className
      )}
      {...props}
    >
      {(colSpan && colSpan > 1) || ownsText(className)
        ? children
        : endWithEllipsis(children, cn(cellText, wrapsAt(className)))}
    </td>
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
