# Screen Sizes

Screen layouts change at three widths, phone, tablet, and desktop, so users can finish every task on any device.

## Principles

- **Every screen keeps the same regions at every width.** Each region changes its width or its place, so users recognize the screen on any device.
- **Narrow screens give content the full width.** Content and panels fill the screen, so no space is lost to margins.
- **A narrow screen moves elements but never shrinks them.** Controls keep their size, so they stay easy to tap.

## Options

### Screen sizes

| Size | What changes |
|---|---|
| **Phone.** `max-sm:` | The layout changes the most. Sheets fill the screen, and toolbars and buttons move onto rows of their own. |
| **Tablet.** `sm:` | Most parts take their desktop layout. A record's actions stay folded into one More Actions button, and the sidebar shows only from the medium width, `md:`. |
| **Desktop.** `lg:` | Every part in its desktop layout, with a record's actions as buttons. |

Every "phone" on these pages means a phone-width window.

## Rules

### Move a part on a phone, never drop it

A part dropped from a phone leaves a task that needs a desktop.

- **Do:** Fold actions into one menu and move filters into a sheet, such as More Actions and the Filter sheet.
- **Don't:** Hide an action or a filter on a phone with nothing in its place.

### Keep the page from scrolling sideways

Only a wide table or a row of attachments scrolls sideways, inside its own box. A fixed width or a long unbroken word pushes the page past the screen's edge.

- **Do:** Let a wide table scroll inside its box, and wrap a long value that has no spaces, such as a website.
- **Don't:** Set a fixed width on a card or a column.

### Fit long text by its kind

Fit a value too long for its space by the kind of text it is:

- A short value stays on one line and ends in "…", such as a name, an email, an ID, a chip, a menu item, a table cell's text, and every title, a page's title included.
- A record's own details, such as the values in its detail rows, show in full and wrap, even a website with no spaces. A value cut elsewhere is read whole here.
- Long text users write, such as a comment or a note, shows at most three lines, ends in "…", and offers Show More.
- Text users must read whole wraps in full and is never cut, such as an error, help text, an alert's or a confirmation's text, a description under a title, and an empty state. An amount never breaks either, so a tile's figure shrinks to fit, as the rule on shrinking a figure to fit its tile on [Card](../components/card.md) sets.

- **Do:** End a short value in "…" and wrap a record's detail in full, such as a name in a table cell and the same name on its record.
- **Don't:** Cut an error message or an amount to fit, such as an error that ends in "…".

### Lay out a page by its column's width

Change a page's sections at the page column's container steps, never at `md:` or `lg:`. A row of tiles changes at `@min-page-md`, and a split at `@min-page-lg`, as [Page Layout](page-layout.md) shows.

- **Do:** Change a section's layout by the page column's width, such as four tiles in a row at `@min-page-md` and two to a row below it.
- **Don't:** Change a section's layout by the window's width, such as four tiles in a row squeezed into a column that an open sidebar narrows.

## Reference

### Regions at each size

| Region | Phone | Tablet | Desktop |
|---|---|---|---|
| Phone bar | A bar in the sidebar's color above the pane. The button that opens the sidebar sits at its start, then the app's logo or Search, and its buttons at its end. | Below the medium width, as on a phone | None |
| Sidebar | Hidden. The button at the start of the phone bar opens it as a panel from the left. | Hidden below the medium width, as on a phone. From there it shows open, or as a rail. | Open, or a rail |
| Pane | Runs edge to edge under the phone bar, with rounded top corners. Only it scrolls. | As on a phone, below the medium width | A card beside the sidebar |
| Pane header | The breadcrumb's way back, as the phone rule on [Breadcrumb](../components/breadcrumb.md) sets | The way back below the medium width, and the whole breadcrumb from there | The whole breadcrumb |
| Page column | Fills the pane under the pane header, 16px in from the screen's edge, on the line of the back link | Fills the space beside the sidebar, or the whole pane while the sidebar is hidden | Centered, and stops growing at its widest |
| Sheet | Fills the screen, with square corners | Floats in from the window's edges, over a dimmed window | Floats in from the window's edges, over a dimmed window |
| Dialog | In the middle, with a margin on each side. The app's search dialog fills the screen. | In the middle, at the width of its size | In the middle, at the width of its size |
| Toast | Across the top of the screen, with a margin on each side | At the top right of the window | At the top right of the window |

See [Dialog](../components/dialog.md) for the dialog sizes, [Sheet](../components/sheet.md) for a sheet's width, and [Saving and Feedback](saving-and-feedback.md) for the one stack of toasts.

### Parts on a phone

Each shared part has one phone layout, set by its component, so a screen adds none. The page in the Owner column holds the part's rules.

| Part | On a phone | Owner |
|---|---|---|
| Page header's buttons | A full-width row under the title, every button the same width, in the same order with the primary action last | [Page Header](../patterns/page-header.md) |
| Record actions | One More Actions button on the title's line. This holds below the desktop width, so a tablet folds them too. | [Page Header](../patterns/page-header.md) |
| Page header's properties | Two columns | [Page Header](../patterns/page-header.md) |
| List toolbar | The search with Filter and Sort as icon buttons first, then the app's control, then the list's actions in a full-width row of equal buttons | [List Toolbar](../patterns/list-toolbar.md) |
| Filters | Behind one Filter icon button beside the search, in a sheet that covers the screen | [Filters](../patterns/filters.md) |
| Sort | An icon button that shows a dot while the list is sorted | [Sort](../patterns/sort.md) |
| Table | Every column stays, and the table scrolls sideways inside its box | [Table](../components/table.md) |
| Pager | The pages move under the count when they do not fit beside it. Previous and Next show their arrows without words. | [Paging](../patterns/paging.md) |
| Sheet's footer | A record's Delete takes a line of its own, above Cancel and the save button | [Forms in Sheets](../patterns/forms-in-sheets.md) |
| Dialog's footer | The buttons stack, with the action on top. A small alert dialog keeps its two buttons side by side. | [Dialog](../components/dialog.md) |
| Text typed in a field | 16px on a touch screen and 14px with a mouse, at every width, so a phone or a tablet never zooms into the field | [Input](../components/input.md) |

## Composition

- The shared components carry their phone layouts, so a screen adds none. Parts on a phone, under Reference, lists each part's own.
- Build a new part from the shared components, which already change at these widths.
- Move what does not fit on a phone to the place its kind takes. Actions go into a More Actions menu, controls into a sheet, and a wide table into a box that scrolls sideways.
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
