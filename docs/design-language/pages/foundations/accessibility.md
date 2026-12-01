# Accessibility

Every screen meets WCAG 2.1 AA, so users can work with a keyboard, a screen reader, or a touch screen, and with reduced motion turned on.

## Principles

- **The keyboard follows the reading order.** Focus moves top to bottom and left to right, the way users read the screen, so nobody loses their place.
- **Nothing depends on motion.** With reduced motion turned on, everything still opens and closes, only without movement, so no meaning is carried by animation.

## Behavior

- Tab moves between controls, Enter or Space uses one, and Escape closes the panel that is open. Every menu, dialog, sheet, popover, and combobox in the library does this.
- When a dialog or a sheet closes, focus goes back to the control that opened it.
- A button, a tab, or a row shows its focus line only when the keyboard moves to it, never on a click. A field shows it whenever it has focus, because users type into it.
- With reduced motion turned on, panels fade and no longer scale or slide. See [Motion](motion.md).
- A disabled control with a reason stays a Tab stop, so a screen reader still reaches it and hears why. On a touch screen, a tap opens the reason. See [Disabled With a Reason](disabled-with-a-reason.md).

## The app decides

- Whether the app adds a "Skip to content" link, which targets the page column.

## Rules

### Never use color as the only signal

This holds for a badge, a dot, a row, and a chart series. Users who cannot tell two colors apart cannot tell the two states apart.

- **Do:** Put the word Overdue in a red badge.
- **Don't:** Mark a state with a colored dot alone.

### Keep every action reachable by keyboard

Build every control the app makes from an element the keyboard reaches, such as a button or a link. A record in a table opens from its name, a link or a button that is one Tab stop that Enter opens. A card that opens a record is a link as a whole.

- **Do:** Open a record from its name in a table, with `RecordLink`.
- **Don't:** Put a click on a plain element, such as a `div` that opens a record.

### Keep the focus line

A control the app builds takes a `focus-visible` ring. Without a focus line, users who use a keyboard cannot see where they are.

- **Do:** Leave the focus line a button draws when a keyboard reaches it.
- **Don't:** Remove the outline with `outline-none` and no ring in its place.

### Name every control

A field takes a label, and an icon-only button takes an `aria-label` and a tooltip with the same text. See the tooltip rule on [Button](../components/button.md). A screen reader otherwise says "edit text" or "button".

- **Do:** Put the label Phone above the box.
- **Don't:** Rely on a placeholder or an icon alone to name a control.

### Make every touch target at least 40px, with at least 4px between targets

On a touch screen, controls look 36px and take taps on 40px, an invisible area 2px past their border, with 4px between them so the areas never meet. A tap in the gap presses nothing, so a 40px target with a 4px gap is as safe as a 44px one. Rows in lists and menus, such as a menu's items, a radio group's options, tabs and a pager's links, are 36px and sit flush, by choice. A full-width row is a safe target on its own, and an invisible area would reach into the next row. 36px is above the 24px that WCAG 2.2 AA asks for and below Apple's 44px. A button inside a field, a table row, a table heading or an item's actions keeps its mouse size and takes taps on 40px, so the field or the row does not grow. Every control the library ships already does this, and a mouse keeps it dense. Give a control the app builds itself the same look and tap area on a touch screen. Touch sizes follow the device's main pointer. A phone or a tablet on its own gets them, and a tablet with a keyboard or trackpad attached keeps mouse sizes, as a laptop does.

- **Do:** Use the library's Button for an icon button the app puts in the pane header, so on a touch screen it looks 36px, takes taps on 40px, and sits 4px from the button beside it.
- **Don't:** Leave a 32px icon button on a touch screen, where a finger covers it and the button beside it.

### Show on a tap what a hover shows

Put what opens on hover in a component that also opens on a tap, such as the reason tooltip, or show it on the screen. A plain `Tooltip` or `HoverCard` opens on hover and keyboard focus only, so a tap on a touch screen shows nothing.

- **Do:** Show a blocked button's reason in `ReasonTooltip`, which opens on a tap.
- **Don't:** Put an exact date only in a plain `Tooltip`.

## Composition

- A control that cannot be used says why in a `ReasonTooltip`. `BlockedMenuItem` and a blocked button in `RecordActions` do the same. See [Disabled With a Reason](disabled-with-a-reason.md) for when to disable and when to leave it out.
- A tooltip or a card the app adds toggles open on a `pointerdown` with `pointerType === "touch"`.
- A scroll table the app builds takes focus, so a keyboard can scroll it. See [Data Table](../components/data-table.md).
- What responds looks different at rest, because a touch screen has no hover. See the rule on showing what responds before the pointer reaches it on [Surfaces and Elevation](surfaces-and-elevation.md).
