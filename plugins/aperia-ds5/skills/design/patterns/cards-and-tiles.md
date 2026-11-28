# Cards and Tiles

Cards group a page's related content under titles, and tiles show the numbers people check at a glance.

## Principles

- A tile shows one number, with a label above it and an optional hint under it. A bar can go under the number to show progress.
- A figure too wide for its tile, such as $1,234,567,890 in a narrow one, shrinks to fit, down to a floor of `text-xs`. It is never cut and never broken in the middle of a number. A tile's size follows its width, so tiles in one row can show figures of different sizes.
- Tiles sit in a row under the page header, and the tiles in a row line up.
- The main column holds the record's own content first, such as what is sold and its details. The work on the record follows, such as Tasks and Notes.
- The side column holds related records and people, such as Contacts, with the history card last.

## The app decides

- Which numbers get a tile, and whether a tile has a hint or a bar.
- Whether a page has a side column, and which cards sit in each column.

## Choosing a box

See [Card](../components/card.md) for when a group of items takes a card.

| Content | Use |
|---|---|
| A group of records or values, such as Details, Tasks, or Recent Activity | A card |
| One number that people check at a glance, such as Open Prospects or Overdue Tasks | A tile |

## Rules

### 1. Put Add in the header, beside the records

Put Add in the card header's action, beside the title and the count. See [Empty States](../foundations/empty-states.md) 3 for an empty card.

- **Do:** Put Add in the card header, beside the title and the count of Tasks.
- **Don't:** Put Add under the list.

### 2. Label what a tile's number counts

Say what the number counts in its label, and keep the number in the body color. Status color stays on badges. See [Status](status.md) 4.

- **Do:** Put "Overdue Tasks" above a 3 in the body color.
- **Don't:** Show a bare number, or color the number red.

### 3. Use one page of cards, not page tabs

Put a record's tasks, notes, and history in cards on one scrolling page. Content behind a tab is content people never see.

- **Do:** Put a record's tasks, notes, and history in separate cards on one page.
- **Don't:** Split the record into Tasks, Notes, and History views with tabs across the top of the page.

## Composition

- Build every card, the details card too, as the titled card recipe of `Card`.
- Build the tile in the app from plain elements with the `surface` utility. A bar under the number is a [`Progress`](../components/progress.md).

```tsx
<div className="surface flex min-w-0 flex-col gap-0.5 px-4 py-3">
  <span className="text-xs wrap-anywhere text-muted-foreground">Overdue Tasks</span>
  <div className="@container">
    {/* `text-2xl`, or the most that fits the tile's width, never under `text-xs`. 0.6 is the widest a character runs, in ems,
        and 14 is the figure's length, "$1,234,567,890". */}
    <span
      className="block text-2xl font-semibold tabular-nums wrap-anywhere"
      style={{ fontSize: "clamp(0.75rem, calc(100cqw / 8.4), 1.5rem)" }}
    >
      $1,234,567,890
    </span>
  </div>
  {/* An optional bar goes here, under the number. */}
  <span className="mt-auto text-xs wrap-anywhere text-muted-foreground">Oldest was due 11/02/2026</span>
</div>
```

- Work the figure's size out from the string's length times 0.6, as above, so the figure is the right size on the first paint. A short figure such as 3 stays `text-2xl` and needs no style.

- The hint has `mt-auto`, so the hints of a row of tiles stay level whether or not a tile has a bar.
- A tile inside a card drops `surface px-4 py-3`. See Card's When not to use.
- A row of tiles is two to a row, then four from `@min-page-md`. See [Screen Sizes](../foundations/screen-sizes.md) for the widths.

```tsx
<div className="grid grid-cols-2 gap-4 @min-page-md:grid-cols-4">{/* tiles */}</div>
```

- A side column is a grid of four columns from `@min-page-lg`, where the main column spans three. Two short cards in the main column sit side by side from the same width.

```tsx
<div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 @min-page-lg:grid-cols-4">
  <div className="grid grid-cols-[minmax(0,1fr)] gap-4 @min-page-lg:col-span-3">{/* main column */}</div>
  <div className="grid grid-cols-[minmax(0,1fr)] gap-4">{/* side column */}</div>
</div>
```

- See [Details](details.md) for the details card and [History](history.md) for the history card.
