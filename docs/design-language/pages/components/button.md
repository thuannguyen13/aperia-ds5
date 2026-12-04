# Button

A button gives users a clear way to act on what they see, such as saving a form, opening a sheet, or deleting a record.

## When to use

Use a button when all of these hold:
- Pressing it starts something, such as saving, adding, exporting, opening a sheet, or going to another page.
- Users press it once to start the action, and the screen shows the result. It does not stay on or off afterward.
- It names its action in a label, or in a picture users know, such as a pencil for Edit.

It fits the actions of a page header, a list toolbar, a card, a sheet's footer, and a dialog, such as Save, Add Task, or Export. It also fits an icon button for an action users know by its picture, such as Edit or More Actions.

## When not to use

- For a state that users read and do not press, such as Active or Overdue, use a [Badge](badge.md). A state drawn as a button gets pressed by users who expect something to happen.
- For a setting that stays on or off after users press it, such as Bold, use a [Toggle](toggle.md). A button returns to rest after a press.
- For a setting that saves as it flips, such as a notification, use a [Switch](switch.md).
- For the less frequent actions of a record or a row, such as Duplicate and Archive, which users choose among, use a [Dropdown Menu](dropdown-menu.md) behind More Actions. A button starts one action, and a menu holds several.
- For two actions joined into one control, such as Export with a menu of formats, use a [Button Group](button-group.md).

## Principles

- **Emphasis follows importance.** Buttons come in high, medium, and low emphasis, so the main action stands out and the others stay quiet.
- **The same action looks the same everywhere.** It takes the same variant and sits in the same place on every screen, so users find it without searching.

## Behavior

### Layout and sizing

- A button is as wide as its label and icon, and its label stays on one line, so a long label makes the button wider.
- An icon button is square, the height of the text button of its size.
- A button keeps its size on a narrow screen. The screen around it, such as a page header, decides what folds into More Actions. See [Screen Sizes](../foundations/screen-sizes.md).
- On a touch screen, every size looks at least 36px tall, and an icon button 36px wide, and takes taps on an area 2px past its border, 40px in all. xs and icon-xs keep their 24px look and take taps on 40px. With a mouse, each size keeps its height.
- On a touch screen, a button in a table row or heading, or in an item's actions, keeps its size so the row does not grow, and takes taps on an area at least 40px wide and tall.

### Interaction

- A click, or Enter or Space while the button has focus, presses it. Tab moves focus onto it.
- A disabled button takes no click and no focus, so Tab skips it.
- A button disabled for a reason cannot take focus, so the tooltip around it does. Hover or focus on the tooltip opens the reason, Escape closes it, and pressing the button does nothing. See [Disabled With a Reason](../foundations/disabled-with-a-reason.md).
- An icon button inside a tooltip opens the tooltip on hover and on keyboard focus.

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| Rest | The label, with its icon when it has one | Press it |
| Focused | A ring around the button, when users reach it with the keyboard | Press it with Enter or Space |
| Disabled | The button dimmed | Nothing, and Tab skips it |
| Disabled with a reason | The button dimmed, with its reason in a tooltip on hover or focus | Read the reason |

## The app decides

- Which actions each area has, and which one is its Primary.
- Whether a button shows an icon before its label.
- Which icon an icon button shows. See [Icons](../foundations/icons.md).
- Whether a button that starts a long task shows a spinner while it waits. See [Saving and Feedback](../foundations/saving-and-feedback.md).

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
| `xs` | 24px · touch 24px (taps 40px) | A text action in a line of small text, such as Show More |
| `sm` | 28px · touch 36px (taps 40px) | A text action inside a dense row, such as a table row or an item's actions |
| `default` | 32px · touch 36px (taps 40px) | Every other text button, as tall as a field |
| `lg` | 36px · touch 36px (taps 40px) | One action alone on a screen built around it |
| `icon-xs` | 24px · touch 24px (taps 40px) | An icon button inside a field, such as a combobox's clear × |
| `icon-sm` | 28px · touch 36px (taps 40px) | An icon button on a table row or a list's item |
| `icon` | 32px · touch 36px (taps 40px) | An icon button beside text buttons or fields, such as More Actions |
| `icon-lg` | 36px · touch 36px (taps 40px) | An icon button beside an `lg` button |

A button inside a field, such as an input group's or a chip's, and a button in a table row, a table heading or an item's actions, keeps its mouse size on a touch screen and takes taps on a 40px area around it, so the field or the row does not grow.

## Choosing a variant

The rules run in order, and the first one that fits decides.

| Rule, in order | Example | Why |
|---|---|---|
| Use `destructive` for an action that loses saved data or work for good, as the destructive-color rule on [Confirmations and Delete](../patterns/confirmations-and-delete.md) defines. | Delete Project, Remove Member, Discard Changes | Red kept for real losses still stops users. |
| Use `default` for the one action the area exists for. | Save, Add Prospect | One filled button shows where a task ends. |
| Use `secondary` for a second action beside the Primary that users take nearly as often, on a card or in a popover. | Back beside Send Request | Its fill gives it more weight than a border. In Light, it nearly matches the gray page, a sheet, and a dialog. |
| Use `link` for an action that goes to another page or shows more text in place. | Go to Pipeline, Show More | It reads as text to follow, not a step to finish. |
| Use `ghost` for an action on every row, or one that is part of another control. | A row's Edit, the × of a dialog | A border on every row turns a table into a grid of boxes. |
| Use `outline` for every other action. | Cancel, Edit, Export, View All, Add in a card's header | Its border shows on every surface, the gray page and sheet included. |

## Choosing a size

| Rule | Why |
|---|---|
| Use the default size, `default`, or `icon` for an icon button. | It is a field's height, and its label is the size of the text around it, so a row of buttons and fields lines up. |
| Use `sm`, `xs`, `icon-sm` or `icon-xs` only inside a dense row, such as a table row, an item's actions or a chip, never beside 32px controls in a form, popover, dialog, sheet, card footer or toolbar. | Short rows fit more records on the screen. Beside 32px controls, a small button's smaller label looks like a mistake. On a touch screen it keeps its size and takes taps on a 40px area, so the row does not grow. |
| Use `xs` for Show More under a note cut to three lines. | It is no taller than the text, and on a touch screen it takes taps on 40px, so a finger can press it. |
| Use `lg` only for an action alone on a screen built around it, such as a sign-in page. | It is taller than a field, so it breaks any row it joins. |

## Rules

### Give every icon button a tooltip

The tooltip names the action for users who cannot tell what the icon means. Give the button an `aria-label` with the same text, so a screen reader reads its name.

- **Do:** Give an icon button a tooltip that names the action, such as "Edit Task".
- **Don't:** Rely on an `aria-label` alone, which gives sighted users no name.

### Use one primary button per area

An area is a page header, a card, a sheet, or a dialog. A list toolbar belongs to its page header's area, so a list page has one Primary, the toolbar's Add. An area with no main action has no Primary, and its actions are Outline, such as a card whose only action is Add.

- **Do:** Give an area one Primary and make its other actions Outline, such as Cancel beside Save.
- **Don't:** Put two Primary buttons side by side, such as Save and Save and Add Another.

### End a row of buttons with its primary action

Put Cancel just before it. A dismiss or remove ×, such as a toast's or a filter row's, is the one thing after it, at the rightmost edge. A sheet's Delete sits apart at the start of the footer. See the rule on Delete's fixed place on [Confirmations and Delete](../patterns/confirmations-and-delete.md).

- **Do:** End a row with the Primary and put Cancel just before it, such as Cancel, then Save Changes.
- **Don't:** Put the Primary first, such as Save Changes before Cancel.

### Choose the variant by its job, not its look

A variant says what an action is, so the same action takes the same variant on every screen. An action that clears or removes something but loses no saved data, such as Clear Filters, is not red. The destructive-color rule on [Confirmations and Delete](../patterns/confirmations-and-delete.md) says when red is right.

- **Do:** Give a footer's Cancel the Outline variant everywhere, such as in a sheet and in a dialog.
- **Don't:** Pick a variant for its look, such as Ghost or Secondary for Cancel beside the Primary.

### Take a button's look from its variant and size

A class that recolors or resizes a button makes the same action look different from one screen to the next. A red one also skips the destructive-color rule on [Confirmations and Delete](../patterns/confirmations-and-delete.md).

- **Do:** Use the `destructive` variant for an action that loses saved data, such as Delete Stage.
- **Don't:** Color another variant red with a class, such as a Ghost Remove colored red.

### Keep one height in a row

Labels that do not line up make a dense row look broken.

- **Do:** Give the buttons and fields of one row the same height, such as an Export button at `default` beside a search field.
- **Don't:** Mix heights in one row, such as a `sm` Export beside a `default` search field.

## Reference

### Where buttons sit

| Place | Buttons, from start to end | Owner |
|---|---|---|
| Page header | The page's actions with the Primary last, then the record's in More Actions | [Page Header](../patterns/page-header.md) |
| List toolbar | After Sort, the list's actions, such as Import, then Add Prospect | [List Toolbar](../patterns/list-toolbar.md) |
| Card's header | Its action at the right, such as Add | [Card](card.md) |
| Tabs row, or a section's heading | The selected view's or the section's action at the right | [Tabs](tabs.md), [App Shell](../foundations/app-shell.md) |
| A form's repeated rows | A `ghost` button after the last row it adds, such as Add Line | This table |
| Sheet's footer | Delete apart at the start, then Cancel, then the save button | [Forms in Sheets](../patterns/forms-in-sheets.md) |
| Dialog's footer | Cancel, then the action. On a phone, the action is on top. | [Dialog](dialog.md) |
| Table row | At the row's end | [Data Table](data-table.md) |
| A toast, or a filter's row | Its actions, then the × at the rightmost edge | The rule on ending a row of buttons, above |

## Composition

- An icon button is a `Button` with an icon and `size="icon"` or `size="icon-sm"`, inside a [`Tooltip`](tooltip.md). The `TooltipTrigger` takes `asChild`.
- A button disabled for a reason is a `disabled` `Button` inside [`ReasonTooltip`](reason-tooltip.md).
- A button that starts a task users wait on takes `disabled` and a [`Spinner`](spinner.md) with `data-icon="inline-start"` before its label, and keeps its label. See [Saving and Feedback](../foundations/saving-and-feedback.md).
- A button inside a form takes `type="button"` unless it submits the form.
- A `link` button that opens a page takes `asChild` around the app's link, so users can open it in a new tab.
- A sheet's footer is [`SheetForm`](sheet-form.md). A confirmation's buttons are `AlertDialogCancel` and `AlertDialogAction` of an [`AlertDialog`](alert-dialog.md).
- A red action is the `destructive` variant, never another variant colored red with a class.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:33ddbe6639f6 -->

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
      <Button size="xs">Extra Small</Button>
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
            size="icon"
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
          size="icon"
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
