# Reordering

Reordering lets users set the order of a list's rows by hand, with a grip on each row.

## When to use

- Setting the order of any list by hand, such as the stages of a pipeline, the items of a template, or the columns of a view. [Data Table](../components/data-table.md) shows how the other list patterns come together in a table.

## When not to use

- Ordering a list for reading takes [Sort](sort.md).

## Principles

- **Pointer and keyboard move a row alike.** Users drag the grip or pick it up with the keyboard, and both give the same result.

## The app decides

- Which lists users can reorder, such as the stages of a pipeline, the items of a template, or the columns of a view.
- Whether the rows are a table's, or a form's that edit in place.

## Rules

### Give every row one grip and no other way to move

A keyboard user and a pointer user then reorder the same way, and the rows stay uncluttered.

- **Do:** Give each row a grip and nothing else for moving.
- **Don't:** Add Move Up and Move Down buttons, or arrows on every row.

### Let a row's place set its order

A row's place in the list is its order, so what users see is what is saved. A typed number can clash or skip, and the
order falls out of sync with the rows.

- **Don't:** Add an Order or Position number field that users type into.

### Say "Move" only for moving

Name the grip "Reorder" and the row's name, so a screen reader says what the grip does. Reserve "Move" for an action that
puts an item in another list or place.

- **Do:** Name the grip "Reorder Demo".
- **Don't:** Use "Move" for changing a state. See [Copy](../foundations/copy.md) for Move and Change.

## Composition

- `SortableList` holds `SortableRow`s. It takes `ids`, `name` for what a screen reader calls each row, and
  `onMove(from, to)`. Apply a move with `moveItem`.
- Spread `row` on the row element and place `handle(label)`, such as `handle("Reorder Demo")`, inside it.
- In a table, put the list in its own `TableBody`.
- A list of options in settings saves its new order at once, and the list shows the change, so no toast follows. On a form, the order saves with the form. See [Saving and Feedback](../foundations/saving-and-feedback.md).
