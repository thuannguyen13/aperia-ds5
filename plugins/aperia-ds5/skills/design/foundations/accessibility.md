# Accessibility

Accessibility lets people use every screen with a keyboard, a screen reader, or a touch screen, and with reduced motion turned on.

## Principles

- A keyboard reaches every action in the order people read the screen, from top to bottom and left to right. Escape closes the panel that is open.
- When a dialog or a sheet closes, focus goes back to the control that opened it.
- A control shows its focus line only when a keyboard moves to it, never on a click.
- A control that cannot be used stays focusable, so a screen reader still reaches it and hears why.
- With reduced motion turned on, panels fade and no longer scale or slide.

## The app decides

- Whether the app adds a "Skip to content" link, which targets the page column.

## Rules

### 1. Never use color as the only signal

This holds for a badge, a dot, a row, and a chart series. People who cannot tell two colors apart cannot tell the two states apart.

- **Do:** Put the word Overdue in a red badge.
- **Don't:** Mark a state with a colored dot alone.

### 2. Keep every action reachable by keyboard

Build a row or a card that opens a record as a button, a link, or an `opensOnClick` row. Such a row is one Tab stop that Enter or Space opens.

- **Do:** Open a record from a table row with `opensOnClick`.
- **Don't:** Put a click on a plain element, such as a `div` that opens a record.

### 3. Keep the focus line

A control the app builds takes a `focus-visible` ring. Without a focus line, people who use a keyboard cannot see where they are.

- **Do:** Leave the focus line a button draws when a keyboard reaches it.
- **Don't:** Remove the outline with `outline-none` and no ring in its place.

### 4. Name every control

A field takes a label, and an icon-only button takes an `aria-label` and a tooltip with the same text. See [Button](../components/button.md) 1. A screen reader otherwise says "edit text" or "button".

- **Do:** Put the label Phone above the box.
- **Don't:** Rely on a placeholder or an icon alone to name a control.

### 5. Show on a tap what a hover shows

A plain `Tooltip` or `HoverCard` opens on hover and keyboard focus only, so a tap shows nothing.

- **Do:** Show a blocked button's reason in `ReasonTooltip` and an exact time in `RelativeTime`, which open on a tap.
- **Don't:** Put an exact date only in a plain `Tooltip`.

## Composition

- A control that cannot be used says why in a `ReasonTooltip`. See [Disabled With a Reason](disabled-with-a-reason.md) for when to disable and when to leave it out.
- A tooltip or a card the app adds toggles open on a `pointerdown` with `pointerType === "touch"`, as the people stack on [People and Pictures](../patterns/people-and-pictures.md) does.
- A scroll table the app builds takes focus, so a keyboard can scroll it. See [Tables](../patterns/tables.md).
