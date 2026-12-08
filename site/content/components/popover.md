# Popover

A popover puts a few controls, a short list, or a short summary beside the button they belong to, so users use them without leaving the screen.

## When to use

Use a popover when all of these hold:
- The content belongs to one button, and users open it from that button.
- The content is small enough to show without scrolling, because a popover does not scroll.
- Users finish in one step and go back to the page, which stays in view and in use.

It fits a field and its action, such as a link to add, and a list users pick from, such as an email's merge fields. It also fits a choice under the button that starts it, such as the file under Import, and a short summary, such as a plan's usage.

## When not to use

- For a list of actions, such as Edit and Delete, which close as users pick one, use a [Dropdown Menu](dropdown-menu.md).
- For the value of a field, which users pick from the field itself, use a [Select](select.md) or a [Combobox](combobox.md).
- For text that shows when users point, which a touch screen never shows, use a [Tooltip](tooltip.md), or a [Hover Card](hover-card.md) for a preview of a record.
- For a form that adds or edits a record, use a [Sheet Form](sheet-form.md). Opening a record's form in a sheet is Aperia's convention, so users find it in the same place in every app. See [Forms in Sheets](../patterns/forms-in-sheets.md).
- For content that needs more room or scrolls, use a [Sheet](sheet.md).
- For a task that needs users' full attention before they go on, with the window dimmed behind it, use a [Dialog](dialog.md).

## Behavior

### Layout and sizing

- A popover opens beside its trigger, on the side and alignment in Options. The popover is 288px wide by default, and never wider than the room on the screen.
- When there is no room on its side, the popover opens on the opposite side of the trigger. A software keyboard open over the page takes the room under it.
- A popover is as tall as its content up to the room on the screen, 8px short of its edge, and scrolls inside past it.
- A scroll that reaches the end of the popover's content stops there, and the page behind stays where it was.
- A list of items, or a command list, placed straight in the popover runs to its edges.

### Interaction

- Pressing the trigger, or Enter or Space on it, opens the popover. Pressing the trigger again closes it. Pressing another popover's trigger closes this one and opens that one.
- Focus moves to the first control inside as the popover opens, or to the panel itself when it holds no control. Tab and Shift+Tab move through the controls inside and wrap, so they never reach the page behind.
- Escape closes the popover, and focus returns to its trigger. A click outside closes it, and focus stays where users clicked.
- Nothing dims, and the page behind stays unlocked, so users can scroll it and press its controls.
- A screen reader hears the trigger as opening a dialog, expanded or collapsed. It hears the panel as a dialog named by its title, and described by its description.

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| Closed | Only the trigger | Open the popover |
| Open | The panel beside the trigger, with focus inside it | Use its controls, and close it with Escape or a click outside |
| No room on its side | The panel on the opposite side of the trigger | The same as open |

## The app decides

- How wide it is, when its content needs a different width.
- Whether it has a title and a description.
- Whether finishing its task closes it, and whether picking a value does, such as in a list that takes several.
- Which side and alignment it takes.

## Options

### Alignments

| Alignment | Lines up with | For |
|---|---|---|
| `start` | The start of the button | A button at the start of a row, such as an email editor's Insert Field |
| `center` | The middle of the button | A button alone in the middle of a bar |
| `end` | The end of the button | A button at the right edge of the screen or a card, such as Import in a toolbar |

### Sides

| Side | Opens | For |
|---|---|---|
| `bottom` | Under the button | A button in a toolbar, a header, or a form |
| `top` | Above the button | A button at the bottom of the screen, such as a chat input's |
| `right` | Beside the button, toward the end | A button in a narrow column at the start of the screen, such as Notifications in the sidebar |
| `left` | Beside the button, toward the start | A button in a narrow column at the end of the screen |

## Choosing an alignment

The rules run in order, and the first one that fits decides.

| Rule, in order | Why |
|---|---|
| Use `end` for a button at the right edge of the screen, a card, or a header. | A panel aligned to its start would shift left to stay on the screen and no longer line up with the button. |
| Keep the default, `start`, for every other button. | The panel's edge lines up with the button's, as a menu's does, so users see which button opened it. |

## Choosing a side

| Rule | Why |
|---|---|
| Use `bottom` for a button in a toolbar, a header, or a form. | Users look down from a button for what it opens. |
| Use `top` for a button at the bottom of the screen. | The panel opens on the side with room, so it does not jump to the other side as it opens. |
| Use `right` or `left` for a button in a narrow column. | The panel opens into the free space beside the column. |

## Composition

- `Popover` holds `PopoverTrigger` and `PopoverContent`. `PopoverContent` holds an optional `PopoverHeader` with `PopoverTitle` and `PopoverDescription`, then the content.
- `PopoverTrigger` takes `asChild` around a [`Button`](button.md), so the trigger is the button itself. A trigger that also shows a tooltip nests `PopoverTrigger` inside `TooltipTrigger`, both with `asChild`.
- A `PopoverTitle` names the panel for a screen reader, and a `PopoverDescription` describes it. `PopoverContent` with no title takes an `aria-label` that names it, such as "Done day".
- A popover that holds a form with a row of buttons ends with Cancel in the Outline variant, then the action.
- A list of items, or a [`Command`](command.md), goes straight in `PopoverContent`, with no padding classes of its own.
- A popover that stays open until its task completes takes the app's own `open` state, and the app closes it once the task is done.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:8dd91d9afb9a -->

## Usage

```tsx
import {
  Popover,
  PopoverTrigger,
  Button,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
  FieldGroup,
  Field,
  FieldLabel,
  Input,
} from "aperia-ds5"
```

```tsx
<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Open Popover</Button>
  </PopoverTrigger>
  <PopoverContent>
    <PopoverHeader>
      <PopoverTitle>Dimensions</PopoverTitle>
      <PopoverDescription>Set the panel dimensions.</PopoverDescription>
    </PopoverHeader>
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="width">Width</FieldLabel>
        <Input id="width" defaultValue="100%" />
      </Field>
      <Field>
        <FieldLabel htmlFor="height">Height</FieldLabel>
        <Input id="height" defaultValue="auto" />
      </Field>
    </FieldGroup>
  </PopoverContent>
</Popover>
```

## Examples

### Default

A small group of fields in a panel under the button.

```tsx
import {
  Popover,
  PopoverTrigger,
  Button,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
  FieldGroup,
  Field,
  FieldLabel,
  Input,
} from "aperia-ds5"

export function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open Popover</Button>
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the panel dimensions.</PopoverDescription>
        </PopoverHeader>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="width">Width</FieldLabel>
            <Input id="width" defaultValue="100%" />
          </Field>
          <Field>
            <FieldLabel htmlFor="height">Height</FieldLabel>
            <Input id="height" defaultValue="auto" />
          </Field>
        </FieldGroup>
      </PopoverContent>
    </Popover>
  )
}
```

### Share Link

A link to copy, in a panel that lines up with the start of the trigger.

```tsx
import {
  Popover,
  PopoverTrigger,
  Button,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
  Input,
} from "aperia-ds5"

export function PopoverShareLink() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Share</Button>
      </PopoverTrigger>
      <PopoverContent align="start">
        <PopoverHeader>
          <PopoverTitle>Share Report</PopoverTitle>
          <PopoverDescription>
            Anyone in your company can open it.
          </PopoverDescription>
        </PopoverHeader>
        <div className="flex gap-2">
          <Input
            readOnly
            aria-label="Link"
            defaultValue="https://app.example.com/reports/q4"
          />
          <Button>Copy</Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
```

### Sides

The four sides the panel opens on.

```tsx
import { Popover, PopoverTrigger, Button, PopoverContent } from "aperia-ds5"

export function PopoverSides() {
  return (
    <div className="flex items-center justify-center gap-4 p-16">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Popover key={side}>
          <PopoverTrigger asChild>
            <Button variant="outline">{side}</Button>
          </PopoverTrigger>
          <PopoverContent side={side} className="w-48">
            <p className="text-sm">Popover on the {side}.</p>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  )
}
```

## Props

### Popover

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` |  | Whether the popover is open, for one the app opens and closes itself. |
| `defaultOpen` | `boolean` |  | Whether it starts open, for one that keeps its own state. |
| `onOpenChange` | `(open: boolean) => void` |  | Called when it opens or closes. |

### PopoverContent

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `side` | `"top" \| "right" \| "bottom" \| "left"` |  | The side of the trigger the popover opens on. |
| `align` | `"start" \| "center" \| "end"` | `"start"` | How the popover lines up with the trigger along that side. |
| `sideOffset` | `number` | `4` | The space between the trigger and the popover, in pixels. |
| `collisionPadding` |  | `8` |  |
