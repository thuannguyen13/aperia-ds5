# Page Layout

Every page follows one layout, so users find its location, its content, and its sections in the same places across the interface.

## Principles

- **Every page shows where it sits.** Its section and its title appear at the top, so users never lose their place.
- **A page shows where it lives, not how users reached it.** The same page always shows the same location.
- **Sections follow the order of the work.** What users need first comes first.
- **Lines stay a readable length.** On a wide screen, the content stops widening and stays centered.
- **Content side by side lines up on one column grid.** Every page splits its width the same way, so layouts look planned, not placed by eye.
- **Side-by-side content stacks when space runs out.** It falls into one column in the same order, so nothing is squeezed or lost.

## The app decides

- Which sections a page has after its page header, such as a row of tiles, a list toolbar, a table, or cards.
- Which controls belong to the whole pane, at the end of the pane header.
- Which split a page uses, and what each of its columns holds.
- Any other layout, such as a settings page's fixed menu, a narrower column for a page that is only a form, or panes side by side.
- The layout inside each section, such as a grid of tiles in a card.

## Options

### Widths

| Width | Fills | For |
|---|---|---|
| Centered | The page column, up to its widest | Every page whose sections fit the column, such as a list or a record |
| `FullWidth` | The whole pane | A section wider than the centered column, such as a board or a table with many columns |

### Splits

Splits sit on a 12-column grid, and each is named by the columns its parts span.

| Split | In a column under `@min-page-lg` | For |
|---|---|---|
| Full | One column | A section that needs the column's whole width, such as a list or a table |
| 9/3 | Main column, then side column | A page's own work, with its context beside it, such as a record and its related records and contacts |
| 6/6 | Left part, then right part | Two sections of one kind that users compare, such as two charts |
| 3/6/3 | Start column, main column, then end column | A main column between two narrow columns, such as navigation or filters at the start and context at the end |

## Choosing a width

| Rule | Why |
|---|---|
| Use `FullWidth` for a section wider than the centered column, such as a board or a table with many columns. | Every part of the section shows at once. |
| Keep every other page centered. | On a wide screen, a line of text or a row stretched edge to edge is hard to follow. |

## Choosing a split

The rules run in order, and the first one that fits decides.

| Rule, in order | Why |
|---|---|
| Use 9/3 when a page's own work has context to keep in view, such as a record's related records and contacts. | The page's own work keeps most of the width, and its context stays in view beside it. |
| Use 3/6/3 only when a page has a narrow column for each side, such as navigation or filters at the start and context at the end. | With one side alone, 9/3 leaves the main column more room. |
| Use 6/6 for two sections of one kind that users compare, such as two charts. | Two parts of one width and one height read as a pair. |
| Use Full for every other section. | A split narrows each part, which helps only when the parts belong side by side. |

## Rules

### Start every page with its page header

A page that opens with anything else leaves users unsure which page they are on. See the rule on naming the page once, on [Page Header](../patterns/page-header.md), for the one case where a page may skip it.

- **Do:** Put the page header above every other section, even on a page that fills the pane, such as a board.
- **Don't:** Leave a page without a title.

### Space a page's sections evenly

Place each section straight in the page column, with no margin of its own and no box around two sections. The page column then puts the same space between every pair, the step on [Spacing and Sizes](spacing-and-sizes.md). Two sections in one box touch, and a section with no space under it reads as part of the next one.

- **Do:** Give each part of a page its own section, such as the page header, a row of tiles, and a card.
- **Don't:** Wrap a page's title and its search box in one box, so they touch.

### Put the page's own work in the main column

Put the work's context in the side column, such as related records and contacts. Users then read the work first and find the context beside it.

- **Do:** Keep every part of the page's own work in the main column, such as a record's details and its tasks.
- **Don't:** Add a side column for sections that are the page's own work.

### Keep one scroll

When a list on a page has more than 10 items, show its latest 10, then View All, which opens every item in a sheet. A section that scrolls up and down on its own catches the mouse wheel, and the page stops moving.

- **Do:** Let content wider than its section scroll sideways inside the section, such as a wide table in a card.
- **Don't:** Give a section a fixed height that makes its content scroll on its own.

### Keep a page's own content out of the pane header

Put everything that belongs to one page in its sections, such as its title in the page header and its filters in the list toolbar. A pane header, when the app adds one, then shows only where users are.

- **Do:** Show "Prospects / Northwind Payments" in the pane header.
- **Don't:** Put a record's status chip or an Add button in the pane header.

### Stack a split's sections in its columns

In a 9/3 or a 3/6/3, each column holds its own sections, one under another, and each section is as tall as its content. A section that runs across the page under the columns leaves an empty gap under the shorter column.

- **Do:** End each column where its last section ends, even when the columns end at different heights.
- **Don't:** Stretch a section in the shorter column down to the height of the longer one.

### Pair sections that keep one height

Both parts of a 6/6 take the taller one's height, so the section under them starts on one line. Pair sections whose content has a set height, such as two charts. A section that grows with its content leaves blank space beside one of a set height.

- **Do:** Pair two sections of one kind and one height, such as two charts by month.
- **Don't:** Pair a section that grows, such as a list of tasks, with one of a set height, such as a chart.

## Composition

- [`AppPane`](../components/app-shell.md) holds `AppPaneContent`, the page column, and an optional `AppPaneHeader`, the pane header, above it. Each section of a page is a direct child of `AppPaneContent`, with no margin of its own.
- Add a pane header only for the app's own needs, such as a breadcrumb on a page that sits under another, or Close on a side pane.
- A breadcrumb in the pane header is built from the [`Breadcrumb`](../components/breadcrumb.md) parts in `AppPaneHeaderContent`. Its last crumb is the page's title, the same as the `PageHeader` title.
- `PageHeader` is the first section of the page column.
- A breadcrumb starts with the page's section and ends with the page's title. A section's own page needs none. See [App Shell](app-shell.md) for the zones around the pane.
- A record that belongs to another record shows the parent record's page in its breadcrumb, wherever users came from.
- A record page puts its tiles before its cards, and a list page puts its toolbar before its table or board.
- `AppPaneContent` centers the page column and caps its width. `FullWidth` anywhere in a page gives the page the whole pane.
- Build a split from Tailwind's grid classes on `grid-cols-12`, with its parts side by side from `@min-page-lg:`, the page column's container step on `AppPaneContent`. A split follows the page column's width, not the window's, so it still stacks correctly when the sidebar is open or a pane sits beside it, as the column-width rule on [Screen Sizes](screen-sizes.md) asks.
- A split is a direct child of `AppPaneContent`, so the query measures the page column and no container inside it.
- A split of columns is `items-start`, so each column ends where its sections end. A 6/6 keeps the grid's own stretch.

The app builds its breadcrumb once from the routes and the page's title:

```tsx
// The app's own. crumbs: the levels above the page, from the routes.
<AppPaneHeader>
  <AppPaneHeaderContent>
    <Breadcrumb>
      <BreadcrumbTrail crumbs={crumbs} link={Link}>
        <BreadcrumbList>
          {crumbs.map((crumb) => (
            <Fragment key={crumb.label}>
              <BreadcrumbItem className="max-md:hidden">
                <BreadcrumbLink asChild>
                  <Link href={crumb.href}>{crumb.label}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="max-md:hidden" />
            </Fragment>
          ))}
          <BreadcrumbItem>
            <BreadcrumbPage>{title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </BreadcrumbTrail>
    </Breadcrumb>
  </AppPaneHeaderContent>
</AppPaneHeader>
<AppPaneContent>{children}</AppPaneContent>
```

```tsx
{/* 9/3. A 3/6/3 is the same, with @min-page-lg:col-span-3,
    @min-page-lg:col-span-6, and @min-page-lg:col-span-3. */}
<div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 @min-page-lg:grid-cols-12">
  <div className="grid grid-cols-[minmax(0,1fr)] gap-4 @min-page-lg:col-span-9">{/* main column */}</div>
  <div className="grid grid-cols-[minmax(0,1fr)] gap-4 @min-page-lg:col-span-3">{/* side column */}</div>
</div>

{/* 6/6 */}
<div className="grid grid-cols-[minmax(0,1fr)] gap-4 @min-page-lg:grid-cols-2">{/* two sections */}</div>
```

- Two sections that grow, such as two lists, sit side by side only at the foot of a page or a column, as an `items-start` split.
- See the column-width rule on [Screen Sizes](screen-sizes.md) for the other widths where a page's sections change.
- For the layout inside a section, see the page for its content, such as [Card](../components/card.md) or [Data Table](../components/data-table.md).
