# Screen Sizes

Screen sizes set where each part of a screen goes at phone, tablet, and desktop widths, so every task works on every device. See [Spacing and Sizes](spacing-and-sizes.md) for control heights, which stay the same at every width.

## Principles

- A window narrower than `--breakpoint-sm` is a phone. From there up to `--breakpoint-lg` it is a tablet, and `--breakpoint-lg` and wider it is a desktop. Every "phone" on these pages means a phone-width window.
- The sidebar shows from `--breakpoint-md`, partway through the tablet range. Below it, the sidebar is hidden.
- On a phone, a pane fills the screen from edge to edge with square corners, a sheet fills the screen, and toasts run across the top.
- On a tablet, a record's actions fold into one More actions button. On a desktop they are buttons.
- The shell and the shared components change by the window's width. An open sidebar narrows the page column, so a page's sections can change layout without the window changing.
- A phone changes where parts sit, never the size of a control.

## Rules

### 1. Move a part on a phone, never drop it

A part dropped from a phone leaves a task that needs a desktop.

- **Do:** Fold record actions into More actions, and put filters in the Filter sheet.
- **Don't:** Hide an action or a filter on a phone with nothing in its place.

### 2. Keep the page from scrolling sideways

Only a wide table or a line of filter chips scrolls sideways, inside its own box. A fixed width or a long unbroken word pushes the page past the screen's edge.

- **Do:** Put a wide table in a box that scrolls, and let long text wrap.
- **Don't:** Set a fixed width on a card or a column.

### 3. Lay out a page by its column's width

Change a page's sections at the container steps `@min-page-md` and `@min-page-lg`, never at `md:` or `lg:`.

- **Do:** Show four tiles in a row once the column is `@min-page-md` wide, and two to a row below that.
- **Don't:** Change a page's sections by the window's width, which squeezes four tiles into a narrow column when the sidebar is open.

## Composition

- The shared components carry their phone layouts, so a screen adds none. See [Page Header](../patterns/page-header.md), [List Toolbar](../patterns/list-toolbar.md), [Filters](../patterns/filters.md), [Sort](../patterns/sort.md), [Tables](../patterns/tables.md), [Paging](../patterns/paging.md), [Cards and Tiles](../patterns/cards-and-tiles.md), [Forms in Sheets](../patterns/forms-in-sheets.md), and [Dialog](../components/dialog.md) for each part's own.
- Build a new part from the shared components, which already change at these widths.
- Check a new part in a window 390px wide, then at `--breakpoint-sm` and at `--breakpoint-lg`, where layouts change.
- Move what does not fit to its phone place. Actions go into a More actions menu, controls go into a sheet, and a wide table goes into a box that scrolls sideways.
- Check that every control keeps its size and that the page never scrolls sideways.
