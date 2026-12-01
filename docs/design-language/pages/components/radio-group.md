# Radio Group

A radio group lets users choose one option from a set while they see every option.

## When to use

Use a radio group when all of these hold:
- Users pick exactly one option, and picking another replaces it.
- The options are short labels, or labels with a line of explanation, that users compare while they choose.
- The screen has room to show every option at once.

It fits a reason chosen from a handful, such as why a deal was lost, and the scope of a rule, such as every product or
specific ones. It also fits one choice in a filter sheet, such as a contact method. A column of radio buttons in a
table picks one row of that table, such as the Primary contact.

## When not to use

- For a list that stays closed until users open it, which saves room, use a [Select](select.md). A radio group shows
  every option, so users compare them without opening anything.
- For a list too long to show, or for records users find by typing, use a [Combobox](combobox.md).
- For options that users mark in any number, use a [Checkbox](checkbox.md). Picking a radio button clears the
  others, and marking a checkbox clears nothing.
- For one yes or no, use a Checkbox when the answer is saved with a form, or a [Switch](switch.md) when it takes effect
  as it flips. A yes or no is one state and not a choice among options.
- For a choice that changes how the page shows its content as soon as it is made, such as Board or Table, use a
  [Toggle Group](toggle-group.md). A toggle group sits in a toolbar and applies at once, and a radio group waits for
  the form's Save.

## Behavior

### Layout and sizing

- A group is as wide as its container, with its options in one column. A group laid out as a row wraps to the next
  line when it runs out of width, and each option stays whole.
- When a label wraps to several lines, the radio button stays level with the first line.
- Options in a column are 4px apart with a mouse. On a touch screen they sit flush, because each option's row is 36px tall, as a menu's items are.
- A click or a tap lands on a radio button from a little past its border, on every side. Alone in a table cell on a touch screen, that area is 40px wide and tall.

### Interaction

- A click on a radio button or on its label picks it. A click on the picked option leaves it picked, so users cannot
  clear a pick.
- Tab moves into the group once. Focus lands on the picked option, or on the first option when none is picked, and
  the next Tab leaves the group.
- The arrow keys move focus to the next or previous option and pick it at once, from the last option around to the
  first. A column takes all four arrow keys, and a row takes the left and right keys.
- Space picks the option that has focus.
- The arrow keys skip an option that cannot be picked, and a click on it does nothing.
- A screen reader hears a radio group, and hears each option as a radio button, checked or not. It hears the group's
  name only when the group has one.

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| Unpicked | An empty circle on each option, when no option starts picked | Pick one option |
| Picked | A filled circle on one option | Pick another option. Nothing clears the pick. |
| Invalid | Red circles and labels, with the error under the group | Pick an option |
| Disabled | The option dimmed | Pick any other option. The arrow keys skip it. |

## The app decides

- Which option starts picked, or whether none does.
- Whether an option explains itself in a line under its label.
- Whether the form needs a pick before it saves, and the error that says so.
- Whether picking an option reveals a field, such as an Other option with a text field.
- Whether the options sit in a column, a row, or choice cards.
- The words of each option and of the question over them.

## Options

### Orientations

| Value | How the options sit | For |
|---|---|---|
| `vertical` | In one column | A group with help text or long labels, such as the reasons for a lost deal |
| `horizontal` | In a row that wraps | A few short options on one line of a dense form, such as Low, Medium, and High |

## Choosing a layout

The rules run in order.

| Rule | Why |
|---|---|
| Use the radio button alone for a pick on a table row. | The row names it, as in "Primary: Dana Lee", and the cell stays as narrow as the circle. |
| Use choice cards for options that each need a title and a line of explanation. | The whole card is the target, and the picked card is tinted, so users compare the options. |
| Use a row for a few short options. | A row takes one line of a dense form. |
| Use a column for every other group. | Each option keeps a line of its own, and help text wraps under its label. |

## Rules

### Give an optional pick a None option

Put an option for none in the list. A picked radio button cannot be cleared, so a group with no way back to
nothing picked leaves users stuck with a choice they did not mean to make.

- **Do:** Add an option that names the empty choice, such as None among a contact method's options.
- **Don't:** Leave an optional group with no option for nothing, so a pick made by mistake stays.

### Leave the space between options to the group

The group spaces its options 4px apart with a mouse, and flush on a touch screen, where each option's row is 36px tall
and is a target of its own. Added space makes a short list read as separate questions, and on a phone pushes the rest of
the form down.

- **Do:** Put the options in the group as they are, with no space added between them.
- **Don't:** Add a gap between the options, such as 12px.

## Composition

- A column of radio buttons in a table has a heading that names the pick, such as Primary, and each row holds one radio button.
- A group is `RadioGroup` holding a [`Field`](field.md) with `orientation="horizontal"` for each option, which holds a
  `RadioGroupItem` and a `FieldLabel` whose `htmlFor` is the item's `id`.
- Put each label and its help text in a `FieldContent`, so the help text sits under the label. Add no margin to the
  radio button.
- Put the group in a `FieldSet` with a `FieldLegend`, which names the group for a screen reader. See the legend rule on
  Field. A group with no legend takes an `aria-label` on `RadioGroup`.
- Give each `RadioGroupItem` a `value` that is a string, such as an id.
- Set a row with `orientation="horizontal"` on `RadioGroup`. Add no `flex` or `gap` classes to it.
- A radio button alone takes an `aria-label` that names its row and the pick, such as "Primary: Dana Lee". See
  [Accessibility](../foundations/accessibility.md).
- Outside a `Field`, put each radio button and its words inside one [`Label`](label.md), so the whole line is one
  target.
- A choice card holds the radio button and its text in a `Field`, inside a `FieldLabel`. Choice cards in a group sit 12px
  apart, with no class from the app.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:fa7947c4bae9 -->

## Usage

```tsx
import { RadioGroup, Field, RadioGroupItem, FieldLabel } from "aperia-ds5"
```

```tsx
<RadioGroup defaultValue="option-1">
  <Field orientation="horizontal" className="w-fit">
    <RadioGroupItem value="option-1" id="opt-1" />
    <FieldLabel htmlFor="opt-1">Option 1</FieldLabel>
  </Field>
  <Field orientation="horizontal" className="w-fit">
    <RadioGroupItem value="option-2" id="opt-2" />
    <FieldLabel htmlFor="opt-2">Option 2</FieldLabel>
  </Field>
  <Field orientation="horizontal" className="w-fit">
    <RadioGroupItem value="option-3" id="opt-3" />
    <FieldLabel htmlFor="opt-3">Option 3</FieldLabel>
  </Field>
</RadioGroup>
```

## Examples

### Default

Options in a column, one picked.

```tsx
import { RadioGroup, Field, RadioGroupItem, FieldLabel } from "aperia-ds5"

export function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="option-1">
      <Field orientation="horizontal" className="w-fit">
        <RadioGroupItem value="option-1" id="opt-1" />
        <FieldLabel htmlFor="opt-1">Option 1</FieldLabel>
      </Field>
      <Field orientation="horizontal" className="w-fit">
        <RadioGroupItem value="option-2" id="opt-2" />
        <FieldLabel htmlFor="opt-2">Option 2</FieldLabel>
      </Field>
      <Field orientation="horizontal" className="w-fit">
        <RadioGroupItem value="option-3" id="opt-3" />
        <FieldLabel htmlFor="opt-3">Option 3</FieldLabel>
      </Field>
    </RadioGroup>
  )
}
```

### Horizontal

Options in a row.

```tsx
import { RadioGroup, Field, RadioGroupItem, FieldLabel } from "aperia-ds5"

export function RadioGroupHorizontal() {
  return (
    <RadioGroup defaultValue="month" orientation="horizontal">
      <Field orientation="horizontal" className="w-fit">
        <RadioGroupItem value="day" id="day" />
        <FieldLabel htmlFor="day">Day</FieldLabel>
      </Field>
      <Field orientation="horizontal" className="w-fit">
        <RadioGroupItem value="week" id="week" />
        <FieldLabel htmlFor="week">Week</FieldLabel>
      </Field>
      <Field orientation="horizontal" className="w-fit">
        <RadioGroupItem value="month" id="month" />
        <FieldLabel htmlFor="month">Month</FieldLabel>
      </Field>
    </RadioGroup>
  )
}
```

### Disabled

One option that cannot be picked.

```tsx
import { RadioGroup, Field, RadioGroupItem, FieldLabel } from "aperia-ds5"

export function RadioGroupDisabled() {
  return (
    <RadioGroup defaultValue="standard">
      <Field orientation="horizontal" className="w-fit">
        <RadioGroupItem value="standard" id="plan-standard" />
        <FieldLabel htmlFor="plan-standard">Standard</FieldLabel>
      </Field>
      <Field orientation="horizontal" className="w-fit">
        <RadioGroupItem value="pro" id="plan-pro" />
        <FieldLabel htmlFor="plan-pro">Pro</FieldLabel>
      </Field>
      <Field orientation="horizontal" className="w-fit" data-disabled="true">
        <RadioGroupItem value="enterprise" id="plan-enterprise" disabled />
        <FieldLabel htmlFor="plan-enterprise">
          Enterprise (contact sales)
        </FieldLabel>
      </Field>
    </RadioGroup>
  )
}
```

### As Choice Cards

A choice card for each option that needs a title and a line of explanation. The whole card is the target.

```tsx
import {
  RadioGroup,
  FieldLabel,
  Field,
  FieldContent,
  FieldTitle,
  FieldDescription,
  RadioGroupItem,
} from "aperia-ds5"

export function RadioGroupAsChoiceCards() {
  return (
    <RadioGroup defaultValue="standard" className="w-96">
      {[
        ["standard", "Standard", "Reviewed within two business days."],
        ["priority", "Priority", "Reviewed the same day."],
      ].map(([value, title, text]) => (
        <FieldLabel key={value} htmlFor={`card-${value}`}>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>{title}</FieldTitle>
              <FieldDescription>{text}</FieldDescription>
            </FieldContent>
            <RadioGroupItem value={value} id={`card-${value}`} />
          </Field>
        </FieldLabel>
      ))}
    </RadioGroup>
  )
}
```

## Props

### RadioGroup

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` |  | The picked option's value, for a group the app controls. Pass it with `onValueChange`. |
| `defaultValue` | `string` |  | The option picked at the start, for a group that keeps its own state. |
| `onValueChange` | `(value: string) => void` |  | Called with the value of the option users pick. |
| `disabled` | `boolean` |  | Stops users from picking any option. |

### RadioGroupItem

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` (required) | `string` |  | The value the group takes when users pick this option. |
| `disabled` | `boolean` |  | Stops users from picking this option. |
