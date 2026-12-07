# Sort

Sort lets users put a list in the order they need, by choosing a column and a direction.

## When to use

- Putting any list in the order users need for reading, by a column and a direction, such as a table, a board, or a list of items. In a table, Sort and the headings set one order, as [Data Table](../components/data-table.md) shows.

## When not to use

- The order users save by hand takes [Reordering](reordering.md).

## Principles

- **A sort applies at once.** Users see the new order as they choose it, with nothing to confirm.
- **A list has one order.** A column heading and Sort set the same order, so users never see two that compete.

## Behavior

- The Sort button reads "Sort" while the list is in its own order. Once a column is chosen, it names the column, such as "Sort: Last Alert".
- From the tablet width up, Sort is a menu. Under Sort By come Default Order and each column, and under Direction come Ascending and Descending. A check marks the column and the direction in use.
- On a phone, Sort opens as a sheet from the bottom, as Filter does, titled Sort, with Sort By and its columns, Direction pinned under them, and Apply Sort.
- On a phone, in the list's own order, the direction is disabled, and a tap on it opens its reason in a tooltip.
- On a phone, picks change a draft. Apply Sort applies it and closes the sheet; × or Escape drops it, and the list keeps its sort.
- Picking a column from Default Order sorts it ascending, for every column, numbers and dates too. Switching to another column keeps the direction, which changes only when users pick one.
- Picking a column or a direction applies it at once and keeps the menu open, so the button's label changes as users pick. Escape or a click outside closes it.
- In the list's own order, Ascending and Descending stay in their place, disabled, with the reason "Pick a column to choose a direction."
- The Sort menu shows at most 10 columns at a time and is never taller than the room on the screen. Its columns scroll between Sort By and the direction, so Ascending and Descending stay in view however many columns the list has.
- Picking a column applies it without moving the page or the menu.
- The arrow keys move through the columns and the directions, and typing a column's first letters moves to it.
- On a touch screen, each item is at least 36px tall. With a mouse, it is 32px.
- A screen reader hears each column and direction as a choice, checked or not, and a disabled direction as unavailable.
- Items with no value sort lowest, and names sort the way users read them. Capitals and accents do not split names, and "Queue 10" follows "Queue 9".

## The app decides

- Which columns the list sorts by.
- Whether a table's column headings stay plain text. They sort by default.

## Options

### Sizes

| Size | Height | For |
|---|---|---|
| `default` | 32 | A list toolbar on a page |
| `sm` | 28 | A place where the buttons beside it are `sm` |

## Choosing a size

| Rule | Example | Why |
|---|---|---|
| Use `default` in a list toolbar and in a card's header, as [Button](../components/button.md)'s Choosing a size says. | A prospect list's toolbar, Detection Queues | It is as tall as the search and the `default` Add beside it. |

## Rules

### Use one Sort per list

Sort a list with the one shared Sort control, so users find Sort in one place. A table's headings sort the same one order over the same columns, and each shows the other's change. A list that users also read on a phone, as a board, or in a card keeps the Sort control, because those have no headings to press.

- **Do:** Keep the Sort control beside the headings on a list that users also open on a phone.
- **Don't:** Build an app's own sort dropdown, or let Sort list fewer columns than the headings sort.

## Reference

| List | Where Sort sits |
|---|---|
| A table or a board on a page | At the right end of the list toolbar. See [List Toolbar](list-toolbar.md). |
| A list inside a card | At the right end of the card's header, before Add. |

## Composition

- `SortControl` goes in `ListToolbar`'s `sort` on a list page. In a [titled card](../components/card.md), put it in `CardAction`, before the Add button.
- `SortControl` is built on [`DropdownMenu`](../components/dropdown-menu.md). Its columns and directions are `DropdownMenuRadioItem`s, so it has a menu's rows, keys and scrolling. Build no sort menu of an app's own from those parts.
- On a screen narrower than `sm`, the same signal as `ListToolbar`'s phone row, `SortControl` opens a bottom [`Sheet`](../components/sheet.md) instead, with the columns as a `RadioGroup` of `Field` rows, the direction as a `ToggleGroup`, and Apply Sort in the sheet's fixed footer, as Filter's sheet is built. Which panel opens follows the screen, not the toolbar's width.
- Sort rows with `sortRows` from `aperia-ds5/list`, with the same fields on the server.
- `DataTable`'s headings sort by default, and `headingSort={false}` keeps them plain. Every column that can sort is in both the headings and Sort, and `enableSorting: false` takes a column out of both. In a table built from the parts, pass `dataTableSortFields(table)` to both the toolbar and `DataTableContent` as `sort`, or `true` to `DataTableContent` when the table has no Sort control. Build no sortable `TableHead` by hand.
- A heading's sort cycle, the same with or without the Sort control, is on [Data Table](../components/data-table.md). Default Order in Sort returns the list's own order too.
