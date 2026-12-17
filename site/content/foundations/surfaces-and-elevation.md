# Surfaces and Elevation

Surfaces and elevation follow a fixed order of layers, so users see which elements belong together and which sit above others.

## Principles

- **Higher layers cast deeper shadows.** What users just opened stands above what it came from.
- **The order holds in Light and in Dark.** In Dark, higher layers get lighter instead of relying on shadow, so the order stays clear.
- **Only a task that needs full attention dims the window.** A quick choice leaves it as it is, so users can tell the two apart.
- **Content that opens over the page keeps the page's order.** Users find things where they learned to look.
- **Hover, selection, and keyboard focus share one subtle fill.** Users see where they are the same way with a mouse or a keyboard.
- **Things users use together look like one group.** Users see where one group ends and the next begins, so they never act on the wrong one.

## Options

### Layers

| Layer | Classes | For |
|---|---|---|
| Page | `bg-background` | The page column, the pane header, and the list toolbar |
| Card | `surface` | A card, the box around a list page's table, and a tile, on the page or in a panel |
| Control | `control` | A field, an outline button, a checkbox, a radio, and the chosen tab, on any layer |
| Menu | `bg-popover` `shadow-md` `rounded-lg` | A menu, a popover, or a select's list that opens from a control |
| Dialog or sheet | `bg-background` `shadow-lg` `rounded-xl` | A panel that asks for a decision or holds a form, over the overlay |
| Dragged | `shadow-xl` | A row or a card while users drag it, on its own fill |

### Shadows

| Shadow | Step | For |
|---|---|---|
| `shadow-sm` | Resting | Cards and controls, which rest on the page |
| `shadow-md` | Menu | Menus, popovers, and select lists |
| `shadow-lg` | Panel | Dialogs and sheets |
| `shadow-xl` | Dragging | A row or a card while users drag it |
| `shadow-2xs`, `shadow-xs`, `shadow-2xl` | None | No use on an Aperia screen |

### Border radius

| Radius | For |
|---|---|
| `rounded-sm` | The smallest square picture, and a keyboard key |
| `rounded-md` | Menu items, tooltips, small buttons, and loading blocks |
| `rounded-lg` | Buttons, fields, menus, popovers, and select lists |
| `rounded-xl` | Cards, dialogs, sheets, and empty states |
| `rounded-4xl` | A badge |
| `rounded-full` | A person's or a company's picture, switches, radios, and sliders |
| `rounded-2xl` | No use on an Aperia screen |
| `rounded-3xl` | No use on an Aperia screen |

Larger boxes take a larger border radius, so a card is rounder than the button inside it.

### Borders

Every border and divider has one width, set once in the library. A focus line and an error line draw inside and around a control, so nothing shifts when one appears.

| Border | For |
|---|---|
| `--default-border-width` | Every border and every divider |
| `ring-border` | A card, a table, a dialog, a sheet, and the dividers between rows |
| `ring-input` | A field, an outline button, a checkbox, a radio, and the chosen tab, a little stronger than `ring-border` |
| `ring-ring` | A thin line inside a control that has focus, and a halo around it |
| `aria-invalid` | The same line and halo in the destructive color, on a field with an error |

### Overlay

| Overlay | For |
|---|---|
| `bg-overlay` | The dim behind a dialog, an alert dialog, and a sheet. It covers the whole window, and the window stays sharp beneath it |

## Choosing a layer

| Rule | Why |
|---|---|
| Put a group of items in the Card layer, on a page, in a sheet, or in a dialog, as [Card](../components/card.md) sets out. | The card's fill and border set the group apart from what surrounds it. |
| Leave the page header and the list toolbar on the Page layer, with no box. | They belong to the whole page, so a box would set them apart from it. |
| Use the Menu layer for a panel that opens from a control and closes when users click away. | Its shadow lifts it above the card it opened from, and nothing behind it dims. |
| Use the Dialog or sheet layer, with the overlay, for a panel that keeps users until they finish or cancel. | The dim shows that the window waits behind it. |
| Use the Dragged layer only while users drag. | A deeper shadow at rest reads as a panel that floats. |

## Choosing a separation

See [Spacing and Sizes](spacing-and-sizes.md) for the gap between cards and between sections.

| Rule | Why |
|---|---|
| Separate rows that users act on one by one, such as table rows, tasks, or filters, with a divider between rows. | Each row moves and highlights as one piece. |
| Separate a short list read as one block, such as the contacts on a record, with each row's padding, in the card's content. | The card already frames the list. |
| Line up one record's values, such as its details, in one column with space between them, in the card's content. | The values read as one set inside the one frame. |
| Separate the sections of one form or one details card with a divider above each section, or with space and a heading, instead of a card for each section. | The sections are parts of one task, so a card around each would split the task in two. |
| Give a set that users read or work on together a titled card of its own, on a page, in a sheet, or in a dialog, even inside a form. Such a set is a record's details, a chart, or rows that users add to and remove, such as a product's line items. | The card's border shows which rows an action belongs to, such as the card's own Add, and keeps what users read apart from the fields they fill in. |

## Rules

### Title a panel only over its button

A popover or a menu opens under the button that names it, so it takes no title, and group labels name its parts. A sheet or a dialog covers its button, so it takes a title, in the words of its main button, such as Filters with Apply Filters. A group label in a sheet looks like a menu's, so both sizes name their parts alike.

- **Do:** Open a filter popover under its Filter button with no title, and title the phone's sheet Filters.
- **Don't:** Repeat the button's word as the title of the popover under it.

### Put a list of rows on a card

This holds in a sheet and a dialog too. A panel has the page's fill, so a row's hover fill barely shows unless the rows sit on a card.

- **Do:** Put the lines users tap in a sheet on one card with a divider between lines, such as a phone's filter lines.
- **Don't:** Leave the lines loose on the sheet's gray fill, where the hover barely shows.

### Run every divider edge to edge

A divider runs the full width of its container, and the content on each side keeps the container's padding. A divider that stops at the padding reads as one more row.

- **Do:** Split a popover into sections with their own padding, so the divider between them runs the popover's full width.
- **Don't:** Draw a divider inside a box's padding, so it stops short of both sides.

### Show what responds before the pointer reaches it

A touch screen has no hover and a keyboard never points, so anything that responds looks different at rest from something that does not.

- **Do:** Show a record's name in a table as a link in the Link color, so users see what opens the record.
- **Don't:** Leave every cell plain, so users cannot tell what opens the record until the pointer reaches it.

### Draw a box with its layer's utility, never a border

Give a box of your own the `surface` utility, and a control of your own the `control` utility. A box drawn with `border` has no fill or shadow, and a border radius that differs from the cards beside it.

- **Do:** Draw a group of counts as tiles with `surface`, such as an import's results.
- **Don't:** Draw them as boxes with `rounded-md border`, or a text editor with `border border-input`.

### Give each layer the shadow of its height

This holds for a box or a panel the app builds. Write no shadow value of your own, and never deepen a card's shadow to make it stand out, because users then cannot tell which layer sits above which.

- **Do:** Give a menu that opens from a card the menu shadow, so it shows above the card.
- **Don't:** Give a card the panel shadow to make it stand out.

### Dim with one overlay and no blur

This holds for every panel that dims the window, the app's own included. A blur hides what users were working on, and a dim of its own makes one panel look unlike the others.

- **Do:** Put the same dim behind a dialog and a sheet, with the window still sharp beneath it.
- **Don't:** Blur the backdrop, or give one kind of panel its own dim.

## Reference

### What shows that a part responds

See [Data Table](../components/data-table.md) for what opens a record from a table.

| Part | At rest | On hover | From the keyboard |
|---|---|---|---|
| A button, a link, or a tab | Its fill, its border, or its blue text | Its hover state and the hand cursor | The focus line |
| A record's name in a table | The Link color | An underline and the hand cursor | The focus ring and an underline |
| A row in a list on a card | A chevron at the row's end | The Muted fill and the hand cursor | The focus line |
| Something that only shows information | Nothing | Nothing | Not focusable |

### States on a card

A selected row, a pressed toggle, and the current tab never take the primary color. A row's focus line sits inside the row, because the card cuts off anything outside its border, and no state changes a row's height.

| State | What it takes | Where it shows |
|---|---|---|
| Hover | Muted, lighter than Selected | A table row, and a row in a list on a card |
| Highlighted | Muted | A menu row under the pointer or the arrow keys, and a search result |
| Selected | Muted | A selected table row, and a pressed toggle |
| Chosen option | The primary color on the option's mark | A ticked checkbox, a picked radio, a switch that is on, and a picked choice card |
| Current tab | The control fill and its border, or a line under the tab in line tabs | The tab whose content shows |
| Focus on a row | Muted, lighter than Selected, with a focus line inside the row's border | A row in a list on a card |
| Focus on a link | The focus ring around the link, and an underline | A record's name in a table row |

## Composition

- `surface` is the style [`Card`](../components/card.md) is built from. `surface` and `control` each carry their fill, border, and shadow, and `surface` carries the border radius too.
- Give a panel of your own its layer's fill, shadow, and border radius from the Layers options.
- Dim the window behind a panel of your own with `bg-overlay`.
- Build a list of rows on a card from `surface`, `divide-y`, and `overflow-hidden`, which keeps the row fills inside the rounded corners. A row in that list that goes somewhere is an [`Item`](../components/item.md) that is a link as a whole.
- `base.css` gives every clickable element the hand cursor and skips a disabled one. A table row keeps the arrow, because only the links and buttons in it respond.
- Draw a board's columns as a tint over the page, not as cards, and set its cards in the columns as they sit on the page.
- Take a border radius from the component, such as [`Avatar`](../components/avatar.md) with `shape="square"` for a company's picture. Never square a picture with a radius class.
- A menu or a popover holds its rows straight on its fill and never holds a card. Inside a dialog or a sheet, fields and a form's sections sit straight on the panel, and a table goes in a card, as the card rule on [Card](../components/card.md) sets.
