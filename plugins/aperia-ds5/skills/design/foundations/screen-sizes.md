# Screen Sizes

Screen sizes set where each part of a screen goes at phone, tablet, and desktop widths, so every task works on every device.

## Principles

- A window narrower than `--breakpoint-sm` is a phone. From there up to `--breakpoint-lg` it is a tablet, and `--breakpoint-lg` and wider it is a desktop. Every "phone" on these pages means a phone-width window.
- The sidebar shows from `--breakpoint-md`, partway through the tablet range. Below it, the sidebar is hidden.
- On a phone, a pane fills the screen from edge to edge with square corners, a sheet fills the screen, and toasts run across the top.
- On a tablet, a record's actions fold into one More actions button. On a desktop they are buttons.
- The shell and the shared components change by the window's width. An open sidebar narrows the page column, so a page's sections can change layout without the window changing.
- A phone changes where parts sit, never the size of a control. See [Spacing and Sizes](spacing-and-sizes.md) for control heights.

## Rules

### 1. Move a part on a phone, never drop it

A part dropped from a phone leaves a task that needs a desktop.

- **Do:** Fold record actions into More actions, and put filters in the Filter sheet.
- **Don't:** Hide an action or a filter on a phone with nothing in its place.

### 2. Keep the page from scrolling sideways

Only a wide table or a line of filter chips scrolls sideways, inside its own box. A fixed width or a long unbroken word pushes the page past the screen's edge. A value too long for its space follows one of four rules:

- Short single content stays on one line and ends in "…". It never wraps. That is a name, an email, an ID, a chip, a menu item, a table cell's text, and every title, a page's too.
- A record's own details, such as the values in its detail rows, show in full and wrap, even a website with no spaces. A value cut elsewhere is read whole here.
- Long-form content, such as a comment or a note, shows at most three lines, ends in "…", and has Show More in place.
- Text people must read whole wraps in full and is never cut. That is errors, help text, alert and confirmation text, descriptions under titles, and empty states. An amount never breaks either, so a tile's figure shrinks to fit. See [Cards and Tiles](../patterns/cards-and-tiles.md).

- **Do:** Put a wide table in a box that scrolls, end a long name in "…", and wrap a website in a detail row.
- **Don't:** Set a fixed width on a card or a column, or cut an error message or an amount to fit.

### 3. Lay out a page by its column's width

Change a page's sections at the container steps `@min-page-md` and `@min-page-lg`, never at `md:` or `lg:`.

- **Do:** Show four tiles in a row once the column is `@min-page-md` wide, and two to a row below that.
- **Don't:** Change a page's sections by the window's width, which squeezes four tiles into a narrow column when the sidebar is open.

## Composition

- The shared components carry their phone layouts, so a screen adds none. See [Page Header](../patterns/page-header.md), [List Toolbar](../patterns/list-toolbar.md), [Filters](../patterns/filters.md), [Sort](../patterns/sort.md), [Tables](../patterns/tables.md), [Paging](../patterns/paging.md), [Cards and Tiles](../patterns/cards-and-tiles.md), [Forms in Sheets](../patterns/forms-in-sheets.md), and [Dialog](../components/dialog.md) for each part's own.
- Build a new part from the shared components, which already change at these widths.
- Check a new part in a window 390px wide, then at `--breakpoint-sm` and at `--breakpoint-lg`, where layouts change, with a long website, email, and name with no spaces in it.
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
- Move what does not fit to its phone place. Actions go into a More actions menu, controls go into a sheet, and a wide table goes into a box that scrolls sideways.
- Check that every control keeps its size and that the page never scrolls sideways.
