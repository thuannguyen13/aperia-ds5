# Tooltip

A tooltip adds a short name or detail to something on the screen, so users learn what it is without more on the page.

## When to use

Use a tooltip when all of these hold:
- The text is a name or a short detail about the one control or value users point at, such as "Edit Task".
- The text is plain, with no link or button in it.
- A touch screen, which never shows it, costs users only a convenience, because the text adds to what the screen
  shows.

It fits an icon button, which names its action. It fits a value cut short with "…", such as a long name in a table
cell. It also fits a badge or a short form that the tooltip spells out, such as a priority.

## When not to use

- For why a control cannot be used, use a [Reason Tooltip](reason-tooltip.md). A plain tooltip needs hover or keyboard
  focus, which a disabled control never takes, and shows nothing on a tap. See
  [Disabled With a Reason](../foundations/disabled-with-a-reason.md).
- For a preview of a record behind a link, use a [Hover Card](hover-card.md). A tooltip is one line of text, and a
  hover card is a read-only summary of a record.
- For controls or text that users need to finish a task, use a [Popover](popover.md). A popover opens when users press
  its button, so a touch screen shows it, and it stays open until they close it. A tooltip closes when the pointer
  leaves.

## Behavior

### Layout and sizing

- A tooltip opens above its control. When there is no room above, it opens under it, and the other sides flip the same
  way.
- A tooltip is as wide as its text, up to 320 wide. Longer text wraps.

### Interaction

- A tooltip opens at once when the pointer lands on its control or the keyboard lands on it. An app can set a delay
  before it opens.
- A tooltip closes when the pointer leaves, when focus moves on, when users press Escape, and when they press the
  control. Focus stays where it was.
- The pointer can move from the control onto the tooltip without closing it. Focus never moves into a tooltip.
- A tap on a touch screen opens nothing.
- A screen reader hears the tooltip's text as the control's description.

## The app decides

- Which controls and values carry a tooltip.
- The words of each tooltip.
- Whether tooltips wait before they open, as one delay for the whole app.

## Options

### Sides

| Side | Opens | For |
|---|---|---|
| `top` | Above the control | A control in the middle of the screen |
| `right` | Beside the control, toward the end | A control in a column at the start of the screen, such as a rail entry |
| `bottom` | Under the control | A control along the top edge of the screen |
| `left` | Beside the control, toward the start | A control at the right edge of a row or of the screen |

## Choosing a side

When rules overlap, the first one that fits decides.

| Rule, in order | Why |
|---|---|
| Use `left` for a control at the right edge of a row or the screen. | The tooltip opens on the side with room, so it does not flip as it opens. |
| Use `right` for a control in a column at the start of the screen. | The tooltip opens into the page, not over the column. |
| Use `bottom` for a control along the top edge of the screen. | The tooltip opens on the side with room, so it does not flip as it opens. |
| Use `top` for every other control. | Users look up from a control for its name, and the label stays off the content below. |

## Rules

### Put a tooltip on something users can focus

A tooltip opens from the pointer and from keyboard focus. A button, a link, and a field take focus already. A value
that is plain text, such as a badge, takes keyboard focus of its own, or the keyboard never opens its tooltip.

- **Do:** Put a tooltip on a button, or on a value that takes focus, such as an icon button that names its action.
- **Don't:** Put a tooltip on a plain value that Tab skips, such as a badge that spells out its stage.

### Keep a tooltip to a short label

A tooltip holds a name or a short phrase. It holds no link, no button, and no text that users need to finish a task. A
touch screen never shows it, and a keyboard cannot reach a link in it. See the tap rule on
[Accessibility](../foundations/accessibility.md) for information that only a tooltip holds.

- **Do:** Name an icon button in its tooltip, such as "Edit Task".
- **Don't:** Put a paragraph and a Learn More link in a tooltip.

## Composition

- A tooltip that names an action is in Title Case, such as "Edit Task", and one that is a sentence is in sentence case, as [Copy](../foundations/copy.md) sets.
- `Tooltip` holds `TooltipTrigger` and `TooltipContent`. `TooltipTrigger` takes `asChild` around the control.
- A `Tooltip` needs no provider. An app's own `TooltipProvider` sets a delay that every tooltip below it shares.
- An icon button is a [`Button`](button.md) in a `Tooltip`, with an `aria-label` that has the same text. See the tooltip
  rule on Button.
- A value that is not a control takes `tabIndex={0}` on its trigger, such as a date in a `span`.
- A disabled control with a reason is a [`ReasonTooltip`](reason-tooltip.md), never a plain `Tooltip`.
- The shell's own buttons, such as the sidebar's toggle, hide their tooltips on a touch screen, where each keeps its name for a screen reader.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:4555ebd3edd8 -->

## Usage

```tsx
import { Tooltip, TooltipTrigger, Button, TooltipContent } from "aperia-ds5"
```

```tsx
<Tooltip>
  <TooltipTrigger asChild>
    <Button variant="outline">Hover Me</Button>
  </TooltipTrigger>
  <TooltipContent side="top" sideOffset={4}>
    Tooltip text
  </TooltipContent>
</Tooltip>
```

## Examples

### Default

A short label that opens when users point at the button or focus it.

```tsx
import { Tooltip, TooltipTrigger, Button, TooltipContent } from "aperia-ds5"

export function TooltipContentDemo() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Hover Me</Button>
      </TooltipTrigger>
      <TooltipContent side="top" sideOffset={4}>
        Tooltip text
      </TooltipContent>
    </Tooltip>
  )
}
```

### Sides

The four sides.

```tsx
import { Tooltip, TooltipTrigger, Button, TooltipContent } from "aperia-ds5"

export function TooltipContentSides() {
  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="sm">
            Top
          </Button>
        </TooltipTrigger>
        <TooltipContent side="top">Tooltip on top</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="sm">
            Right
          </Button>
        </TooltipTrigger>
        <TooltipContent side="right">Tooltip on right</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="sm">
            Bottom
          </Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">Tooltip on bottom</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="sm">
            Left
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left">Tooltip on left</TooltipContent>
      </Tooltip>
    </>
  )
}
```

### With Custom Content

A tooltip with a sentence of text.

```tsx
import { Tooltip, TooltipTrigger, Button, TooltipContent } from "aperia-ds5"

export function TooltipContentWithCustomContent() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="secondary">More Info</Button>
      </TooltipTrigger>
      <TooltipContent>
        This action cannot be undone once confirmed.
      </TooltipContent>
    </Tooltip>
  )
}
```

## Props

### TooltipContent

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sideOffset` | `number` | `0` | The gap between the trigger and the tooltip, in pixels. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"top"` | Which side of the trigger the tooltip opens on. It flips when there is no room. |

### TooltipProvider

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `delayDuration` | `number` | `0` | How long users point at a trigger before its tooltip opens, in milliseconds. |
