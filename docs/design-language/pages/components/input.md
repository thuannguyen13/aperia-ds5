# Input

An input lets users type one line of text, such as a name, an email address, or a code.

## When to use

Use an input when all of these hold:
- Users type the value, instead of picking it from a list.
- The value is one line, such as a word, a number, or a short phrase.
- The app cannot list the possible values ahead of time, or there are too many to list.

It fits a name, an email address, a phone number, an acronym, a merchant ID, and a count of days.

## When not to use

- For text that runs past one line or needs line breaks, such as a note or a reason, use a [Textarea](textarea.md).
- For a dollar amount, which adds the $ and the commas as users type, use a [Money Input](money-input.md).
- For a date, which users pick from a calendar that disables the days outside a range, use a
  [Date Picker](date-picker.md).
- For a one-time code, which takes one character in each slot, use an [Input OTP](input-otp.md).
- For a file from the device, which the app uploads and lists, use a [File Picker](file-picker.md).
- For a value from a list the app already knows, use a [Select](select.md) or, for a long list users search, a
  [Combobox](combobox.md).
- For a search over a list, which sits on the list's toolbar and filters at once, use the
  [List Toolbar](list-toolbar.md).
- For a line of text with an icon, a unit, or a button inside its border, use an [Input Group](input-group.md).

## Behavior

### Layout and sizing

- An input is as wide as its container, so the app sets a narrower width for a short value. A value longer than the
  box scrolls inside it, and the box never grows.
- Its text is 16px on a touch screen, so a phone or a tablet does not zoom when it takes focus, and 14px with a mouse at every width.
- On a touch screen, an input is 36px tall. With a mouse, it is 32px.

### Interaction

- Tab skips a disabled input and reaches a read-only one, which users can select but not change.
- An input with a length limit stops taking characters at the limit.
- A screen reader reads the input's label as its name, and says "invalid" while it has an error.
- The type decides the keyboard a phone shows and what the input accepts, as Options says.

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| Empty | The placeholder, in muted text | Type |
| Filled | The value | Edit it |
| Focused | A ring around the box | Type, or tab on |
| Invalid | A red border, with the error under the input in its field | Fix the value |
| Disabled | The value, dimmed | Read it. The input takes no focus. |

## The app decides

- The words of the placeholder, which is an example or a format.
- Whether the input has a length limit, and what it is.
- How wide a short value's input is, such as a code or a count of days.
- Which keyboard a numeric value brings up, such as `numeric` for a whole number.
- Whether the input takes focus as its sheet or dialog opens.

## Options

### Types

| Type | What it does | For |
|---|---|---|
| `text` | Takes any characters | A name, a title, or a code |
| `email` | Shows the keyboard with @ on a phone | An email address |
| `tel` | Shows the dial pad on a phone and takes any characters | A phone number |
| `url` | Shows the keyboard with / and .com on a phone | A website |
| `password` | Hides the characters | A password |
| `search` | Shows a Search key on a phone | A query typed to find something |
| `number` | Takes only digits, e, +, and -, steps with the arrow keys, and changes its value on scroll while it has focus | A quantity stepped up and down |
| `file` | Opens the device's file picker | A file chosen in a plain form |

## Choosing a type

The rules run in order.

| Rule | Why |
|---|---|
| Use `email` for an email address. | A phone shows the keyboard with @. |
| Use `tel` for a phone number. | A phone shows the dial pad, and a number typed with spaces or a + is accepted. |
| Use `url` for a website. | A phone shows the keyboard with / and .com. |
| Use `password` for a password. | The characters stay hidden from anyone looking at the screen. |
| Use `search` for a query typed outside a list toolbar. | A phone shows a Search key, and a screen reader announces a search box. |
| Use `text` for every other value, with `inputMode` for digits. | `inputMode` brings up a number pad and keeps the value as typed. |

## Rules

### Type digits as text with an input mode

Take a whole number, an ID, or a code as text that brings up the number keys. Take a figure with decimals as text that
brings up the number keys with a decimal point. A `number` input takes the letter e and changes
its value when users scroll over it while it has focus. It hands the app a number, so `02134` reads as 2134.

- **Do:** Take a ZIP code of `02134` as text that brings up the number keys.
- **Don't:** Take a ZIP code in a `number` input, which reads it as the number 2134.

## Composition

- Put an input in a [`Field`](field.md), with a `FieldLabel`. A placeholder shows an example or a format, never the
  label. See [Copy](../foundations/copy.md).
- An input with no label in view, such as one on a table row, takes an `aria-label`. See
  [Accessibility](../foundations/accessibility.md).
- Give an input the same `maxLength` as its schema's limit, so it stops at the limit. See the rule on preventing errors
  on [Errors and Validation](../foundations/errors-and-validation.md).
- Mark an input in error with `aria-invalid`, never with a red class. The `Field` around it turns its label red from
  the same attribute.
- Set the width of a short value's input as a class, such as `w-32`. See [Spacing and Sizes](../foundations/spacing-and-sizes.md)
  for the rule that a control keeps its height.
- Set a figure in tabular numbers where an input holds a count. See [Money and Numbers](../foundations/money-and-numbers.md).
- Take a dollar amount with `MoneyInput` and a date with `DatePicker`, never with a `number` or `date` input.
- Text that brings up the number keys takes `inputMode="numeric"`, and text with decimals takes `inputMode="decimal"`.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:51c0ea89f0f5 -->

## Usage

```tsx
import { Input } from "aperia-ds5"
```

```tsx
<Input aria-label="Name" type="text" placeholder="Type something..." />
```

## Examples

### Default

One line of text.

```tsx
import { Input } from "aperia-ds5"

export function InputDemo() {
  return <Input aria-label="Name" type="text" placeholder="Type something..." />
}
```

### Types

The text, email, and password types.

```tsx
import { Input } from "aperia-ds5"

export function InputTypes() {
  return (
    <div className="flex w-64 flex-col gap-2">
      <Input aria-label="Name" type="text" placeholder="Jane Doe" />
      <Input aria-label="Email" type="email" placeholder="you@example.com" />
      <Input
        aria-label="Password"
        type="password"
        placeholder="Enter password"
      />
    </div>
  )
}
```

### With Value

A field that starts with text.

```tsx
import { Input } from "aperia-ds5"

export function InputWithValue() {
  return <Input aria-label="Name" defaultValue="Pre-filled value" />
}
```

### Disabled

A field that users cannot change.

```tsx
import { Input } from "aperia-ds5"

export function InputDisabled() {
  return <Input aria-label="Name" disabled defaultValue="Disabled value" />
}
```

### Invalid

A field with an error.

```tsx
import { Input } from "aperia-ds5"

export function InputInvalid() {
  return <Input aria-label="Name" aria-invalid defaultValue="Bad input" />
}
```

### File

A field that picks a file.

```tsx
import { Input } from "aperia-ds5"

export function InputFile() {
  return <Input aria-label="File" type="file" />
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `string` | `"text"` | The kind of text the field takes, such as `email` or `password`. |
| `value` | `string` |  | The text, for a field the app controls. Pass it with `onChange`. |
| `defaultValue` | `string` |  | The text at the start, for a field that keeps its own state. |
| `onChange` | `(event: ChangeEvent<HTMLInputElement>) => void` |  | Called as users type. |
| `placeholder` | `string` |  | A hint of the format, shown while the field is empty. It is never the field's label. |
| `disabled` | `boolean` |  | Stops users from typing in the field. |
| `aria-invalid` | `boolean` |  | Marks the field as having an error. |
