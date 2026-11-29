# Screen Sizes

Screen sizes set where each part of a screen goes at phone, tablet, and desktop widths, so every task works on every device.

## Principles

- A window narrower than `--breakpoint-sm` is a phone. From there up to `--breakpoint-lg` it is a tablet, and `--breakpoint-lg` and wider it is a desktop. Every "phone" on these pages means a phone-width window.
- The sidebar shows from `--breakpoint-md`, partway through the tablet range. Below it, the sidebar is hidden.
- On a phone, a pane fills the screen from edge to edge with square corners, a sheet fills the screen, and toasts run across the top.
- Below the desktop width, a record's actions fold into one More Actions button. On a desktop, a record shows up to three actions as buttons. See [Page Header](../patterns/page-header.md) for how they fold.
- The shell and the shared components change by the window's width.
- A phone changes where parts sit, never the size of a control. See [Spacing and Sizes](spacing-and-sizes.md) for control heights.

## Rules

### Move a part on a phone, never drop it

A part dropped from a phone leaves a task that needs a desktop.

- **Do:** Fold actions into one menu and move filters into a sheet, such as More actions and the Filter sheet.
- **Don't:** Hide an action or a filter on a phone with nothing in its place.

### Keep the page from scrolling sideways

Only a wide table or a line of filter chips scrolls sideways, inside its own box. A fixed width or a long unbroken word pushes the page past the screen's edge. A value too long for its space follows one of four rules:

- Short single content stays on one line and ends in "…". It never wraps. That is a name, an email, an ID, a chip, a menu item, a table cell's text, and every title, a page's too.
- A record's own details, such as the values in its detail rows, show in full and wrap, even a website with no spaces. A value cut elsewhere is read whole here.
- Long-form content, such as a comment or a note, shows at most three lines, ends in "…", and has Show More in place.
- Text people must read whole wraps in full and is never cut. That is errors, help text, alert and confirmation text, descriptions under titles, and empty states. An amount never breaks either, so a tile's figure shrinks to fit. See the rule on shrinking a figure to fit its tile, on [Card](../components/card.md).

- **Do:** Let a wide table scroll inside its box, end a short value in "…", and wrap a record's detail in full, such as a website with no spaces.
- **Don't:** Set a fixed width on a card or a column, or cut an error message or an amount to fit.

### Lay out a page by its column's width

Change a page's sections at the page column's container steps, never at `md:` or `lg:`. A row of tiles changes at
`@min-page-md`, and a split at `@min-page-lg`, as [Page Layout](page-layout.md) shows.

- **Do:** Change a section's layout by the page column's width, such as four tiles in a row at `@min-page-md` and two to a row below it.
- **Don't:** Change a section's layout by the window's width, such as four tiles in a row squeezed into a column that an open sidebar narrows.

## Composition

- The shared components carry their phone layouts, so a screen adds none. See [Page Header](../patterns/page-header.md), [List Toolbar](../patterns/list-toolbar.md), [Filters](../patterns/filters.md), [Sort](../patterns/sort.md), [Tables](../patterns/tables.md), [Paging](../patterns/paging.md), [Forms in Sheets](../patterns/forms-in-sheets.md), and [Dialog](../components/dialog.md) for each part's own.
- Build a new part from the shared components, which already change at these widths.
- Check a new part at a phone's width, then at `--breakpoint-sm` and `--breakpoint-lg`, where layouts change. Fill it with a long website, email, and name with no spaces. Every control keeps its size, and the page never scrolls sideways.
- The shared components follow these rules themselves, so a screen adds no class for a long value. Text the app builds from plain elements takes `truncate` for one line, or `wrap-anywhere` to show in full.
- Build long-form text as the `ShowMore` recipe, which adds Show More only when the text is cut:

```tsx
"use client"

import { useId, useLayoutEffect, useRef, useState } from "react"
import type { CSSProperties, ReactNode } from "react"
import { flushSync } from "react-dom"
import { Button } from "aperia-ds5"
import { cn } from "@/lib/utils"

type ShowMoreProps = { lines?: number; className?: string; children: ReactNode }

export function ShowMore({ lines = 3, className, children }: ShowMoreProps) {
  const id = useId()
  const text = useRef<HTMLParagraphElement>(null)
  const [cut, setCut] = useState(false)
  const [open, setOpen] = useState(false)

  // Measured before paint, so it never flashes, then when fonts load or the width changes.
  useLayoutEffect(() => {
    const element = text.current
    if (!element || open) return
    let live = true
    const measure = () => {
      if (live) setCut(element.scrollHeight > element.clientHeight + 1)
    }
    measure()
    document.fonts.ready.then(measure)
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => {
      live = false
      observer.disconnect()
    }
  }, [open, lines, children])

  return (
    <div className="flex min-w-0 flex-col items-start">
      <p
        id={id}
        ref={text}
        style={{ "--lines": lines } as CSSProperties}
        className={cn(
          "wrap-anywhere whitespace-pre-line",
          !open && "line-clamp-(--lines)",
          className
        )}
      >
        {children}
      </p>
      {cut && (
        <Button
          variant="link"
          size="xs"
          className="-mx-1 px-1"
          aria-expanded={open}
          aria-controls={id}
          onClick={(event) => {
            const note = event.currentTarget.parentElement
            flushSync(() => setOpen(!open))
            // A long text folded back comes into view again.
            if (open) note?.scrollIntoView({ block: "nearest" })
          }}
        >
          {open ? "Show Less" : "Show More"}
        </Button>
      )}
    </div>
  )
}
```

- Pass the text's size and color as `className`, such as `<ShowMore className="text-xs leading-5">{note.body}</ShowMore>`, and `lines` for another count.
- In a row that opens a record, the text takes `line-clamp-3` with no Show More, and the record shows it whole.
