# Spacing and Sizes

Spacing and sizes put parts the same distance apart and give controls the same heights on every screen.

## Principles

- Parts that belong together sit close, and groups sit further apart. An icon and its label sit close, two cards sit further apart, and two page sections sit further apart still. See [Page Layout](page-layout.md) for the space between a page's sections.
- Every gap is a step of one scale, so the same gap repeats from screen to screen.
- A field, a select, and a button of the default size are the same height, so they line up side by side, on every screen width. See [Screen Sizes](screen-sizes.md) for widths.

## Rules

### 1. Space controls by their boxes

A ghost button or an icon button counts its whole button as its box, padding included. The gap before an icon button then equals the gap between two fields. At the end of a row, that padding reaches past the row's edge, so the icon itself lines up with the edge.

- **Do:** Keep one gap along a filter row, from field to field and from the last field to the × button after it.
- **Don't:** Pull the × button toward its field with a negative margin to line its icon up with the row's edge.

### 2. Stay on the scale

When a design shows a gap between two steps, use the nearest step. A margin that pushes one section away breaks the equal space between every pair of sections.

- **Do:** Round a design's odd gap to the nearest step on the scale.
- **Don't:** Write a gap of a size off the scale, or add a margin to a section to push it from the section above.

### 3. Give controls side by side one height

Controls on one row share one height, so their edges and text line up. Use the default size for every field, select, and button on a page, a sheet, or a dialog. See [Button](../components/button.md) for the sizes.

- **Do:** Put a field and a button of the default size on one search row.
- **Don't:** Set a large button beside a default field, or give a control its own height with a class.

## Composition

- `AppContent` ([App Shell](../components/app-shell.md)) insets the page column and spaces its sections. Add no margin to a section.
- Space the parts of a layout of your own with `gap-1` to `gap-5`. Put cards or tiles side by side, or in a grid, `gap-4` apart.
- `FieldGroup` and `FieldSet` ([Field](../components/field.md)) space the fields of a form. Add no margin to a field.
- Give a popover of your own `w-popover-sm`, or `w-popover-lg` when it is wide, such as Notifications.
