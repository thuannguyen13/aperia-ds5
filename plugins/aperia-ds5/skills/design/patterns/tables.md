# Tables

Tables let people scan and compare records by their columns, on a list page or inside a card. See
[Table](../components/table.md) for the table's own rules.

## Principles

- A table on a list page sits under the list toolbar, on a surface of its own.
- Each row stays on one line. Numbers, including amounts, are right-aligned in their column.
- A cell with no value shows the empty value. See [Empty States](../foundations/empty-states.md).
- A row opens its record, on its own page or in a sheet.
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
| Records that are the page's subject, such as prospects | A table on the page, under the list toolbar. See [List Toolbar](list-toolbar.md). |
| Records that belong to the page's record and that people compare by columns, such as an opportunity's line items | A table in a card. The card's header holds Sort and Add, so the list needs no toolbar. |
| A few items with no columns to compare, such as a record's tasks or notes | A list of rows in a card. |
| One record's own values | Labeled values in a card, never a table. See [Details](details.md). |

## Rules

### 1. Put the column headings right under the card header

In a card, the first divider is the one under the headings, so the table belongs to its card.

- **Do:** Start the Tasks table's headings right under the title, with the first divider under the headings.
- **Don't:** Put a border, divider, or header line between the card's title and the headings, which makes the card look
  split.

### 2. Run a table to the card's edges

The table fills the card's width and reaches its bottom edge, and its first column starts on the title's line.

- **Do:** Run the Tasks table edge to edge, with its first column starting on the title's line.
- **Don't:** Box a bordered table inside the card, which puts a border inside a border.

### 3. Keep a row's actions in its More actions menu

Put every action of a row in a More actions menu at the row's end, so every row stays one line of values. Show up to
two actions that people use on most rows as icon buttons before the menu. Put a destructive action, such as Delete,
last in the menu, after a divider. A row with no actions has no button.

When something else already uses the row's click, the row holds one button and no menu. The button shows on hover and
keyboard focus, and stays visible on a touch screen:

- A task in a Tasks card holds Edit, because its checkbox ticks the task.
- A note in a Notes card holds Delete, for the note's author, because the note's text is there to read and copy.
- A line item in the Edit Line Items sheet holds Remove, because its fields take the click.
- A status in a list's row holds a chevron beside the status badge, which opens the status change.

- **Do:** Put Edit, Reassign, and Delete in a task row's More actions menu, and show Mark Complete before it.
- **Don't:** Line up an icon button for every action on each row, or add an Open or View button to a row.

### 4. Open a record by what it holds

A record with its own related content, such as a prospect with contacts, activity, and line items, opens on its own
page. A small record, such as an option, a note, or a task, opens in a sheet. A person who may not change it sees the
sheet read-only. See [Forms in Sheets](forms-in-sheets.md) and
[Disabled With a Reason](../foundations/disabled-with-a-reason.md).

- **Do:** Open a task in a sheet from its row, with Delete at the start of the sheet's footer.
- **Don't:** Open a task on a page of its own that holds only its few fields.

## Composition

- Build a table from [`Table`](../components/table.md). On a list page, give it the `surface` utility. In a card, put it
  straight inside, as in [Card](../components/card.md).
- In a card, pad the first and last cells `pl-4` and `pr-4`.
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

On a list page, add the `surface` utility to the region.

### Group row

Build the group row in the app from `TableRow` and `TableCell`. Put each group in its own `TableBody` when the groups
can be reordered.

```tsx
<TableRow className="bg-muted hover:bg-muted">
  <TableCell colSpan={columnCount} className="pl-4 pr-4 text-xs font-medium text-muted-foreground">
    <div className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-1.5">{logo}Acme Bank</span>
      <span className="flex items-center gap-1 tabular-nums">$48,500</span>
    </div>
  </TableCell>
</TableRow>
```

- The band keeps the `muted` fill under the pointer, so it never reads as a hovered row.
