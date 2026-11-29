# Spacing and Sizes

Spacing and sizes show people which parts belong together, and keep controls lined up and every screen evenly laid out.

## Principles

- Parts that belong together sit close, and groups sit further apart. An icon and its label sit close, two cards sit further apart, and two page sections sit further apart still. See [Page Layout](page-layout.md) for the space between a page's sections.

## Options

### Spacing steps

| Step | For |
|---|---|
| `gap-0.5` | A line and the line under it that explains it, such as a name and its detail |
| `gap-1` | An icon and its label, and chips side by side |
| `gap-1.5` | The parts of a compact row, such as a button's icon and text, or a dot and its word |
| `gap-2` | Buttons and controls side by side in a row |
| `gap-2.5` | Only inside components, such as an item's picture and its text |
| `gap-3` | A picture and its text in a row, and the items of a list in a card |
| `gap-4` | Cards and tiles side by side, and the inset of a card, a sheet, or a dialog |
| `gap-5` | A page's sections, and the page column's inset |
| `gap-6` and up | Only inside components, such as the space between a page header's facts |

### Control heights

| Height | Controls | For |
|---|---|---|
| `h-6` | A button at `xs` | A text action in a line of small text, and an icon button inside a field |
| `h-7` | A button, a toggle, or a select at `sm` | A control inside part of a form or a popover, such as Add Filter |
| `h-8` | Every control at its default size | Every field, select, and button on a page, in a sheet, or in a dialog |
| `h-9` | A button or a toggle at `lg` | One action alone on a screen built around it |

### Popover widths

| Width | For |
|---|---|
| `w-popover-sm` | A list's Sort panel, and a filter's value picker |
| `w-popover-lg` | A wide panel, such as Notifications |

## Choosing a step

The closer two parts belong, the smaller the step.

| Rule | Why |
|---|---|
| Use `gap-0.5` between a line and the line under it that explains it, such as a name and its email. | More space splits them into two items. |
| Use `gap-1` or `gap-1.5` between an icon and its word. | A wider gap detaches the icon from the word it marks. |
| Use `gap-2` between buttons and controls in one row. | It matches the space between a dialog's buttons, so every row of actions looks the same. |
| Use `gap-3` between a picture and its text, and between the items of a list in a card. | Each item stays apart without the list breaking into groups. |
| Use `gap-4` between cards or tiles side by side. | It matches a card's own inset, so the grid's spaces look even. |
| Use `gap-5` between the parts of a layout the app builds, such as a record page's two columns. | It matches the space between a page's sections. |

## Rules

### Space controls by their boxes

A ghost button or an icon button counts its whole button as its box, padding included. The gap before an icon button then equals the gap between two fields. At the end of a row, that padding reaches past the row's edge, so the icon itself lines up with the edge.

- **Do:** Keep one gap along a row, from field to field and from the last field to an icon button after it, such as a filter row's × button.
- **Don't:** Pull an icon button toward its field with a negative margin to line its icon up with the row's edge.

### Stay on the scale

When a design shows a gap between two steps, use the nearest step. A margin that pushes one section away breaks the equal space between every pair of sections.

- **Do:** Round a design's odd gap to the nearest step on the scale.
- **Don't:** Write a gap of a size off the scale, or add a margin to a section to push it from the section above.

### Give controls side by side one height

Controls on one row share one height, so their edges and text line up. Use the default size for a field, a select, and a button, except where the Control heights table names another size. See [Button](../components/button.md) for the sizes.

- **Do:** Put a field and a button of the default size on one search row.
- **Don't:** Set a large button beside a default field, or give a control its own height with a class.

## Composition

- `AppContent` ([App Shell](../components/app-shell.md)) insets the page column and spaces its sections. Add no margin to a section.
- A step sets padding the same way it sets a gap, such as `p-4` for a box's inset.
- `FieldGroup` and `FieldSet` ([Field](../components/field.md)) space the fields of a form. Add no margin to a field.
- Give a popover of your own one of the popover widths, never a width of its own.
