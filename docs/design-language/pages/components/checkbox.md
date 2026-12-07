# Checkbox

A checkbox lets users mark the options that apply to them, each one on its own.

## When to use

Use a checkbox when both of these hold:
- Each option stands on its own. Marking one changes no other, so users can mark none, some, or all of them.
- The marks are kept until something later uses them, such as a form's Save or an action on the ticked rows of a table.

It fits an option on a form, such as Remind Me, and several options picked from a list, such as the channels for an alert. It also fits a statement users agree to, such as a consent, and the tick on each row of a table that selects the row. A tick that marks a task done saves as it is ticked, because the tick is the task's own state and not a setting. See [Saving and Feedback](../foundations/saving-and-feedback.md).

## When not to use

- For a setting that takes effect as it flips, with no Save, use a [Switch](switch.md). A form in an Aperia app saves with its button, so a switch in a form would show a change as made before it is saved.
- For one option from a few that users compare, use a [Radio Group](radio-group.md). Picking a radio button clears the others, and marking a checkbox clears nothing.
- For one value from a list that stays closed until users open it, use a [Select](select.md). A select holds one value, where a checkbox holds a yes or no for each option.
- For several records from a list too long to show, which users find by typing, use a [Combobox](combobox.md).
- For a tool that stays on in a toolbar and applies at once, such as Bold, use a [Toggle](toggle.md). A toggle is a button, and a checkbox is a box beside its words.

## Behavior

### Layout and sizing

- A box sits at the start of its label, and the label's words wrap beside it. Help text sits under the label's words.
- A label that wraps to several lines holds the box level with its first line.
- Boxes in a list are 4px apart with a mouse. On a touch screen they sit flush, because each box's row is 36px tall, as a menu's items are.
- The area that takes a click or a tap reaches past the box on every side. Alone in a table cell on a touch screen, it is 40px wide and tall.

### Interaction

- A click on the box or on its label toggles it, and Space toggles it while it has focus. Enter does nothing.
- A click on help text beside the label does nothing.
- Tab moves to each box in turn and skips a disabled one.
- A box in the mixed state turns checked on a click. The app then sets the options that the box stands for.
- A screen reader hears a checkbox with its label and whether it is checked, unchecked, or mixed. A screen reader reads the box's help text and error with it.

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| Unchecked | An empty box | Check it with a click or Space |
| Checked | A filled box with a check | Uncheck it |
| Mixed | A filled box with a dash | Check it, which checks every option it stands for |
| Invalid | A red box, with the error under the field; the label stays neutral | Check it, or fix what the error names |
| Disabled | The box dimmed, and its label dimmed with it | Read it. Tab skips it. |

## The app decides

- Whether a box starts checked.
- Whether an option has a line of help text.
- Whether checking a box reveals a field.
- Whether at least one box of a group must be checked, and the error that says so.
- Whether the rows of a table have boxes, for an action on several rows.
- The words of each label.

## Options

### Checked values

| Value | What it shows | For |
|---|---|---|
| `false` | An empty box | An option that is off |
| `true` | A filled box with a check | An option that is on |
| `"indeterminate"` | A filled box with a dash | A box that stands for a group where only some options are on, such as Select All |

## Choosing a layout

The rules run in order.

| Rule | Why |
|---|---|
| Use the box alone for the tick on a table row. | The row names it, as in "Select Dana Reyes", and the cell stays as narrow as the box. |
| Use a choice card for a few options that each need a title and a line of explanation. | The whole card is the target, and a checked card is tinted, so users compare the options. |
| Use the box beside its label for every other option in a form. | The label, the help text, and the error come with it. |

## Rules

### Word a checkbox so that checking turns it on

Write the label as what happens when the box is checked. Users hesitate over a box that must be checked to turn something off.

- **Do:** Name the thing that turns on when the box is checked, such as "Email me about this task".
- **Don't:** Name the thing that stays off when the box is checked, such as "Do not email me about this task".

### Leave the space between options to the group

A list of boxes spaces its options 4px apart with a mouse, and flush on a touch screen, where each option's row is 36px tall and is a target of its own. Added space makes a short list read as separate questions, and on a phone pushes the form's later fields down.

- **Do:** Put the options in the group as they are, with no space added between them.
- **Don't:** Add a gap between the options, such as 12px.

## Composition

- A field that a checked box reveals sits under the box, indented to the start of its label, as the indent rule on [Forms in Sheets](../patterns/forms-in-sheets.md) sets.
- A box in a form is `Checkbox` in a [`Field`](field.md) with `orientation="horizontal"`, beside a `FieldLabel` whose `htmlFor` is the box's `id`.
- Put the label and any help text in a `FieldContent`, so the help text sits under the label. Add no margin to the box.
- A box in a `Field` is described by the field's help text and error, with no `aria-describedby` from the app. See [Errors and Validation](../foundations/errors-and-validation.md) for a group that needs at least one box checked.
- Name several related boxes with a `FieldSet` and a `FieldLegend`. See the legend rule on [Field](field.md).
- Put a list of boxes in a `FieldGroup` with `data-slot="checkbox-group"`, which spaces the boxes, and add no `gap` class to it. Choice cards in it sit 12px apart.
- A box that stands for a group takes `checked="indeterminate"` while only some of its options are on.
- A box alone takes an `aria-label` that names what it ticks, such as "Select Dana Reyes".
- Outside a `Field`, put the box and its text inside one [`Label`](label.md), so the whole line is one target.
- A choice card is a `FieldLabel` that wraps a `Field` holding the box and its text.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:6329b78bd235 -->

## Usage

```tsx
import { Field, Checkbox, FieldLabel } from "aperia-ds5"
```

```tsx
<Field orientation="horizontal" className="w-fit">
  <Checkbox id="terms" />
  <FieldLabel htmlFor="terms">Accept terms and conditions</FieldLabel>
</Field>
```

## Examples

### Default

A checkbox with its label, which users can click to toggle it.

```tsx
import { Field, Checkbox, FieldLabel } from "aperia-ds5"

export function CheckboxDemo() {
  return (
    <Field orientation="horizontal" className="w-fit">
      <Checkbox id="terms" />
      <FieldLabel htmlFor="terms">Accept terms and conditions</FieldLabel>
    </Field>
  )
}
```

### Checked

A box that starts checked.

```tsx
import { Field, Checkbox, FieldLabel } from "aperia-ds5"

export function CheckboxChecked() {
  return (
    <Field orientation="horizontal" className="w-fit">
      <Checkbox id="updates" defaultChecked />
      <FieldLabel htmlFor="updates">Product updates</FieldLabel>
    </Field>
  )
}
```

### Disabled

A disabled box, unchecked and checked.

```tsx
import { FieldGroup, Field, Checkbox, FieldLabel } from "aperia-ds5"

export function CheckboxDisabled() {
  return (
    <FieldGroup data-slot="checkbox-group">
      <Field orientation="horizontal" className="w-fit" data-disabled="true">
        <Checkbox id="off" disabled />
        <FieldLabel htmlFor="off">Unchecked</FieldLabel>
      </Field>
      <Field orientation="horizontal" className="w-fit" data-disabled="true">
        <Checkbox id="on" disabled defaultChecked />
        <FieldLabel htmlFor="on">Checked</FieldLabel>
      </Field>
    </FieldGroup>
  )
}
```

### With Description

A line of help text under the label.

```tsx
import {
  Field,
  Checkbox,
  FieldContent,
  FieldLabel,
  FieldDescription,
} from "aperia-ds5"

export function CheckboxWithDescription() {
  return (
    <Field orientation="horizontal" className="w-80">
      <Checkbox id="notify" />
      <FieldContent>
        <FieldLabel htmlFor="notify">Email notifications</FieldLabel>
        <FieldDescription>
          Receive updates about your account activity.
        </FieldDescription>
      </FieldContent>
    </Field>
  )
}
```

### As Choice Cards

A choice card for each option that needs a title and a line of explanation. The whole card is the target.

```tsx
import {
  FieldGroup,
  FieldLabel,
  Field,
  Checkbox,
  FieldContent,
  FieldTitle,
  FieldDescription,
} from "aperia-ds5"

export function CheckboxAsChoiceCards() {
  return (
    <FieldGroup data-slot="checkbox-group" className="w-96">
      {[
        ["in-app", "In-app alerts", "Shown in the notification panel."],
        ["email", "Email alerts", "Sent to the address on your account."],
      ].map(([id, title, text], index) => (
        <FieldLabel key={id} htmlFor={id}>
          <Field orientation="horizontal">
            <Checkbox id={id} defaultChecked={index === 0} />
            <FieldContent>
              <FieldTitle>{title}</FieldTitle>
              <FieldDescription>{text}</FieldDescription>
            </FieldContent>
          </Field>
        </FieldLabel>
      ))}
    </FieldGroup>
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` | `boolean \| "indeterminate"` |  | Whether the box is checked, or `"indeterminate"` for a box that stands for a mixed group of boxes. Pass it with `onCheckedChange`. |
| `defaultChecked` | `boolean \| "indeterminate"` |  | Whether the box starts checked, for a box that keeps its own state. |
| `onCheckedChange` | `(checked: boolean \| 'indeterminate') => void` |  | Called when users check or uncheck the box. |
| `disabled` | `boolean` |  | Stops users from changing the box. |
