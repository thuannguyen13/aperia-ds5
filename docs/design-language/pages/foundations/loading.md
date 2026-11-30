# Loading

Loading follows one pattern across the interface, so users see where content will appear and nothing shifts when it arrives.

## Principles

- **A wait never looks like an empty screen.** Every wait shows the shape of what is coming, so users know the app is still at work.
- **Users keep what they already see.** While new results load, the last ones stay on screen, dimmed, so the list holds still and users keep their place.

## Rules

### Load in the page's own shape

Draw each loading block at the size of the part it stands in for, in the page's order and with the page's space between sections, so nothing moves when the data arrives. See [Page Layout](page-layout.md) for that space. Size the title's block to the page's name, give the list toolbar one block per filter, and give each column its real width and each row its real height, which is taller for a row with a second line.

- **Do:** Show a record page's tiles and cards as blocks in their own places.
- **Don't:** Put a spinner in the middle of an empty page.

## Reference

### Layouts

Each kind of page or card that waits for data has one loading layout. See [Saving and Feedback](saving-and-feedback.md) for a button or a file at work.

| Layout | Blocks |
|---|---|
| Table page | The title, any tiles in the real tiles' grid, the list toolbar's search, filters, Sort, and the list's actions, the table's headings and rows, then the count in the footer |
| Board page | The same title and toolbar, with the Board / Table switch before Sort, then a column of card blocks for each of the board's columns in place of the table |
| Record page | The page header's title and actions, then each section in its own place, such as a row of tiles or a card with a block for each row or field |
| Card | The card's title, then a block for each row or field it will show |

On a phone, the list toolbar loads with Filter and Sort as two icon buttons at the end of the search.

## Composition

- Build every loading state from [`Skeleton`](../components/skeleton.md) inside [`AppContent`](../components/app-shell.md), where the page will be, so the blocks get the same space between sections as the page.
- Take the sizes from the page. They are the title's width, the number of filters and toolbar buttons, each column's share of the width, the row count, and the row height.
- A page that renders `FullWidth` renders it in its skeleton too.
- A list that changes while users type, such as search results, keeps its last results dimmed. See [Global Search](../patterns/global-search.md) for its results and [Motion](motion.md) for when the list shrinks.
- Give a skeleton a visually hidden status line that reads "Loading", so a screen reader announces it.
- A record page or a card is composed from `Skeleton` blocks in the same way, in the page's own layout.
- The list skeleton, for a table page and a board page, is a recipe the app builds:

```tsx
import { Card, FullWidth, Skeleton } from "aperia-ds5"

/**
 * A list page while it loads, in the page's own shape so nothing moves when it lands: the title, any stat tiles, the
 * toolbar's search, filters, Sort and the list's actions, then the table's header and rows at their real heights and
 * the count under them. A board shows its Board and Table switch and a column per stage instead of the table. Put it where the page would be, inside
 * `AppContent`, which puts 20px between its parts as it does the page's sections.
 *
 * Every size is the page's, so pass what the page has: its title's width, how many filters, its columns' shares. A
 * page that fills the pane (`<FullWidth />`) passes `fullWidth`, or the column would widen when the page lands.
 */
export function ListSkeleton({
  title,
  actions = 1,
  filters = 0,
  sort = false,
  columns = [2, 1, 1, 1],
  rows = 10,
  rowHeight = 53,
  tiles = 0,
  board = false,
  fullWidth = false,
}: {
  /** The title's width in px, about as long as the page's name. */
  title: number
  /** How many of the list's own buttons the toolbar has, such as Add Prospect. */
  actions?: number
  /** How many filters the toolbar has. */
  filters?: number
  /** Whether the toolbar has a Sort at its right end. */
  sort?: boolean
  /** Each column's share of the table's width, as the page lays it out: its columns' widths in px will do. */
  columns?: number[]
  /** How many rows to show. */
  rows?: number
  /** A row's height in px: 53 for a row with a second line, 37 for one line. */
  rowHeight?: number
  /** How many stat tiles sit above the toolbar, all on one row from 768px. */
  tiles?: number
  /** A board of stage columns instead of a table, with the board's Board and Table switch before Sort. */
  board?: boolean
  fullWidth?: boolean
}) {
  return (
    <>
      {fullWidth && <FullWidth />}
      {/* Out of the flow, so it adds no gap: what a screen reader hears while the page loads. */}
      <p role="status" className="sr-only">
        Loading
      </p>
      <div className="flex min-h-9 items-center">
        <Skeleton className="h-8" style={{ width: title }} />
      </div>
      {tiles > 0 && (
        <div
          className="grid grid-cols-2 gap-4 @min-page-md:grid-cols-[repeat(var(--tiles),minmax(0,1fr))]"
          style={{ "--tiles": tiles } as React.CSSProperties}
        >
          {Array.from({ length: tiles }, (_, at) => (
            <Skeleton key={at} className="h-27 rounded-xl" />
          ))}
        </div>
      )}
      {/* On a phone the list's actions and the board's switch take a row of their own, first. */}
      {(actions > 0 || board) && (
        <div className="flex items-center gap-2 sm:hidden">
          {board && <Skeleton className="h-8 w-27" />}
          <div className="ml-auto flex gap-2">
            {Array.from({ length: actions }, (_, at) => (
              <Skeleton key={at} className="h-8 w-32" />
            ))}
          </div>
        </div>
      )}
      <div className="flex items-center gap-3">
        {/* On a phone, Filter and Sort are two icon buttons at the search's end. */}
        <Skeleton className="h-8 flex-1 sm:w-64 sm:flex-none" />
        {filters > 0 && <Skeleton className="size-8 sm:hidden" />}
        {sort && <Skeleton className="size-8 sm:hidden" />}
        {Array.from({ length: filters }, (_, at) => (
          <Skeleton key={at} className="h-8 w-40 max-sm:hidden" />
        ))}
        {/* The right end: the board's switch, Sort, then the list's actions. */}
        <div className="ml-auto flex gap-3 max-sm:hidden">
          {board && <Skeleton className="h-8 w-27" />}
          {sort && <Skeleton className="h-8 w-20" />}
          {actions > 0 && (
            <div className="flex gap-2">
              {Array.from({ length: actions }, (_, at) => (
                <Skeleton key={at} className="h-8 w-32" />
              ))}
            </div>
          )}
        </div>
      </div>
      {board ? (
        <div className="flex min-h-0 flex-1 gap-4 overflow-hidden">
          {Array.from({ length: 5 }, (_, at) => (
            <div
              key={at}
              className="flex w-64 shrink-0 flex-col gap-2 rounded-xl bg-muted/50 p-2"
            >
              <Skeleton className="h-6 w-32" />
              {Array.from({ length: 3 }, (_, card) => (
                <Skeleton key={card} className="h-28 rounded-lg" />
              ))}
            </div>
          ))}
        </div>
      ) : (
        <Card className="gap-0 py-0">
          {/* px-4, as a table on a page starts its first column on the card's 16px inset. */}
          <div className="flex h-10 items-center gap-4 border-b px-4">
            {columns.map((share, at) => (
              <div key={at} className="min-w-0" style={{ flex: share }}>
                <Skeleton className="h-3.5 w-20 max-w-full" />
              </div>
            ))}
          </div>
          {Array.from({ length: rows }, (_, row) => (
            <div
              key={row}
              className="flex items-center gap-4 border-b px-4 last:border-b-0"
              style={{ height: rowHeight }}
            >
              {columns.map((share, at) => (
                <div key={at} className="min-w-0" style={{ flex: share }}>
                  {/* Widths that vary by row and column, but the same on every load, so the server and browser agree. */}
                  <Skeleton
                    className="h-4"
                    style={{ width: `${60 + ((row * 7 + at * 13) % 35)}%` }}
                  />
                </div>
              ))}
            </div>
          ))}
        </Card>
      )}
      {/* The count under the list, as ListPager draws it. */}
      {!board && (
        <div className="flex h-8 items-center">
          <Skeleton className="h-4 w-28" />
        </div>
      )}
    </>
  )
}
```
