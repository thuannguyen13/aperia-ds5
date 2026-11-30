# Sort

Sort lets users put a list in the order they need, by choosing a column and a direction.

## When to use

- Putting a list in the order users need for reading, by a column and a direction.

## When not to use

- The order users save by hand takes [Reordering](reordering.md).

## Principles

- **A sort applies at once.** Users see the new order as they choose it, with nothing to confirm.
- **A list has one order.** A column heading and Sort set the same order, so users never see two that compete.

## Behavior

- The Sort button reads "Sort" while the list is in its own order. Once a column is chosen, it names the column, such as "Sort: Last Alert".
- Items with no value sort lowest, and names sort the way users read them. Capitals and accents do not split names, and "Queue 10" follows "Queue 9".

## The app decides

- Which columns the list sorts by.
- Whether a table also sorts from its column headings.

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

Sort a list with the one shared Sort control, so users find Sort in one place. A table that also sorts from its headings keeps the
Sort control, because a phone, a board, and a list in a card have no headings to press.

- **Do:** Turn heading sort on for a wide grid that users re-sort often, and keep the Sort control beside it.
- **Don't:** Sort from the headings alone, or build an app's own sort dropdown.

### Start each column in the direction users want

Users rarely flip the direction when each column starts the way they most often read it.

- **Do:** Start Monthly Volume at the largest amount and Created at the newest date.
- **Don't:** Start an amount at the smallest.

## Reference

| List | Where Sort sits |
|---|---|
| A table or a board on a page | At the right end of the list toolbar. See [List Toolbar](list-toolbar.md). |
| A list inside a card | At the right end of the card's header, before Add. |

## Composition

- `SortControl` goes in `ListToolbar`'s `sort` on a list page. In a [titled card](../components/card.md), put it in
  `CardAction`, before the Add button.
- Set `starts` to `"desc"` on a column that starts highest first.
- Sort rows with `sortRows` from `aperia-ds5/list`, with the same fields on the server.
- Pass `headingSort` to `DataTable` to let headings sort too, or `sort` to `DataTableContent` in a table built from the
  parts. Build no sortable `TableHead` by hand.
- A table's column headings sort only when the table turns on `headingSort`.
