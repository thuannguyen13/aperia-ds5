# Surfaces and Elevation

Surfaces and elevation set the fill, border, corner, and shadow of each part of a screen. They show which parts belong together, which part leads, and which part sits above another.

## Principles

- A screen has four layers. They are the page, cards, controls such as fields, and panels such as menus, sheets, and dialogs.
- A card sits on the page or in a panel. A control sits on the page, in a card, or in a panel. A panel floats above every other layer.
- A higher layer casts a deeper shadow, so a menu shows above the card it opened from.
- A dialog or a sheet dims the page behind it. A menu or a popover dims nothing and never holds a card.
- Rows and items show hover, selection, and the keyboard's position with the muted fill. The primary color marks only a chosen option, such as a ticked checkbox.

## Choosing a layer

See [Color](color.md) for the fills.

| Layer | Fill | Shadow | Fits |
|---|---|---|---|
| Page | Background | None | The page column, the pane header, and the list toolbar |
| Card | Card | Small | A [card](../components/card.md), the box around a list page's table, and a tile. See Card for when a group of items goes in one. |
| Control | Control | Small | A field, an outline button, a checkbox, a radio, and the chosen tab |
| Dialog or sheet | Background | Large | A window that asks for a decision or holds a form |
| Menu, popover, or select list | Popover | Medium | A list that opens from a control or a button |
| Dragged row or card | Its own fill | Extra large | A row or a card while people drag it |

## Rules

### 3. Run every divider edge to edge

A divider runs from its container's left edge to its right edge, and the content keeps the container's inset. A divider inside one padded box stops at the inset and reads as one more row.

- **Do:** Split a popover into two sections that each keep the inset, so the divider spans the popover.
- **Don't:** Draw a divider inside one padded box.

### 5. Show what responds before the pointer reaches it

A touch screen has no hover and a keyboard never points, so anything that responds looks different at rest from something that does not.

- **Do:** Set the name column of a table whose rows open in medium weight, as each row's title.
- **Don't:** Leave every cell plain, so only a hover shows which rows open.

### 6. Let one element lead each area

Mark the element people see first by weight and size, then mute what is secondary, and use color last. Two elements at the same strength leave no lead. See [Buttons and Actions](../patterns/buttons-and-actions.md) 1 for primary buttons.

- **Do:** Give a dialog one primary button and make the other an outline button.
- **Don't:** Put two primary buttons side by side.

## Composition

- Give a box the library has no component for, such as a tile, the `surface` utility, the style `Card` is built from. Give a control of your own the `control` utility. Each carries its fill, border, and shadow, and `surface` carries the extra large corner. Draw no box with a `border`.
- Give a menu `shadow-md`, a dialog and a sheet `shadow-lg`, and a row or a card that people drag `shadow-xl`. Write no shadow value of your own.
- Dim the page behind a panel of your own with `bg-overlay`, and never blur it.
- Take a corner from the component, such as [`Avatar`](../components/avatar.md) with `shape="square"` for a company's picture. Never square a picture with a radius class.
