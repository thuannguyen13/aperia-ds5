# Filters

Filters let users narrow a list to the rows they need, by the values they set on its columns.

## When to use

- Narrowing any list by its values, whether it is a table, a board, or a list of items. [Data Table](../components/data-table.md) builds them into a table.

## Principles

- **Clearing filters is not destructive.** It only changes what the list shows, so Clear All and each row's × stay plain buttons.
- **A filter uses its column's name.** It matches the column heading, so users connect a filter to the column it narrows.

## Behavior

### Layout and sizing

- Simple filters are fixed controls on the toolbar's row, after the search. A choice is a select, a yes or no is a switch, and a span of days is a date range picker.
- Advanced filters are one Filter button after the search. Its count says how many filters are on, and only a filter with a value counts.
- The Filter button opens a popover under it, 720px wide, or the window's width less 32px in a narrower window. The popover has a row for each filter under the headings Column, Operator, and Value, with a × at the end of each row. Add Filter sits at the bottom left, and Clear All at the bottom right.
- The popover has no title, since the Filter button above it names it, and a screen reader hears it as Filters.
- Until a row has its column, its Operator and Value are disabled, with the reason "Pick a column first."
- Every way to compare reads as words, never a symbol, and shows in full in the Operator select and its list, with no label ending in "…".
- On a phone, both forms sit behind one Filter icon button beside the search. The filters that are on do not show as chips. The count on the button says how many are on, and its sheet lists them and clears them.
- The phone's sheet covers the screen, with the title Filters and a close button. A footer stays at its foot while the filters above it scroll, with Clear All at its left and Apply Filters at its right. A filter's own step has the same footer.

### Interaction

Advanced filters on a desktop:

- On a desktop, every change applies at once, with no button to apply.
- The popover opens with focus on the first row's Column. A list with no filters opens on one empty row.
- Add Filter adds an empty row and keeps focus on Add Filter. A row with no column picked narrows nothing.
- Column lists every column, the ones already filtered too, so one column can hold several filters, such as a lowest and a highest Annual Volume. A row must pass every filter that is on.
- Picking another column in a row starts that filter over, with the column's first way to compare and no value. A filter with no value stays in its row, narrows nothing, and is not counted.
- A column of choices shows its value as a button that reads the picked choices, such as "Proposal, Negotiation". The button opens the choices as boxes to tick, with a search above them only when there are more than 8. Users tick several, and the list stays open. The list is as wide as its longest choice, up to 320px, where a longer choice ends in "…". Each choice is a row as tall as a menu's, 32px with a mouse, with its box and words in the row's middle. A row passes when it matches any picked choice.
- Escape closes an open list of choices. A second Escape closes the popover and returns focus to the Filter button.
- Tab goes along each row, from Column to Operator, Value, and ×, then to the next row, then to Add Filter and Clear All.
- The × removes its row. Clear All removes every filter and leaves one empty row. While there is nothing to clear, Clear All is dimmed, with the reason "No filters to clear."
- After × or Clear All, no control has focus. The next Tab goes to the first row's Column.

Simple filters:

- A select's first choice narrows nothing, such as "All stages", and picking it removes the filter. A switch that is on is a filter that is on. A date range may leave either end open.
- Each column holds one filter.

Filters on a phone:

- Tapping Filter opens the sheet with focus on the first filter, or on Add Filter when none is on. Escape closes the sheet and returns focus to the Filter button.
- Each filter that is on is a line with its column and its values. The line opens that filter on its own step, and the × at its end removes it. With none on, the sheet says "No filters applied."
- Add Filter lists the columns. Picking one adds the filter and opens its step.
- A step has Back to Filters, the column's name, then Operator, a select, when the column has more than one way to compare, and Value.
- In simple filters, each column is a line with its value, or its first choice, that opens its own step. A yes or no is a switch on its line.
- On a phone, the filters apply when users press Apply Filters, which closes the sheet. Until then the list keeps its filters.
- Closing the sheet any other way drops the changes, and the list keeps its filters.
- Clear All empties every filter in the sheet, to apply with Apply Filters. It is dimmed with the same reason while there is nothing to clear.
- After Back or Add Filter, focus is on the sheet itself, not on a control.

Clearing from the empty list:

- A list that its search or filters leave with no rows shows No Results with Clear Filters. Clear Filters empties the search and every filter at once, and moves focus to the list's search, or to the toolbar's first control when the list has no search.

### States and feedback

| State                     | What users see                                                                                                         | What users can do                                         |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| No filter is on           | The Filter button with no count                                                                                         | Pick a column and set a filter                             |
| Filters are on            | The count on the Filter button, and the list narrowed to the rows that pass every filter                                | Change a value, add or remove a filter, or press Clear All |
| A filter has no value yet | Its row, reading Pick a value, and no count for it                                                                      | Set a value, or remove the row                             |
| Nothing matches           | The toolbar, and No Results with Clear Filters in the list's place. See [Empty States](../foundations/empty-states.md). | Change the filters, or press Clear Filters                 |

## The app decides

- Which columns the list can be filtered by, and each column's kind.
- Which choice of a simple filter narrows nothing, such as "All stages".
- Which choices a column of choices offers, and whether each shows how many rows it leaves.
- Whether the filters apply in the app's own list or on the server.

## Options

### Forms

| Form       | Shows                                          | For                                                                                        |
| ---------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `advanced` | One Filter button that opens a popover of rows | A list users narrow by several columns, by text or numbers, or by several choices at once |
| `simple`   | A fixed control on the toolbar for each filter | A short list of filters that each take one pick, a yes or no, or a span of days            |

## Choosing a form

The rules run in order, and the first one that fits decides.

| Rule, in order                                                                                                         | Why                                                                                 |
| ---------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Use advanced filters for more than 4 filters.                                                                          | One Filter button holds any number of filters, and the toolbar stays one short row. |
| Use advanced filters for a filter on text, a number, or an amount, which needs a way to compare such as contains.     | Only the advanced rows have Operator.                                               |
| Use advanced filters for a filter that takes several values at once, such as Stage is Demo or Proposal.                | A simple filter takes one choice.                                                   |
| Use advanced filters for a long list of choices that users search, such as every owner in a large team.               | The advanced list of choices has a search.                                          |
| Use simple filters for 4 filters or fewer, each a pick from a short list, a yes or no, or a span of days.              | One click sets each, with every filter in view.                                     |

## Rules

### Use one filter form per list

When a list outgrows simple filters, move every filter into advanced filters. Two forms on one toolbar split the filters between two places.

- **Do:** Move every filter into the Filter button when a list outgrows simple filters, such as at its fifth filter.
- **Don't:** Put a Filter button beside simple filters on one toolbar.

### Show a filter's choices as boxes to tick

A filter's choices are option rows that show what is picked. A column of choices shows boxes to tick, and a yes or no shows radio buttons. Plain lines of text do not say whether a line is picked or can be picked, and a search over two or three choices only pushes them down.

- **Do:** List Open and Closed as two boxes to tick, with no search above them.
- **Don't:** List the choices as plain lines under a search field, with a check only beside the picked ones.

## Reference

### Ways to compare

| Column's kind | Ways to compare                                        | Value                                           |
| ------------- | ------------------------------------------------------ | ----------------------------------------------- |
| Text          | contains, does not contain, is, starts with, ends with, is empty, is not empty | A field to type in                              |
| Number        | is, is not, greater than or equals, less than or equals, is empty, is not empty | A field for a number                            |
| Amount        | is, is not, greater than or equals, less than or equals, is empty, is not empty | A field for an amount, after a $                |
| Choice        | is, is not, is empty, is not empty                     | Boxes to tick, several at once, with a search above more than 8 |
| Day           | is, is before, is after, is between, is empty, is not empty | A date, or a From and a To with is between      |
| Yes or no     | is                                                     | Yes or No, as radio buttons                     |

A column offers is empty and is not empty only when it can be blank, such as a Created day some rows never got. Neither takes a value, which users could never set, so the row leaves Value empty, with its × still at the row's end, and a phone's step shows Operator alone. A row counts as blank when it has no value, text with only spaces, no choices, or a day that cannot be read; 0 is a value.

For a strict comparison on a number or an amount, such as more than 700, add a second row, is not 700.

Simple filters take only a choice, a yes or no, and a day.

## Composition

- A field with `maxWidth: false` lets its list of choices grow to its longest choice, never past the screen.
- `ListToolbar` takes the filters as `filters`, with `form` set to `"simple"` for simple filters. A list that sends its filters to the server leaves out each field's `read`.
- A filter on a span of days is a field of the `day` type.
- A field with `nullable` offers is empty and is not empty, whose rules have no values (`values: []`). Set it only on a column some rows leave blank.
- A saved filter on `gt` or `lt`, which advanced filters no longer offer, still filters, and its select and its line on a phone read greater than or less than.
- Apply the filters with `filterRows` from `aperia-ds5/list`. A filter is a column, a way to compare, and its values as text, so a list can keep its filters in the page's address.
- The phone's sheet keeps its changes to itself until Apply Filters, which sends them to `onChange` at once. The app needs nothing more for it.
- A list with nothing left renders `NoResults`, with `by` and `onClear`. See [Empty States](../foundations/empty-states.md).
- A column's name in the filters is its heading, in Title Case, with no icon for its type. Clear All and the × follow the destructive-color rule on [Confirmations and Delete](confirmations-and-delete.md).
