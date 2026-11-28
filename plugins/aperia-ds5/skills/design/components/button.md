# Button

A button starts an action, such as saving a form, opening a sheet, or deleting a record.

## When to use

- An action on the current screen, such as Save, Add Task, or Export.
- An action people know by its picture, such as Edit or More Actions, as an icon button.

## When not to use

- For a state such as Active or Overdue, use a [Badge](badge.md).
- For something people turn on and off, such as Bold, use a [Toggle](toggle.md).
- For actions people use less often, such as Duplicate and Archive, use a [Dropdown Menu](dropdown-menu.md) behind
  More Actions.
- For two actions joined into one control, such as Export with a menu of formats, use a
  [Button Group](button-group.md).

## Principles

- Buttons show three levels of emphasis, high, medium, and low, so the main action stands out and the others stay
  quiet.
- The same action takes the same variant and sits in the same place on every screen.
- A button that cannot be used for a reason stays in place, and its tooltip gives the reason. See
  [Disabled With a Reason](../foundations/disabled-with-a-reason.md).

## The app decides

- Which actions each area has, and which one is its Primary.
- Whether a button shows an icon before its label.
- Which icon an icon button shows. See [Icons](../foundations/icons.md).

## Options

### Variants

| Variant | Emphasis | For |
|---|---|---|
| `default` | High | The Primary button, such as Save |
| `secondary` | Medium, above Outline | A strong second action beside the Primary, such as Back beside Send Request |
| `outline` | Medium | Every other action, such as Cancel or Export |
| `ghost` | Low | An action on every row, or part of another control, such as a sheet's × |
| `link` | Low | A text action that goes somewhere or shows more, such as Show More |
| `destructive` | Medium, in red | An action that loses saved data or work for good, such as Delete Project |

### Sizes

| Size | Height | For |
|---|---|---|
| `xs` | 24 | A text action in a line of small text, such as Show More |
| `sm` | 28 | An action inside part of a form or a popover, such as Add Filter |
| `default` | 32 | Every other text button, as tall as a field |
| `lg` | 36 | One action alone on a screen built around it |
| `icon-xs` | 24 | An icon button inside a field, such as a combobox's clear × |
| `icon-sm` | 28 | An icon button on a table row or a list's item |
| `icon` | 32 | An icon button beside text buttons or fields, such as More Actions |
| `icon-lg` | 36 | An icon button beside an `lg` button |

## Choosing a variant

The rules run in order, and the first one that fits decides.

| Rule, in order | Example | Why |
|---|---|---|
| Use `destructive` for an action that loses saved data or work for good, as [Confirmations and Delete](../patterns/confirmations-and-delete.md) 2 defines. | Delete Project, Remove Member, Discard Changes | Red kept for real losses still stops people. |
| Use `default` for the one action the area exists for. | Save, Add Prospect | One filled button shows where a task ends. |
| Use `secondary` for a second action beside the Primary that people take nearly as often, on a card or in a popover. | Back beside Send Request | Its fill gives it more weight than an edge. In Light, it nearly matches the gray page, a sheet, and a dialog. |
| Use `link` for an action that goes to another page or shows more text in place. | Go to Pipeline, Show More | It reads as text to follow, not a step to finish. |
| Use `ghost` for an action on every row, or one that is part of another control. | A row's Edit, the × of a dialog | An edge on every row turns a table into a grid of boxes. |
| Use `outline` for every other action. | Cancel, Edit, Export, View All, Add in a card's header | Its edge shows on every surface, the gray page and sheet included. |

## Choosing a size

| Rule | Why |
|---|---|
| Use `default`, or `icon` for an icon button, in a page header, a list toolbar, a card's header, and a sheet's or a dialog's footer. | It is a field's height, so the row lines up. |
| Use `icon-sm` for an icon button on a table row or a list's item. | Short rows fit more records on the screen. |
| Use `sm` for an action under a form's or a popover's rows that adds one more, such as Add Term. | It reads as part of the list it grows. |
| Use `xs` for Show More under a note cut to three lines. | It is no taller than the text, and still large enough to tap. |
| Use `lg` only for an action alone on a screen built around it, such as a sign-in page. | It is taller than a field, so it breaks any row it joins. |

## Rules

### 1. Give every icon button a tooltip

The tooltip names the action for people who cannot tell what the icon means. Give the button an `aria-label` with the
same text, so a screen reader reads its name.

- **Do:** Give an icon button a tooltip that names the action, such as "Edit Task".
- **Don't:** Rely on an `aria-label` alone. Sighted people get no name.

### 2. Show a state as a badge, not a button

A state drawn as a button gets clicked by people who expect something to happen.

- **Do:** Show Active and Overdue as badges.
- **Don't:** Use a small Primary button as a status pill.

### 3. Use one primary button per area

An area is a page header, a card, a sheet, or a dialog. A list toolbar belongs to its page header's area, so a list
page has one Primary, the toolbar's Add. An area with no main action has no Primary button, and its other actions are
Outline.

- **Do:** Make Save the one Primary button of a sheet, with Cancel in Outline.
- **Don't:** Put two Primary buttons side by side, such as Save and Save and Add Another, or a Primary button in a card
  whose only action is Add.

### 4. End a row of buttons with its primary action

Put Cancel just before it. A dismiss or remove ×, such as a toast's or a filter row's, is the one thing after it, at the
rightmost edge. A sheet's Delete sits apart at the start of the footer. See
[Confirmations and Delete](../patterns/confirmations-and-delete.md) 3.

- **Do:** End a sheet's footer with Cancel, then Save Changes.
- **Don't:** Put Save first and Cancel after it.

### 5. Choose the variant by its job, not its look

Clear Filters removes something but loses no saved data, so it is never red.

- **Do:** Make Cancel an Outline button in every footer, a sheet's included, and View All an Outline button.
- **Don't:** Pick a variant for its look, such as Ghost for Cancel beside Save.

### 6. Keep one height in a row

Give every button and field in one row the same height. Labels that do not line up make a dense row look broken.

- **Do:** Put Export and Add Prospect at `default` beside the list's search.
- **Don't:** Put an `sm` Export beside a `default` search field.

## Reference

### Where buttons sit

| Place | Buttons, from start to end | Owner |
|---|---|---|
| Page header | The page's actions with the Primary last, then the record's in More Actions | [Page Header](../patterns/page-header.md) |
| List toolbar | After Sort, the list's actions, such as Import, then Add Prospect | [List Toolbar](../patterns/list-toolbar.md) |
| Card's header | Its action at the right, such as Add | [Cards and Tiles](../patterns/cards-and-tiles.md) |
| Sheet's footer | Delete apart at the start, then Cancel, then the save button | [Forms in Sheets](../patterns/forms-in-sheets.md) |
| Dialog's footer | Cancel, then the action. On a phone, the action is on top. | [Dialog](dialog.md) |
| Table row | At the row's end | [Tables](../patterns/tables.md) 3 |
| A toast, or a filter's row | Its actions, then the × at the rightmost edge | Rule 4, above |

## Composition

- An icon button is a `Button` with an icon and `size="icon"` or `size="icon-sm"`, inside a [`Tooltip`](tooltip.md). The
  `TooltipTrigger` takes `asChild`.
- A button disabled for a reason is a `disabled` `Button` inside [`ReasonTooltip`](../foundations/disabled-with-a-reason.md).
- A button inside a form takes `type="button"` unless it submits the form.
- A `link` button that opens a page takes `asChild` around the app's link, so people can open it in a new tab.
- A sheet's footer is [`SheetForm`](sheet-form.md). A confirmation's buttons are `AlertDialogCancel` and
  `AlertDialogAction` of an [`AlertDialog`](alert-dialog.md).
- A red action is the `destructive` variant, never another variant colored red with a class.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:9785d085a6f9 -->

## Usage

```tsx
import { Button } from "aperia-ds5"
```

```tsx
<Button>Button</Button>
```

## Examples

### Default

A button with a text label. Use the controls to try the types and sizes.

```tsx
import { Button } from "aperia-ds5"

export function ButtonDemo() {
  return <Button>Button</Button>
}
```

### Variants

The six variants. Choosing a variant, on this page, says which each action takes.

```tsx
import { Button } from "aperia-ds5"

export function ButtonVariants() {
  return (
    <div className="flex items-center gap-2">
      <Button>Primary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
      <Button variant="secondary">Secondary</Button>
    </div>
  )
}
```

### Sizes

The text sizes and the icon sizes, smallest first.

```tsx
import { Plus } from "lucide-react"
import { Button } from "aperia-ds5"

export function ButtonSizes() {
  return (
    <div className="flex items-center gap-2">
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <Button variant="ghost" size="icon-xs" aria-label="Add">
        <Plus />
      </Button>
      <Button variant="ghost" size="icon-sm" aria-label="Add">
        <Plus />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Add">
        <Plus />
      </Button>
      <Button variant="ghost" size="icon-lg" aria-label="Add">
        <Plus />
      </Button>
    </div>
  )
}
```

### With Icon

An icon before the label. `data-icon` tells the button which side its padding shortens on.

```tsx
import { Plus } from "lucide-react"
import { Button } from "aperia-ds5"

export function ButtonWithIcon() {
  return (
    <Button>
      <Plus data-icon="inline-start" />
      Add Task
    </Button>
  )
}
```

### Icon Button

An icon button, named by its tooltip. Disabled, it gives its reason in a `ReasonTooltip`.

```tsx
import { Pencil, Trash2 } from "lucide-react"
import {
  Tooltip,
  TooltipTrigger,
  Button,
  TooltipContent,
  ReasonTooltip,
} from "aperia-ds5"

export function ButtonIconButton() {
  return (
    <div className="flex items-center gap-2">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            type="button"
            aria-label="Edit Task"
          >
            <Pencil />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Edit Task</TooltipContent>
      </Tooltip>
      <ReasonTooltip reason="This item is in use and cannot be deleted.">
        <Button
          variant="ghost"
          size="icon-sm"
          type="button"
          aria-label="Delete Task"
          disabled
        >
          <Trash2 />
        </Button>
      </ReasonTooltip>
    </div>
  )
}
```

### Disabled With a Reason

A button disabled for a reason: a disabled button inside a `ReasonTooltip`.

```tsx
import { ReasonTooltip, Button } from "aperia-ds5"

export function ButtonDisabledWithAReason() {
  return (
    <ReasonTooltip reason="This item is in use and cannot be deleted.">
      <Button variant="outline" type="button" disabled>
        Delete
      </Button>
    </ReasonTooltip>
  )
}
```

### Disabled

A button that cannot be used.

```tsx
import { Button } from "aperia-ds5"

export function ButtonDisabled() {
  return <Button disabled>Button</Button>
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Renders the child, such as a link, in place of a `button`, and gives it the button's look. |
| `variant` | `"default" \| "outline" \| "ghost" \| "destructive" \| "link" \| "secondary"` | `"default"` | The type of button. `default` is the Primary button. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "icon" \| "icon-xs" \| "icon-sm" \| "icon-lg"` | `"default"` | A text size, or an icon size for a button with an icon and no label. |
| `disabled` | `boolean` |  | Stops the button from taking input. |
