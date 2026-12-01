# Select

A select lets users pick one value from a list of options that stays out of the way until they need it.

## When to use

Use a select when all of these hold:
- Users pick exactly one option, from up to 10.
- The options are short labels that users recognize, not records they look up, such as a stage, a risk tier, or a
  reason.
- The options can stay out of sight until users open the list, because the space is short.

It fits a field in a form, and a pick on a table row, such as what an import does with each row. It also fits a pick in
a card's header or a page's toolbar that changes what the page shows, such as a dashboard's date range.

## When not to use

- For more than 10 options, or for records such as prospects or users, which users find by typing, use a
  [Combobox](combobox.md).
- For a list that users add to while they pick, use a Combobox with an Add row, which opens the new record's form. A
  select's list holds only values, so an action in it, such as Add or Edit, reads as one more value.
- For a filter or the order of a list, which sit on the list's toolbar and apply at once, use the
  [List Toolbar](list-toolbar.md)'s filters and its [Sort Control](sort-control.md).
- For a few options that users compare side by side, which stay in view instead of in a list, use a
  [Radio Group](radio-group.md).
- For actions, such as Edit and Delete, which do something instead of setting a value, use a
  [Dropdown Menu](dropdown-menu.md).

## Principles

- **A select with no options says where to add them.** The line under it says the list is empty and where to add options, such as "No teams yet. Add one in Settings."

## Behavior

### Layout and sizing

- A select is as wide as its picked option or its prompt, so its width changes with each pick, unless the app sets one.
- The list opens just under the select, at least as wide as the select, and grows to fit its options up to 320px wide at
  every width. An option too long for that width ends in "…" in the list and in the select. See the long-text rule on
  [Screen Sizes](../foundations/screen-sizes.md).
- When there is no room below, the list opens above the select. A list taller than its room scrolls, with a scrollbar.
- The list shows at most 10 options, and scrolls the rest.
- On a phone, the same list opens on the page, not the device's own list.
- On a touch screen, the select looks 36px tall and takes taps on 40px, and each option in its list is at least 36px tall. With a mouse, the select keeps its size and each option is 32px.

### Interaction

- A click on the select, or Enter, Space, or an arrow key while it has focus, opens the list.
- Focus moves to the picked option as the list opens, or to the first option that can be picked when none is picked.
  The arrow keys, Home, End, and typing move between options, including an option that cannot be picked.
- While the keyboard is on an option that cannot be picked, the option shows the list's highlight and its reason opens
  in a tooltip. Enter, Space, or a click on it picks nothing, and the list stays open.
- Escape first closes an option's open reason, and a second Escape closes the list.
- Enter, Space, or a click picks an option and closes the list. Escape or a click outside closes it with no change.
  Either way, focus returns to the select.
- Tab does nothing while the list is open.
- Typing while the select has focus and its list is closed picks the first option that can be picked and starts with
  those letters, without opening the list.
- A screen reader hears the select with its label and its picked option. It hears each option as selected or not, and
  an option that cannot be picked as unavailable, then its reason.
- Tab still reaches a select that cannot be changed. Its list does not open by a click or a key, and typing does not
  change its value.
- A screen reader hears a select that cannot be changed as unavailable, with its label, its value, and its reason, when
  the select names the line under it.

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| Empty | The prompt, in muted text | Open the list and pick an option |
| Picked | The picked option, and a check beside it in the list | Pick another option. No option takes the select back to its prompt. |
| Open | The list under or over the select, with focus on the picked option, or on the first option that can be picked | Move, type to jump, pick, or close the list |
| Invalid | A red border, with the error under the select | Pick an option |
| Disabled | The select dimmed, with its reason under it | Reach it with Tab and read its reason. The list does not open. |
| An option disabled | The option dimmed in the list, with its reason in a tooltip on hover over its text, a tap, or the keyboard | Pick any other option |

## The app decides

- Which option starts picked, or whether the select starts on its prompt.
- Whether the select must be picked before the form saves.
- Whether the options sit in groups, each under a label.
- The words of the field's label and of each option.
- How wide a select in a toolbar or a card's header is.

## Options

### Trigger sizes

| Size | Height | For |
|---|---|---|
| `default` | 32px · touch 36px (taps 40px) | A select in a form, a toolbar, or a card's header, as tall as the inputs beside it |
| `sm` | 28px · touch 36px (taps 40px) | A select on a table row, such as an import row's action |

### Positions

| Position | Where the list opens | For |
|---|---|---|
| `popper` | Under the select, at least as wide as it | A list that opens under its select, as a combobox's list and a menu do |
| `item-aligned` | Over the select, with the picked option lined up on the select's value | A short list that keeps the picked option under the pointer |

## Choosing a size

| Rule | Why |
|---|---|
| Use `default` in a form, a toolbar, and a card's header. | It is an input's height, so the row lines up. |
| Use `sm` on a table row, beside the row's small icon buttons. | Short rows fit more records on the screen. |

## Choosing a position

| Rule | Why |
|---|---|
| Leave the position at `popper`, the one every select starts with. | The list opens under the select, or over it when there is no room below, and leaves the select and its value in view. |

## Rules

### Show a prompt until something is picked

Write the prompt as "Pick a" or "Pick an" and the thing to pick, such as "Pick a stage". The prompt uses the same
words as the error the field shows when the select is left empty. A select with nothing in it looks broken.

- **Do:** Show "Pick a" and the thing to pick in an empty select, such as "Pick a role".
- **Don't:** Leave an empty select blank, or repeat the field's label as the prompt.

### Give an optional select an option for none

Put the option for none first in the list, and name what it means, such as No Team. A select cannot go back to its
prompt once users pick an option, so a pick made by mistake stays.

- **Do:** Start an optional select's list with an option that names the empty value, such as No Team.
- **Don't:** Name the empty value only in the prompt, where users cannot pick it again.

### Give a select in a toolbar a fixed width

The selects in a list toolbar's filters have a fixed width already, so the rule covers a select the app places in a
toolbar or a card's header itself. A select's width otherwise changes with each pick, and the controls after it move.

- **Do:** Give the select one width that fits its longest option, such as a date range's Last 12 Months.
- **Don't:** Let a select grow and shrink with each pick.

## Composition

- In a form, a select spans the same width as the controls above and below it, so their borders line up.
- An option that cannot be picked stays in the list, dimmed, with its reason in a tooltip, and a select that cannot be changed gives its reason in a line under it, as [Disabled With a Reason](../foundations/disabled-with-a-reason.md) sets.
- `Select` holds `SelectTrigger` with a `SelectValue`, and `SelectContent` with a `SelectItem` for each option.
  Options in groups sit in `SelectGroup`s, each with a `SelectLabel`, with a `SelectSeparator` between groups.
- In a form, the select sits in a [`Field`](field.md) with a `FieldLabel` whose `htmlFor` is the trigger's `id`. The
  trigger takes `w-full`, because it is otherwise only as wide as its value.
- A select with no label in view, such as on a table row, takes an `aria-label` on its trigger, such as "Action for
  row 12". See [Accessibility](../foundations/accessibility.md).
- The trigger takes `aria-invalid` for an error, with a `FieldError` under it. See
  [Errors and Validation](../foundations/errors-and-validation.md) for when the form shows it.
- An option that cannot be picked takes `disabled`, with its text inside a [`ReasonTooltip`](reason-tooltip.md). A
  select that cannot be changed takes `disabled`, with its reason in a `FieldDescription` whose `id` the trigger's
  `aria-describedby` names.
- An option for none takes a value such as `"none"`, which the app saves as empty, because an option's value cannot be
  empty.
- A select in a toolbar takes its width as a class on the trigger, such as `w-40`.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:f09bd3410ac0 -->

## Usage

```tsx
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "aperia-ds5"
```

```tsx
<Select>
  <SelectTrigger className="w-48">
    <SelectValue placeholder="Select a fruit" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="apple">Apple</SelectItem>
    <SelectItem value="banana">Banana</SelectItem>
    <SelectItem value="mango">Mango</SelectItem>
    <SelectItem value="orange">Orange</SelectItem>
  </SelectContent>
</Select>
```

## Examples

### Default

A closed select that opens its options under it.

```tsx
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "aperia-ds5"

export function SelectDemo() {
  return (
    <Select>
      <SelectTrigger className="w-48">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="mango">Mango</SelectItem>
        <SelectItem value="orange">Orange</SelectItem>
      </SelectContent>
    </Select>
  )
}
```

### With Default Value

A select that starts with an option picked.

```tsx
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "aperia-ds5"

export function SelectWithDefaultValue() {
  return (
    <Select defaultValue="banana">
      <SelectTrigger className="w-48">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="mango">Mango</SelectItem>
      </SelectContent>
    </Select>
  )
}
```

### With Groups

Options under labels.

```tsx
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectLabel,
  SelectItem,
  SelectSeparator,
} from "aperia-ds5"

export function SelectWithGroups() {
  return (
    <Select>
      <SelectTrigger className="w-48">
        <SelectValue placeholder="Select timezone" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Americas</SelectLabel>
          <SelectItem value="est">Eastern (EST)</SelectItem>
          <SelectItem value="cst">Central (CST)</SelectItem>
          <SelectItem value="pst">Pacific (PST)</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Europe</SelectLabel>
          <SelectItem value="gmt">London (GMT)</SelectItem>
          <SelectItem value="cet">Berlin (CET)</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
```

### Small Trigger

A shorter trigger for dense layouts.

```tsx
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "aperia-ds5"

export function SelectSmallTrigger() {
  return (
    <Select>
      <SelectTrigger size="sm" className="w-40">
        <SelectValue placeholder="Choose..." />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="a">Option A</SelectItem>
        <SelectItem value="b">Option B</SelectItem>
        <SelectItem value="c">Option C</SelectItem>
      </SelectContent>
    </Select>
  )
}
```

### Disabled

A select users cannot change, with why in the line under it. The keyboard still reaches it, and a screen reader reads the line with it.

```tsx
import {
  Field,
  FieldLabel,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  FieldDescription,
} from "aperia-ds5"

export function SelectDisabled() {
  return (
    <Field data-disabled className="w-72">
      <FieldLabel htmlFor="contact">Contact</FieldLabel>
      <Select disabled>
        <SelectTrigger
          id="contact"
          className="w-full"
          aria-describedby="contact-reason"
        >
          <SelectValue placeholder="Pick a contact" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="dana">Dana Reyes</SelectItem>
          <SelectItem value="omar">Omar Haddad</SelectItem>
        </SelectContent>
      </Select>
      <FieldDescription id="contact-reason">
        Pick a prospect first.
      </FieldDescription>
    </Field>
  )
}
```

### In a Field

A short list in a labeled field. Save shows the error when nothing is picked, and an option says why it cannot be picked.

```tsx
import { useState } from "react"
import {
  Field,
  FieldLabel,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  ReasonTooltip,
  FieldError,
  Button,
} from "aperia-ds5"

const STAGES = [
  { id: "lead", name: "Lead" },
  { id: "qualified", name: "Qualified" },
  { id: "proposal", name: "Proposal" },
  {
    id: "won",
    name: "Won",
    reason: "Add a signed contract before marking the deal won.",
  },
]

export function SelectInAField() {
  const [stage, setStage] = useState("")
  const [error, setError] = useState<string>()
  return (
    <form
      noValidate
      className="flex w-96 max-w-full flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setError(stage ? undefined : "Pick a stage.")
      }}
    >
      <Field data-invalid={Boolean(error)}>
        <FieldLabel htmlFor="stage">Stage</FieldLabel>
        <Select
          value={stage}
          onValueChange={(next) => {
            setStage(next)
            setError(undefined)
          }}
        >
          <SelectTrigger
            id="stage"
            className="w-full"
            aria-invalid={Boolean(error)}
          >
            <SelectValue placeholder="Pick a stage" />
          </SelectTrigger>
          <SelectContent>
            {STAGES.map((each) => (
              <SelectItem
                key={each.id}
                value={each.id}
                disabled={Boolean(each.reason)}
              >
                <ReasonTooltip reason={each.reason}>{each.name}</ReasonTooltip>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FieldError>{error}</FieldError>
      </Field>
      <Button type="submit" className="self-start">
        Save
      </Button>
    </form>
  )
}
```

## Props

### Select

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` |  | The picked option's value, for a select the app controls. Pass it with `onValueChange`. |
| `defaultValue` | `string` |  | The option picked at the start, for a select that keeps its own state. |
| `onValueChange` | `(value: string) => void` |  | Called with the value of the option users pick. |
| `disabled` | `boolean` |  | Stops users from opening or changing the select. It still takes the keyboard focus, so give its reason in a `FieldDescription` under it. |

### SelectTrigger

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"sm" \| "default"` | `"default"` | The trigger's size. |

### SelectItem

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` (required) | `string` |  | The value the select takes when users pick this option. |
| `disabled` | `boolean` |  | Keeps the option from being picked. The arrow keys still reach it; give its reason in a `ReasonTooltip`. |
