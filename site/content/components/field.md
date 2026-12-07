# Field

A field gives a control its name, its help text, and its error, so users know what to enter and what to fix.

## When to use

Use a field when both of these hold:
- A control takes a value or a choice that users set, in a form, a sheet, or a dialog.
- Users need its name from the screen, with a place under it for a line of help or an error.

It fits each input, select, textarea, switch, and checkbox of a form. It also fits a group of related choices, such as the radio buttons for a contact method, under one legend that names the group.

## When not to use

- For a control that the screen around it names, with no help text or error, such as a toolbar's search box, use the control alone with an `aria-label`. See the rule to name every control on [Accessibility](../foundations/accessibility.md).
- For a checkbox or a radio button outside a form, such as a choice in a popover, use a [Label](label.md), which makes the line one tap target.

## Principles

- **Labels sit where users look first.** A text control's label sits above it, and a checkbox's, radio button's, or switch's label sits beside it, so each label reads with its control.
- **Help comes before errors.** Help text and an error sit under the control, help first, so users read the guidance and then the problem.
- **A form reads as one column.** Its fields run in one column, spaced alike, so users move down the form without searching.

## Behavior

### Layout and sizing

- A field is as wide as its container, and its control, help text, and error each take that width.
- A long label, help text, or error wraps inside the field, including a value with no spaces such as a URL.
- A field whose label moves with the room puts its label beside its control once its field group is 448px wide, and above it below that. Outside a field group, it keeps its label above.
- On a touch screen, a row with a switch, a checkbox, or a radio button is at least 36px tall. Its label fills the row, so the whole row is one tap target.

### Interaction

- Selecting a field's label focuses its control, or toggles a checkbox or a switch.
- Tab moves from control to control. A label, help text, and error take no focus. Tab skips a disabled control, except a disabled select or combobox, which Tab still reaches.
- A screen reader reads the label as the control's name and says "invalid" for a control with an error. It reads the help text and the error with the control, help text first, and reads the error as soon as it appears.
- A screen reader hears a field as a group. A group of choices in a field set takes the legend as the group's name, such as "Contact Method".

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| Default | The label over the control | Fill in the control |
| With help text | A muted line under the control | Read it while they fill in the control |
| Invalid | The control's border in red, with the error under the control; the label and help text stay neutral | Fix the value |
| Disabled | The control dimmed, with the label dimmed too | Read the value. |

The field shows an error only while it has a message. An empty message leaves no line, and several different messages show as a list, with a repeated message shown once.

## The app decides

- The words of a field's label, its help text, and its error.
- Whether a field is optional, which its label says with "(Optional)".
- Whether a field has help text, such as a format or a limit, or needs none.
- Whether a label shows, or only a screen reader reads it, such as on a row of line items whose column headings name each control.
- Which fields sit together in a titled section of a form.

## Options

### Orientations

| Orientation | Where the label sits | For |
|---|---|---|
| `vertical` | Above the control | A text field, a select, or a textarea |
| `horizontal` | Beside the control | A switch or a checkbox with its text, such as Portfolio on Hand |
| `responsive` | Beside the control when there is room, above it when there is not | A row of settings in a container of changing width |

### Legend variants

| Variant | What it titles | For |
|---|---|---|
| `legend` | A group in the size of a section's title | A form section's title, such as Portfolio |
| `label` | A group in the size of a field's label | A question over radio buttons or checkboxes, such as Contact Method |

## Choosing an orientation

The rules run in order.

| Rule | Why |
|---|---|
| Use `horizontal` for a switch or a checkbox with its text. | The label is the control's own text, and a row of them reads as a list. |
| Use `responsive` for a row of settings in a field group whose width changes. | The label moves above the control when the group narrows, so nothing is cut. |
| Use `vertical` for every other field. | The label and the control share one column, so a long label does not push the control sideways. |

## Choosing a legend

| Rule | Why |
|---|---|
| Use `legend` for the title of a section that holds several fields. | It reads as a heading, so users scan the form by its sections. |
| Use `label` for a question over radio buttons or checkboxes. | It is the size of any field's label, so the choices read as one field and not as a section. |

## Rules

### Name a group of choices with a legend

Put radio buttons or checkboxes that answer one question in a field set with a legend. A screen reader reads the legend before each choice.

- **Do:** Put Contact Method as the legend over its radio buttons, such as Email and Phone.
- **Don't:** Put a line of text over the choices, so a screen reader hears only Email and Phone.

## Composition

- Space a form's fields as [Spacing and Sizes](../foundations/spacing-and-sizes.md) sets.
- A field is `Field` around `FieldLabel`, the control, `FieldDescription`, and `FieldError`. Set the label's `htmlFor` to the control's `id`, or selecting the label does nothing.
- A switch, a checkbox, or a radio button with help text takes a `FieldContent` that holds the `FieldLabel` and the `FieldDescription`, placed before the control in a `horizontal` field.
- Put the fields of a form in a `FieldGroup`, and add no margin to a field. A `responsive` field needs a `FieldGroup` around it. See [Spacing and Sizes](../foundations/spacing-and-sizes.md).
- A group of choices is a `FieldSet` with a `FieldLegend`. A `FieldSeparator` divides a group of fields, with words such as Or when it has children.
- Mark a field in error with `aria-invalid` on the control, which turns its border red; the label and help text stay neutral. Put `data-invalid` on the `Field` only when its control cannot take `aria-invalid`, so the form still finds the field in error. Put the `FieldError` under the control, with the message as its children, or with a form library's errors as `errors`. See [Errors and Validation](../foundations/errors-and-validation.md).
- A control in a `Field`, such as an `Input` or a `Select`, is described by the field's `FieldDescription` and `FieldError`, help text first, with no `aria-describedby` from the app. One the control sets itself comes first.
- A disabled field takes `disabled` on the control, which dims the field's label too. Its reason is the `FieldDescription`. See [Disabled With a Reason](../foundations/disabled-with-a-reason.md).
- A label that only a screen reader reads takes `sr-only`.
- Write the label, the optional mark, and the help text as [Copy](../foundations/copy.md) says.
- A choice card is a `FieldLabel` that wraps a `Field` holding a radio button, a checkbox, or a switch with its text.
- A form section is a `FieldSet` with a `FieldLegend` and a `FieldGroup`. See [Forms in Sheets](../patterns/forms-in-sheets.md).

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:e0b758508927 -->

## Usage

```tsx
import { Field, FieldLabel, Input } from "aperia-ds5"
```

```tsx
<Field orientation={orientation} className="w-80">
  <FieldLabel htmlFor="email">Email Address</FieldLabel>
  <Input id="email" type="email" placeholder="you@example.com" />
</Field>
```

## Examples

### Default

A label over a control.

```tsx
import { Field, FieldLabel, Input } from "aperia-ds5"

export function FieldDemo() {
  return (
    <Field orientation={orientation} className="w-80">
      <FieldLabel htmlFor="email">Email Address</FieldLabel>
      <Input id="email" type="email" placeholder="you@example.com" />
    </Field>
  )
}
```

### With Description

A line of help text under the control.

```tsx
import { Field, FieldLabel, Input, FieldDescription } from "aperia-ds5"

export function FieldWithDescription() {
  return (
    <Field className="w-80">
      <FieldLabel htmlFor="username">Username</FieldLabel>
      <Input id="username" placeholder="johndoe" />
      <FieldDescription>
        This will be your public display name.
      </FieldDescription>
    </Field>
  )
}
```

### With Error

An error under the control, with the field marked invalid.

```tsx
import { Field, FieldLabel, Input, FieldError } from "aperia-ds5"

export function FieldWithError() {
  return (
    <Field data-invalid className="w-80">
      <FieldLabel htmlFor="pw">Password</FieldLabel>
      <Input id="pw" type="password" aria-invalid />
      <FieldError>Password must be at least 8 characters.</FieldError>
    </Field>
  )
}
```

### Horizontal

The label and the control on one line, as for a switch.

```tsx
import {
  Field,
  FieldContent,
  FieldLabel,
  FieldDescription,
  Switch,
} from "aperia-ds5"

export function FieldHorizontal() {
  return (
    <Field orientation="horizontal" className="w-80">
      <FieldContent>
        <FieldLabel htmlFor="notifications">Notifications</FieldLabel>
        <FieldDescription>Receive email updates.</FieldDescription>
      </FieldContent>
      <Switch id="notifications" defaultChecked />
    </Field>
  )
}
```

### FieldGroup

Fields stacked with the same space between each.

```tsx
import { FieldGroup, Field, FieldLabel, Input } from "aperia-ds5"

export function FieldFieldGroupExample() {
  return (
    <FieldGroup className="w-80">
      <Field>
        <FieldLabel htmlFor="first">First Name</FieldLabel>
        <Input id="first" placeholder="Jane" />
      </Field>
      <Field>
        <FieldLabel htmlFor="last">Last Name</FieldLabel>
        <Input id="last" placeholder="Doe" />
      </Field>
    </FieldGroup>
  )
}
```

### FieldSet

Related fields under one legend.

```tsx
import {
  FieldSet,
  FieldLegend,
  FieldGroup,
  Field,
  Checkbox,
  FieldLabel,
} from "aperia-ds5"

export function FieldFieldSetExample() {
  return (
    <FieldSet className="w-80">
      <FieldLegend>Preferences</FieldLegend>
      <FieldGroup data-slot="checkbox-group">
        <Field orientation="horizontal">
          <Checkbox id="marketing" />
          <FieldLabel htmlFor="marketing">Marketing Emails</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="updates" defaultChecked />
          <FieldLabel htmlFor="updates">Product Updates</FieldLabel>
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}
```

## Props

### Field

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `"vertical" \| "horizontal" \| "responsive"` | `"vertical"` | Stacks the label over the control, or puts them on one line. `responsive` stacks on a narrow container. |

### FieldLegend

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"legend" \| "label"` | `"legend"` | `legend` titles the group. `label` is a smaller title, the size of a field's label. |

### FieldError

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `errors` | `Array<{ message?: string } \| undefined>` |  | Error objects from a form library. The field shows each distinct message. Children replace them. |
