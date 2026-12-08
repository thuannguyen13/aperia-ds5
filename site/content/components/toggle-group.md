# Toggle Group

A toggle group lets users change how a screen shows its content, or which formats apply, with one press on a row of related options.

## When to use

Use a toggle group when all of these hold:
- The options are few, each a short label or an icon, and users see all of them at once.
- Pressing an option changes what the screen shows or how content is formatted, and it applies at once.
- Either one option applies at a time, or any number can be on.

It fits a switch between layouts of the same content, such as Board, Timeline, and Table above a pipeline, or Chart and Grid in a score card. With several options on, it fits the formats of a text, such as Bold and Italic.

## When not to use

- For different views of one thing, such as a record's Notes and Calls, which each hold their own content, use [Tabs](tabs.md). A toggle group shows the same data in another layout.
- For a choice that is saved with a form's Save, use a [Radio Group](radio-group.md). A toggle group applies as it is pressed.
- For one option that goes on and off by itself, use a [Toggle](toggle.md).
- For options that do not fit in one row, or that users find by typing, use a [Select](select.md) or a [Combobox](combobox.md).
- For actions that do something once, such as Export and Print, use a [Button Group](button-group.md) or separate [Buttons](button.md). An option in a toggle group stays pressed.

## Principles

- **Options are named for what they show.** One or two words in Title Case, such as Board, so users pick one at a glance.

## Behavior

### Layout and sizing

- A group is as wide as its options side by side, and each option is as wide as its label, so the group's width follows its labels.
- The options do not wrap. A group wider than its container runs past it.
- A vertical group stacks its options in a column, each as wide as the column.
- A group keeps its size on a phone.

### Interaction

- A group takes one Tab stop. Focus lands on the option that is on, or on the first option when none is on, and the next Tab leaves the group.
- The arrow keys move focus to the next or the previous option without pressing it, and go on to the other end at either end. Home and End go to the first and the last option.
- A click, or Enter or Space on the focused option, presses it.
- In a group of one choice, pressing an option turns the one that was on off. Pressing the option that is on turns it off too, which leaves no option on.
- A group of one choice that keeps one option on leaves that option on when it is pressed.
- In a group of several, pressing an option turns that option on or off and leaves the others as they are.
- A screen reader hears a group of one choice as a group of radio buttons, each selected or not. It hears a group of several as a group of buttons, each pressed or not.

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| None on | Every option at rest | Press an option to turn it on |
| On | The options that are on, filled | Press another option, or the same one to turn it off when the group may be left with none on |
| Focused | A ring around the option that has focus, when users reach it with the keyboard | Press it with Enter or Space, or move with the arrow keys |
| Disabled | The options dimmed | Nothing, and Tab skips the group |

## The app decides

- Which options the group holds, and their order.
- Whether an option shows an icon, a label, or both.
- Which option starts on.
- Whether a group of one choice keeps one option on. A switch between layouts keeps one, because the screen shows nothing with none on.
- What each option changes on the screen, and whether the choice is remembered for the next visit.

## Options

### Types

| Type | What it holds | For |
|---|---|---|
| `single` | One option on at a time | A switch between layouts, such as Board, Timeline, and Table |
| `multiple` | Any number of options on | Options that are each their own yes or no, such as Bold and Italic |

### Variants

| Variant | What tells it apart | For |
|---|---|---|
| `default` | No border, with a fill when on | Options in a toolbar |
| `outline` | A border on each option | A group that stands alone beside fields and buttons |

### Sizes

| Size | Height | For |
|---|---|---|
| `sm` | 28px | A group inside a dense row, such as a table row |
| `default` | 32px | A group beside fields and buttons |
| `lg` | 36px | A group beside a `lg` button |

### Spacing

| Spacing | What tells it apart | For |
|---|---|---|
| `0` | Options joined into one control | A choice that reads as one control, such as Day, Week, and Month |
| `2` | A gap between options, the default | Options in a toolbar, such as a switch between layouts |

### Orientations

| Orientation | What tells it apart | For |
|---|---|---|
| `horizontal` | Options in a row | A group in a toolbar or a page header |
| `vertical` | Options in a column | Options stacked in a narrow space |

## Choosing a type

| Rule | Why |
|---|---|
| Use `single` when one option applies at a time, such as Board, Timeline, and Table. | The options exclude each other, so turning one on turns the other off. |
| Use `multiple` when each option is its own yes or no, such as Bold and Italic. | Users turn on any mix. |

## Choosing a variant

| Rule | Why |
|---|---|
| Use `default` for options in a toolbar. | A border on each option turns a toolbar into a row of boxes. |
| Use `outline` for a group that stands alone beside fields and buttons. | The border shows the options can be pressed when nothing around them says so. |

## Choosing a size

| Rule | Why |
|---|---|
| Use `default` for a group in a toolbar or in a row with fields and buttons, and `lg` only beside a `lg` button. | A group takes the height of its row, as the one-height rule on [Button](button.md) says. |
| Use `sm` only inside a dense row, such as a table row, never beside 32px controls. | Beside 32px controls, its smaller labels look like a mistake, as Choosing a size on [Button](button.md) says. |

## Choosing a spacing

| Rule | Why |
|---|---|
| Use `0` for a choice that reads as one control, such as Day, Week, and Month. | Joined options show that they belong to one choice. |
| Leave the spacing at `2` for options in a toolbar, such as a switch between layouts. | The gap lets each option read as its own button next to the toolbar's other controls. |
| Use `0` and `outline` for a group alone in a title row, such as Chart and Grid in a card's title. | With nothing beside it, joined options read as one control, and the border shows they can be pressed. |

## Composition

- A switch between a list's layouts goes in the [List Toolbar](list-toolbar.md). With no list toolbar, a switch goes at the end of the title row of what it lays out, such as a card's `CardAction`, as the rule to give each control one place on [App Shell](../foundations/app-shell.md) sets. Write each option's label as [Copy](../foundations/copy.md) sets.
- A group is a `ToggleGroup` of `ToggleGroupItem`s, each with a `value`. Set `variant`, `size`, and `spacing` on the group, not on each option.
- A group takes an `aria-label` that names what it switches, such as "Layout".
- A group of one choice that keeps one option on, such as a switch between layouts, takes `required`. Pressing the option that is on then sends no change.
- An icon option sits in a [`Tooltip`](tooltip.md) and takes an `aria-label` with the same text, as the icon button rule on Button says.
- A switch between layouts of a list is a child of the [`ListToolbar`](list-toolbar.md).

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:29c5d00a3000 -->

## Usage

```tsx
import { ToggleGroup, ToggleGroupItem } from "aperia-ds5"
```

```tsx
<ToggleGroup type="single" defaultValue="center">
  <ToggleGroupItem value="left" aria-label="Align Left">
    <AlignLeftIcon />
  </ToggleGroupItem>
  <ToggleGroupItem value="center" aria-label="Align Center">
    <AlignCenterIcon />
  </ToggleGroupItem>
  <ToggleGroupItem value="right" aria-label="Align Right">
    <AlignRightIcon />
  </ToggleGroupItem>
  <ToggleGroupItem value="justify" aria-label="Align Justify">
    <AlignJustifyIcon />
  </ToggleGroupItem>
</ToggleGroup>
```

## Examples

### Default

Four icon options, of which one is on.

```tsx
import {
  AlignLeftIcon,
  AlignCenterIcon,
  AlignRightIcon,
  AlignJustifyIcon,
} from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "aperia-ds5"

export function ToggleGroupDemo() {
  return (
    <ToggleGroup type="single" defaultValue="center">
      <ToggleGroupItem value="left" aria-label="Align Left">
        <AlignLeftIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align Center">
        <AlignCenterIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align Right">
        <AlignRightIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="justify" aria-label="Align Justify">
        <AlignJustifyIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
```

### Multiple

Several options can be on at once.

```tsx
import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "aperia-ds5"

export function ToggleGroupMultiple() {
  return (
    <ToggleGroup type="multiple">
      <ToggleGroupItem value="bold" aria-label="Bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
```

### Outline

The outline type.

```tsx
import { ToggleGroup, ToggleGroupItem } from "aperia-ds5"

export function ToggleGroupOutline() {
  return (
    <ToggleGroup type="single" variant="outline" defaultValue="week">
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
      <ToggleGroupItem value="month">Month</ToggleGroupItem>
    </ToggleGroup>
  )
}
```

### With Spacing

Spacing separates the toggles into buttons of their own.

```tsx
import { ToggleGroup, ToggleGroupItem } from "aperia-ds5"

export function ToggleGroupWithSpacing() {
  return (
    <ToggleGroup type="single" spacing={1} defaultValue="b">
      <ToggleGroupItem value="a">Option A</ToggleGroupItem>
      <ToggleGroupItem value="b">Option B</ToggleGroupItem>
      <ToggleGroupItem value="c">Option C</ToggleGroupItem>
    </ToggleGroup>
  )
}
```

### Sizes

The three sizes.

```tsx
import { ToggleGroup, ToggleGroupItem } from "aperia-ds5"

export function ToggleGroupSizes() {
  return (
    <div className="flex flex-col gap-3">
      <ToggleGroup type="single" size="sm" defaultValue="a">
        <ToggleGroupItem value="a">Small A</ToggleGroupItem>
        <ToggleGroupItem value="b">Small B</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="single" size="default" defaultValue="a">
        <ToggleGroupItem value="a">Default A</ToggleGroupItem>
        <ToggleGroupItem value="b">Default B</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="single" size="lg" defaultValue="a">
        <ToggleGroupItem value="a">Large A</ToggleGroupItem>
        <ToggleGroupItem value="b">Large B</ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `spacing` | `number` | `2` | The gap between the toggles, in steps of 4px. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The direction the toggles run in. |
| `required` | `boolean` | `false` | Keeps one option on in a group of one choice (`type="single"`), so pressing the option that is on leaves it on. Off by default, so that press turns it off and leaves none on. |
| `type` | `"single" \| "multiple"` |  | `single` allows one option on at a time, and `multiple` allows several. |
| `value` | `string \| string[]` |  | The options that are on. A string for `single`, and an array for `multiple`. |
| `defaultValue` | `string \| string[]` |  | The options that start on, when the group holds its own state. |
| `onValueChange` | `(value: string \| string[]) => void` |  | Called with the new value when users press an item. |
| `variant` | `"default" \| "outline"` | `"default"` | The type of every toggle in the group. |
| `size` | `"default" \| "sm" \| "lg"` | `"default"` | Sets the height of every toggle in the group. |
