# Spacing and Sizes

Spacing and sizes follow a shared 4px grid, so positions, gaps, and dimensions align consistently across the interface.

## Principles

- **Closeness shows what belongs together.** Related elements sit close, and larger groups sit further apart, so users see the structure before they read a word.
- **Gaps differ only when the meaning does.** Users read a wider or narrower gap as a different relationship, so every gap comes from the same few steps.
- **Smaller containers take less padding.** Padding grows and shrinks with the container, so a small popover stays compact and a page does not feel cramped.
- **A hidden element takes its space with it.** The layout closes up around it, so users never see an empty hole.

## Options

### Grid

| Step |
|---|
| `--spacing` |

The number in a class counts 4px steps, so `gap-4` and `h-4` are 16px. Half steps of 2px, such as `gap-1.5`, fit tight spots inside components. Border radius, borders, and text sizes follow their own scales, on [Surfaces and Elevation](surfaces-and-elevation.md) and [Typography](typography.md).

### Spacing steps

| Step |
|---|
| `gap-0.5` |
| `gap-1` |
| `gap-1.5` |
| `gap-2` |
| `gap-2.5` |
| `gap-3` |
| `gap-4` |
| `gap-5` |
| `gap-6` |

### Padding

| Padding |
|---|
| `p-5` |
| `p-4` |
| `p-3` |
| `p-1` |

A table cell is padded on two steps, 16px a side (`px-4`) and 8px above and below (`py-2`), so rows stay dense while the text keeps to the card's edge. In a small card, the first and last cells of a row take 12px at the card's edge, as the small card's own padding does. The table sets this itself.

## Choosing a step

The closer two parts belong, the smaller the step. See [Page Layout](page-layout.md) for the space between a page's sections.

| Rule | Why |
|---|---|
| Use `gap-0.5` between a line and the line under it that explains it, such as a name and its email. | More space splits them into two items. |
| Use `gap-1` or `gap-1.5` between an icon and its word. | A wider gap detaches the icon from the word it marks. |
| Use `gap-2` between buttons and controls in one row. | It matches the space between a dialog's buttons, so every row of actions looks the same. |
| Use `gap-3` between a picture and its text, and between the items of a list in a card. | Each item stays apart without the list breaking into groups. |
| Use `gap-4` between cards or tiles side by side. | It matches a card's own padding, so the grid's spaces look even. |
| Use `gap-5` between the parts of a layout the app builds, such as a record page's two columns. | It matches the space between a page's sections. |
| Leave `gap-2.5` and `gap-6` and up to the components, which use them for their own parts. | A layout the app builds stays on the steps above, so it matches the components' spacing. |
| Give a container the app builds the padding of the container it is most like, such as `p-4` like a card, `p-3` like a popover, or `p-1` like a menu. | The padding shrinks with the container's size, as on every built-in container. |

## Rules

### Measure a gap from a control's border

Measure from the border of a ghost or icon button, padding included, not from its icon. The gap before an icon button then equals the gap between two fields. At the end of a row, the button's padding reaches past the row's edge, so the icon itself lines up with that edge.

- **Do:** Keep one gap along a row, from field to field and from the last field to an icon button after it, such as a filter row's × button.
- **Don't:** Pull an icon button toward its field with a negative margin to line its icon up with the row's edge.

### Stay on the grid

This holds for every gap, padding, and size the app sets. A value between two steps reads as a mistake beside the components, which all sit on the grid.

- **Do:** Round a design's odd gap to the nearest step, such as 13px to `gap-3`.
- **Don't:** Write a value off the grid, such as `gap-[13px]` or `h-[30px]`.

### Give controls side by side one height

Controls on one row share one height, so their borders and text line up. Use the default size for a field, a select, and a button. See the Sizes options on [Button](../components/button.md) for the other sizes.

- **Do:** Put a field and a button of the default size on one search row.
- **Don't:** Set a large button beside a default field, or give a control its own height with a class.

## Composition

- `AppPaneContent` ([App Shell](../components/app-shell.md)) pads the page column and spaces its sections. Add no margin to a section.
- A step sets padding the same way it sets a gap, such as `p-4` for a box's padding.
- `FieldGroup` and `FieldSet` ([Field](../components/field.md)) space the fields of a form. Add no margin to a field.
- Give a popover of your own the `w-popover-sm` or `w-popover-lg` width, never a width of its own.
