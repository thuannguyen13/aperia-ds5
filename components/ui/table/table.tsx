"use client"

import * as React from "react"

import { endWithEllipsis } from "@/lib/end-with-ellipsis"
import { cn } from "@/lib/utils"

// Aperia: a table wider than its box scrolls sideways, and a column pinned to its end (`pinned="end"`, such as a row's
// actions) stays at the right edge. The box marks `data-scrolled-under` while content sits under that column, that is
// while it overflows and is not scrolled to its right end, so the pinned cells show a divider on their left only then.
// Read from the box's own scroll and size, and set on the element itself, so nothing re-renders as users scroll.
function useScrolledUnder() {
  const ref = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const box = ref.current
    if (!box) return
    const mark = () => {
      const under =
        box.scrollWidth > box.clientWidth + 1 &&
        box.scrollLeft + box.clientWidth < box.scrollWidth - 1
      box.toggleAttribute("data-scrolled-under", under)
    }
    mark()
    box.addEventListener("scroll", mark, { passive: true })
    const resize = new ResizeObserver(mark)
    resize.observe(box)
    if (box.firstElementChild) resize.observe(box.firstElementChild)
    return () => {
      box.removeEventListener("scroll", mark)
      resize.disconnect()
    }
  }, [])
  return ref
}

function Table({ className, ...props }: React.ComponentProps<"table">) {
  const ref = useScrolledUnder()
  return (
    <div
      ref={ref}
      data-slot="table-container"
      className="relative w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        className={cn(
          "w-full caption-bottom text-sm",
          // Aperia: a column pinned to the end whose body cells are all empty, such as an actions column where no row has
          // an action, is not drawn, heading included, so no blank pinned strip with its divider shows.
          "[&:not(:has(tbody_td[data-pinned=end]:not(:empty)))_[data-pinned=end]]:hidden",
          className
        )}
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

// Aperia: a heading or cell whose only child is a checkbox (row selection), a button or a menu trigger (the More Actions
// menu) shrinks to it (`w-px` on a nowrap cell takes the column's content width), and so does an empty heading (the
// column's width comes from its cells), so that column needs no width class. An app's own unprefixed `w-*` wins: the
// hug is left off then, because two width classes on one element do not resolve by order.
const hugsControl =
  "empty:w-px has-[>[data-slot=checkbox]:only-child]:w-px has-[>[data-slot=button]:only-child]:w-px has-[>[data-slot=dropdown-menu-trigger]:only-child]:w-px"
const ownsWidth = (className?: string) =>
  (className ?? "").split(/\s+/).some((token) => /^!?w-/.test(token))

// Aperia: a cell pinned to the table's end sits at the right edge while the table scrolls sideways (`sticky right-0`),
// above the cells that pass under it, on an opaque fill that matches its row: the card's white, the row's fill under the
// pointer (with a mouse) and while its menu is open, and the selected fill. A divider on its left shows only while
// content sits under it (`data-scrolled-under` on the table's box). An inset shadow, so it takes no width.
// Aperia: the divider runs alongside the body rows only, from the line under the headings down (a ┬ where they meet);
// the pinned heading stays opaque with no divider.
const pinnedDivider =
  "[[data-scrolled-under]_&]:shadow-[inset_0.5px_0_0_var(--border)]"
// Aperia: the pinned cell fades with its row (`transition-colors`, as TableRow), so its hover fill never lags behind
// the rest of the row.
const pinnedEnd =
  "sticky right-0 z-1 bg-card transition-colors [@media(hover:hover)]:[tr:hover>&]:bg-[color-mix(in_oklab,var(--muted)_50%,var(--card))] [tr:has([aria-expanded=true])>&]:bg-[color-mix(in_oklab,var(--muted)_50%,var(--card))] [tr[data-state=selected]>&]:bg-muted [thead_tr:hover>&]:bg-card"

/** Where a column is pinned: `"end"` keeps it at the table's right edge while the table scrolls sideways. */
type Pinned = { pinned?: "end" }

// Aperia: a heading hugs an icon button only (the More Actions column's), not a button with words: a sorting heading's
// button would otherwise make every sortable column 1px wide, and the table, filling its box, then spreads the room
// over all columns, the actions column too.
const hugsControlHead = hugsControl.replace(
  "has-[>[data-slot=button]:only-child]:w-px",
  "has-[>[data-slot=button][data-size^=icon]:only-child]:w-px"
)

function TableHead({
  className,
  pinned,
  ...props
}: React.ComponentProps<"th"> & Pinned) {
  return (
    <th
      data-slot="table-head"
      data-pinned={pinned}
      className={cn(
        // Aperia: 16 at each side (shadcn's 8), so columns sit 32 apart and the edge cells meet a card's 16px line.
        "h-10 px-4 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0",
        !ownsWidth(className) && hugsControlHead,
        // Aperia: a pinned column hugs what it holds (`w-px`), so the row's actions sit at its end and a data column
        // takes the table's spare width, unless the app sets the column's width.
        pinned === "end" && cn(pinnedEnd, !ownsWidth(className) && "w-px"),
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
  pinned,
  children,
  ...props
}: React.ComponentProps<"td"> & Pinned) {
  return (
    <td
      data-slot="table-cell"
      data-pinned={pinned}
      colSpan={colSpan}
      className={cn(
        // Aperia: 16 at each side, 8 above and below (shadcn's 8 all round), as the heading.
        "px-4 py-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0",
        !ownsWidth(className) && hugsControl,
        // Aperia: a pinned column hugs what it holds (`w-px`), so the row's actions sit at its end and a data column
        // takes the table's spare width, unless the app sets the column's width.
        pinned === "end" &&
          cn(pinnedEnd, pinnedDivider, !ownsWidth(className) && "w-px"),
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
