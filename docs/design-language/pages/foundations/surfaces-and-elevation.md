# Surfaces and Elevation

Surfaces and elevation show people which parts belong together, which part leads, and which part sits above another.

## Principles

- A screen has four layers. They are the page, cards, controls such as fields, and panels such as menus, sheets, and dialogs.
- A card sits on the page or in a panel. A control sits on the page, in a card, or in a panel. A panel floats above every other layer.
- A dialog or a sheet dims the window behind it. A menu or a popover dims nothing and never holds a card.
- Rows and items show hover, selection, and the keyboard's position with the muted fill.

## Options

### Layers

| Layer | Classes | For |
|---|---|---|
| Page | `bg-background` | The page column, the pane header, and the list toolbar |
| Card | `surface` | A card, the box around a list page's table, and a tile |
| Control | `control` | A field, an outline button, a checkbox, a radio, and the chosen tab |
| Menu | `bg-popover` `shadow-md` `rounded-lg` | A menu, a popover, or a select's list that opens from a control |
| Dialog or sheet | `bg-background` `shadow-lg` `rounded-xl` | A panel that asks for a decision or holds a form, over the overlay |
| Dragged | `shadow-xl` | A row or a card while people drag it, on its own fill |

### Shadows

| Shadow | Step | For |
|---|---|---|
| `shadow-sm` | Resting | Cards and controls, which rest on the page |
| `shadow-md` | Menu | Menus, popovers, and select lists |
| `shadow-lg` | Panel | Dialogs and sheets |
| `shadow-xl` | Dragging | A row or a card while people drag it |
| `shadow-2xs`, `shadow-xs`, `shadow-2xl` | None | No use on an Aperia screen |

### Corners

| Corner | For |
|---|---|
| `rounded-sm` | The smallest square picture, and a keyboard key |
| `rounded-md` | Menu items, tooltips, small buttons, and loading blocks |
| `rounded-lg` | Buttons, fields, menus, popovers, and select lists |
| `rounded-xl` | Cards, dialogs, sheets, and empty states |
| `rounded-4xl` | A badge's pill |
| `rounded-full` | People's pictures, switches, radios, and sliders |
| `rounded-2xl`, `rounded-3xl` | No use on an Aperia screen |

## Choosing a layer

| Rule | Why |
|---|---|
| Put a group of items in the Card layer, on a page, in a sheet, or in a dialog, as [Card](../components/card.md) sets out. | The card's fill and border hold the group apart from what surrounds it. |
| Leave the page header and the list toolbar on the Page layer, with no box. | They belong to the whole page, so a box would set them apart from it. |
| Use the Menu layer for a panel that opens from a control and closes when people click away. | Its shadow lifts it above the card it opened from, and nothing behind it dims. |
| Use the Dialog or sheet layer, with the overlay, for a panel that keeps people until they finish or cancel. | The dim shows that the window waits behind it. |
| Use the Dragged layer only while people drag. | A deeper shadow at rest reads as a panel that floats. |

## Rules

### Run every divider edge to edge

A divider runs from its container's left edge to its right edge, and the content keeps the container's inset. A divider inside one padded box stops at the inset and reads as one more row.

- **Do:** Split a padded container into sections that each keep the inset, so the divider spans the container, such as a popover.
- **Don't:** Draw a divider inside one padded box.

### Show what responds before the pointer reaches it

A touch screen has no hover and a keyboard never points, so anything that responds looks different at rest from something that does not.

- **Do:** Set the name of a row that opens in medium weight, such as a table's name column.
- **Don't:** Leave every cell plain, so only a hover shows which rows open.

### Let one element lead each area

Mark the element people see first by weight and size, then mute what is secondary, and use color last. Two elements at the same strength leave no lead. See the one-primary rule on [Button](../components/button.md) for primary buttons.

- **Do:** Give an area one primary button and make the others outline buttons, such as a dialog's two.
- **Don't:** Put two primary buttons side by side.

### Draw a box with its layer's utility, never a border

Give a box of your own the `surface` utility, and a control of your own the `control` utility. A box drawn with `border` has no fill or shadow, and its corner differs from the cards beside it.

- **Do:** Draw a group of counts as tiles with `surface`, such as an import's results.
- **Don't:** Draw them as boxes with `rounded-md border`, or a text editor with `border border-input`.

## Composition

- `surface` is the style [`Card`](../components/card.md) is built from. `surface` and `control` each carry their fill, border, and shadow, and `surface` carries the corner too.
- Give a panel of your own its layer's fill, shadow, and corner from the Layers options. Write no shadow value of your own.
- Dim the window behind a panel of your own with `bg-overlay`, and never blur it.
- Take a corner from the component, such as [`Avatar`](../components/avatar.md) with `shape="square"` for a company's picture. Never square a picture with a radius class.
