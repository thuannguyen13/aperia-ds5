# Tables

Tables help users compare records by scanning down their columns, and open the one they need.

## When to use

Use a table when both of these hold:

- Every record has the same kinds of values, so each column holds one kind.
- Users compare records by scanning down a column.

It fits the records that are a page's subject, such as prospects, and the records that belong to a page's record, such as an opportunity's line items.

## When not to use

- For one record's own values, which have no columns to compare, use a [Card](../components/card.md) with its values lined up in one column.
- For tasks or notes that share no columns, which users read one after another, use an [Item](../components/item.md) list in a card.

## Principles

- **A record opens from its name.** The name is a link, so users see what opens the record and can open it in a new tab.
- **Anything users can click in a cell is in the Link color.** Everything else is plain text, so users see at a glance what responds.
- **Groups read as one block.** A heading band names each group and, when it has one, carries its total, so users see each group's size before reading its rows.

## The app decides

- Which columns the table has, and in which order.
- Whether the rows fall into groups.
- Which actions a row has, and which of them sit beside More Actions.

## Choosing a view

| Content                                                                                                          | View                                                                                                                                                                           |
| ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Records that are the page's subject, such as prospects                                                           | A table in a white box, under the list toolbar, which [`DataTable`](../components/data-table.md) draws. See [Card](../components/card.md) and [List Toolbar](list-toolbar.md). |
| Records that belong to the page's record and that users compare by columns, such as an opportunity's line items | A table in a card, with no toolbar. See [Sort](sort.md) for the card's header.                                                                                                 |

## Rules

### Put the column headings right under the card header

In a card, the first divider is the one under the headings, so the table belongs to its card.

- **Do:** Start a table's headings right under the card's title, with the first divider under the headings.
- **Don't:** Put a border, divider, or header line between the card's title and the headings, which makes the card look split.

### Put a row's actions in its More Actions menu

Put a row's actions in a More Actions (⋯) menu at the row's end, so no one deletes data by accident. Bring out up to 2 actions that users use often, as icon buttons beside the More Actions button. Put a destructive action last in the menu, after a divider. It is still confirmed. See [Confirmations and Delete](confirmations-and-delete.md).

When a row has 2 actions or fewer, show them as buttons, with no menu. A button that shows only on hover also shows on keyboard focus, and stays visible on a touch screen.

- **Do:** Put a row's less frequent actions in the menu, and bring out the one users use most, such as Mark Complete.
- **Don't:** Line up an icon button for every action on each row, such as Edit, Reassign, and Delete.

## Composition

- A list page's table is `DataTable` from `aperia-ds5/data-table`. Build one from its parts only for a different layout, actions on selected rows, or server paging. See [Data Table](../components/data-table.md).
- Build any other table from [`Table`](../components/table.md). In a card, put it straight inside, as in [Card](../components/card.md).
- The record's name, and anything else users can click in a cell, is a `RecordLink`, which [Table](../components/table.md) describes. A row takes no click of its own.
- A row's menu is a [`DropdownMenu`](../components/dropdown-menu.md) that an icon button named More Actions opens, in the table's last column.

### Scroll table

Build the scroll table in the app as a `div` around `Table`. The region takes keyboard focus and a name, because the
table's own scroll is out of the keyboard's reach, even when its cells hold links to Tab to.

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
  <TableCell
    colSpan={columnCount}
    className="text-xs font-medium text-muted-foreground"
  >
    <div className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-1.5">{logo}Acme Bank</span>
      <span className="flex items-center gap-1 tabular-nums">$48,500</span>
    </div>
  </TableCell>
</TableRow>
```

- The band keeps the `muted` fill under the pointer, so it never reads as a hovered row.
- A record opens from its name on its own page or in a sheet; see [Forms in Sheets](forms-in-sheets.md) for which. In a view with several panes, it opens in the pane beside the table, as the rule to show details in a pane on [App Shell](../foundations/app-shell.md) says.
- A group's heading band holds the group's name and, at its end, a total or buttons.
