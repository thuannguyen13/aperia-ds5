# Surfaces and Elevation

Surfaces and elevation set the fill, border, corner, and shadow of each part of a screen. They show which parts belong together, which part leads, and which part sits above another. See [Color](color.md) for the fills.

## Principles

- A screen has four layers. They are the page, surfaces such as cards, controls such as fields, and panels such as menus and dialogs.
- A surface sits on the page. A control sits on the page, on a surface, or in a panel. A panel floats above every other layer.
- A higher layer casts a deeper shadow, so a menu shows above the card it opened from.
- A dialog or a sheet dims the page behind it. A menu or a popover dims nothing and never holds a surface.
- Rows and items show hover, selection, and the keyboard's position with the muted fill. The primary color marks only a chosen option, such as a ticked checkbox.

## Choosing a layer

| Layer | Fill | Shadow | Fits |
|---|---|---|---|
| Page | Background | None | The page column, the pane header, and the list toolbar |
| Surface | Card | Small | A card, a table or an empty state on the page, and a list of rows in a sheet |
| Control | Control | Small | A field, an outline button, a checkbox, a radio, and the chosen tab |
| Dialog or sheet | Background | Large | A window that asks for a decision or holds a form |
| Menu, popover, or select list | Popover | Medium | A list that opens from a control or a button |
| Dragged row or card | Its own surface | Extra large | A row or a card while people drag it |

## Rules

### 1. Put a list of rows on a surface

Rows that people act on one by one go on one surface with dividers between them. A panel has the page's fill, so a row's hover fill barely shows on it.

- **Do:** Put the filters of a phone's filter sheet on one surface with a divider between lines.
- **Don't:** Leave the lines loose on the sheet's gray fill.

### 2. Give each group one surface

A card, a surface, or an outlined box never sits inside a card, so the content does not sit in two frames. Set parts apart inside a card with space, a divider, or the muted fill.

- **Do:** Line a card's values up in one column and set them apart with space.
- **Don't:** Wrap a card's values in a second box.

### 3. Run every divider edge to edge

A divider runs from its container's left edge to its right edge, and the content keeps the container's inset. A divider inside one padded box stops at the inset and reads as one more row.

- **Do:** Split a popover into two sections that each keep the inset, so the divider spans the popover.
- **Don't:** Draw a divider inside one padded box.

### 4. Show a status on a badge, not a filled area

A status color sits only on a badge, on a dot beside its word, or on an alert. A card, a row, a tile's number, and a switch never take it, because their content loses its contrast. See [Status](../patterns/status.md) for the colors.

- **Do:** Show the state as a badge on a neutral surface.
- **Don't:** Fill a whole card in the status color.

### 5. Show what responds before the pointer reaches it

A touch screen has no hover and a keyboard never points, so anything that responds looks different at rest from something that does not.

- **Do:** Set the name column of a table whose rows open in medium weight, as each row's title.
- **Don't:** Leave every cell plain, so only a hover shows which rows open.

### 6. Let one element lead each area

Mark the element people see first by weight and size, then mute what is secondary, and use color last. Two elements at the same strength leave no lead. See [Buttons and Actions](../patterns/buttons-and-actions.md) 1 for primary buttons.

- **Do:** Give a dialog one primary button and make the other an outline button.
- **Don't:** Put two primary buttons side by side.

## Composition

- Give a box of your own the `surface` utility and a control of your own the `control` utility. Each carries its fill, border, and shadow, and `surface` carries the extra large corner. Draw no box with a `border`.
- Put a list of rows on a `surface` with `divide-y` and `overflow-hidden`, so each row's fill stays inside the corners. [List Toolbar](../patterns/list-toolbar.md) does this on a phone.
- Give a menu `shadow-md`, a dialog and a sheet `shadow-lg`, and a row or card people drag `shadow-xl`. Write no shadow value of your own.
- Dim the page behind a panel of your own with `bg-overlay`, and never blur it.
- Take a corner from the component, such as [`Avatar`](../components/avatar.md) with `shape="square"` for a company's picture. Never square a picture with a radius class.
- Show a status with [`Badge`](../components/badge.md). Put no `bg-status-*` class on a [`Card`](../components/card.md), a `TableRow`, or a tile.
- Set a part apart inside a card with `bg-muted/50`, as `CardFooter` does. Use no `Card`, `surface`, or bordered box there.
