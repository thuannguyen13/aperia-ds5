# Tables

Tables let people scan and compare records by their columns, on a list page or inside a card.

## When to use

- Records that people scan and compare by their columns, such as prospects or an opportunity's line items.

## When not to use

- A few items with no columns to compare, such as a record's tasks or notes, take a list of rows in a card.
- One record's own values take labeled values in a card, never a table. See [Details](details.md).

## Principles

- Each row stays on one line.
- A cell with no value shows the empty value. See [Empty States](../foundations/empty-states.md).
- A row opens its record, on its own page or in a sheet. See [Forms in Sheets](forms-in-sheets.md) for which.
- A band heads each group of rows, with the group's name and, at its end, a total or buttons.
- A table wider than its box scrolls sideways inside the box. On a phone, a table keeps every column, so the page never
  scrolls sideways.

## The app decides

- Which columns the table has.
- Whether the rows fall into groups.
- Which actions a row has.

## Choosing a view

| Content | View |
|---|---|
| Records that are the page's subject, such as prospects | A table in a white box, under the list toolbar, which [`DataTable`](../components/data-table.md) draws. See [Card](../components/card.md) and [List Toolbar](list-toolbar.md). |
| Records that belong to the page's record and that people compare by columns, such as an opportunity's line items | A table in a card, with no toolbar. See [Sort](sort.md) for the card's header. |

## Rules

### 1. Put the column headings right under the card header

In a card, the first divider is the one under the headings, so the table belongs to its card.

- **Do:** Start the Tasks table's headings right under the title, with the first divider under the headings.
- **Don't:** Put a border, divider, or header line between the card's title and the headings, which makes the card look
  split.

### 3. Put a row's actions in its More actions menu

Put a row's actions in a More actions (⋯) menu at the row's end, so no one deletes data by accident. The app may bring
out up to 2 actions that people use often, as icon buttons beside the More button. Put a destructive action last in the
menu, after a divider. It is still confirmed. See [Confirmations and Delete](confirmations-and-delete.md).

A row with 2 actions or fewer shows them directly, with no menu, and the app may override this. A row with one action
has no menu when something else already uses the row's click. The button shows on hover and keyboard focus, and stays
visible on a touch screen, such as:

- A task's Edit, because its checkbox ticks the task.
- A note's Delete, for the note's author, because the note's text is there to read and copy.
- A line item's Remove, because its fields take the click.
- A status's chevron beside its badge, which opens the status change.

- **Do:** Put a row's Edit, Reassign, and Delete in the menu, and bring out Mark Complete beside it.
- **Don't:** Line up an icon button for every action on each row, or add an Open or View button to a row.

## Composition

- A list page's table is `DataTable` from `aperia-ds5/data-table`. Build one from its
  parts only for a different layout, actions on selected rows, or server paging. A column of numbers takes
  `meta: { align: "right" }`, so its heading stays over its numbers.
- A cell's text ends in "…" past a set width, and a badge, an amount, or a button stays whole. A `DataTable` column
  gets that text when it has no `cell`, and takes a look such as `font-medium` from `meta: { cellClassName }`. A column
  widens with `*:max-w-*` on its cells, and a cell's own `whitespace-*`, `truncate`, or `max-w-*` class replaces the cap.
- `DataTable` with no rows at all shows its empty state in place of the toolbar, the headings, and the footer. Its
  title comes from `noun`, and `empty` adds a line and the buttons that add records. Rows that a search or filters leave
  out keep the toolbar. See [Empty States](../foundations/empty-states.md) 4 and 5.
- Build any other table from [`Table`](../components/table.md). In a card, put it straight inside, as in
  [Card](../components/card.md).
- See [Money and Numbers](../foundations/money-and-numbers.md) for how numbers line up.
- A control in a cell takes a name by its row and its column. See [Table](../components/table.md) 4.
- A wide table on a list page renders `FullWidth`, which fills the width beside the sidebar.

### Scroll table

Build the scroll table in the app as a `div` around `Table`. The region takes keyboard focus and a name, because the
table holds nothing to Tab to and its own scroll is out of the keyboard's reach.

```tsx
<div
  role="region"
  aria-label="Commissions"
  tabIndex={0}
  className="overflow-x-auto outline-none focus-visible:ring-2 focus-visible:ring-ring *:data-[slot=table-container]:overflow-visible"
>
  <Table>…</Table>
</div>
```

### Group row

Build the group row in the app from `TableRow` and `TableCell`. Put each group in its own `TableBody` when the groups
can be reordered.

```tsx
<TableRow className="bg-muted hover:bg-muted">
  <TableCell colSpan={columnCount} className="text-xs font-medium text-muted-foreground">
    <div className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-1.5">{logo}Acme Bank</span>
      <span className="flex items-center gap-1 tabular-nums">$48,500</span>
    </div>
  </TableCell>
</TableRow>
```

- The band keeps the `muted` fill under the pointer, so it never reads as a hovered row.
