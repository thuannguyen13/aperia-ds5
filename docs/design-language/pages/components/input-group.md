# Input Group

An input group keeps what goes with a typed value, such as a unit, an icon, or a button, inside one border, so users
read them as one field.

## When to use

Use an input group when both of these hold:
- Users type the value, on one line or on several.
- Something goes with the value, such as a unit, an icon, a button, or a title, and either stays in view while users
  type or acts on the value.

It fits a search with its icon, a rate with its %, a secret with a Show button, and a message box with a Send button.

## When not to use

- For a value with nothing beside it, use an [Input](input.md) or a [Textarea](textarea.md). A name for the whole
  field, such as Commission, is the field's label above it, not an addon.
- For a dollar amount, which adds the $ and the commas as users type, use a [Money Input](money-input.md). A $ in an
  addon only shows the sign.
- For a search over a list, which sits on the list's toolbar and filters at once, use the
  [List Toolbar](list-toolbar.md).
- For a value users pick from records they search, such as a prospect, use a [Combobox](combobox.md). A group holds
  text users type.
- For an action on the whole form or record, such as Save, use a [Button](button.md) in the form's footer. A button in a
  group acts only on its value.

## Principles

- **A prefix or a unit stays in view.** It stays while users type, so nobody types the $ or the % themselves.
- **What describes the value comes first, and what acts on it comes last.** An icon or a prefix sits at the start, and a unit or a button that acts on the value sits at the end.

## Behavior

### Layout and sizing

- A group spans its container, so the app sets a narrower width for a short value, such as a percent. The control takes
  the width the addons leave, and a longer value scrolls inside it.
- A group with several lines of text starts as tall as its text box and grows as users type, until the text is 240px tall
  at every width. Past that the text scrolls inside the group, and a title above it or buttons under it stay in view.
- Its text takes an input's size, by the text-size sentence on [Input](input.md).
- On a touch screen, the group is 36px tall and takes taps 2px past its border, 40px in all, and a button in it keeps its size and takes taps on an area at least 40px wide and tall. With a mouse, the group is 32px.
- On a touch screen, a tap 1px outside the field's border still lands in its input. With a mouse, a click there does not.

### Interaction

- A click on an addon's icon or text puts the cursor in the control. A click on a button in an addon runs the button and
  leaves the cursor where it was.
- Tab moves from the control to a button after it, and on from there. A button in a group does not submit its form
  unless the app sets it to.
- A screen reader reads the control by its label. It announces the group and each addon as a group with no name of its
  own.
- Tab skips a group's disabled control. It stops on a read-only control, whose text users can select but not change.
- In a text box, Enter adds a line and leaves the form unsubmitted.

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| Empty | The placeholder, in muted text, between the addons | Type |
| Focused | A ring around the whole group | Type, or Tab to a button |
| Invalid | A red border around the whole group, with the error under it in its field | Fix the value |
| Disabled | The group gray, with its text dimmed | Read it. The control takes no focus. |

A button that is disabled while the control is not leaves the group as it is, and users can still type.

## The app decides

- Which addon the field has, such as an icon, a prefix, a unit, a button, or a title.
- What a button in the group does, and the words that name it.
- How wide the group of a short value is, such as a percent or a count of days.
- Which keyboard a figure brings up on a phone, such as `decimal` for a rate.
- Whether the group has a label in view, or a name for a screen reader alone.

## Options

### Alignments

| Alignment | Where it sits | For |
|---|---|---|
| `inline-start` | Before the text, inside the border | An icon or a prefix, such as a search icon or + |
| `inline-end` | After the text, inside the border | A unit or a button that acts on the value, such as % or Show |
| `block-start` | Above the text of a text box, inside the border | A title for the box, such as Note |
| `block-end` | Under the text of a text box, inside the border | Buttons for the box, such as Send |

### Button sizes

| Size | Height | For |
|---|---|---|
| `xs` | 24px · touch 24px (taps 40px) | A button with a text label in a one-line group, such as Copy |
| `icon-xs` | 24px · touch 24px (taps 40px) | An icon button in a one-line group, such as Show |
| `sm` | 32px · touch 32px (taps 40px) | A button with a text label under a text box, such as Send |
| `icon-sm` | 32px · touch 32px (taps 40px) | An icon button under a text box, such as Attach |

## Choosing an alignment

The rules run in order.

| Rule | Why |
|---|---|
| Use `block-start` for a title above a text box, and `block-end` for its buttons. | A text box has several lines, so a title or a button beside the text would crowd it. |
| Use `inline-end` for a button that acts on the value. | The button sits where the value ends, so users reach it after typing. |
| Use `inline-end` for a unit that follows the number, such as %. | The unit reads after the figure it measures. |
| Use `inline-start` for an icon and for a symbol that comes before the figure, such as + or $. | Users read the symbol before the figure, and the icon names the group's job, such as Search. |

## Choosing a button size

| Rule | Why |
|---|---|
| Use `xs` or `icon-xs` for a button in a one-line group. | A 24px button leaves room inside the group's 32px (36px on a touch screen), so the button never touches the border. |
| Use `sm` or `icon-sm` for a button under a text box. | The button has a row of its own under the text, so it takes the height of a button outside a group. |

## Composition

- A group is `InputGroup` holding `InputGroupInput`, or `InputGroupTextarea` for several lines, and an `InputGroupAddon`
  for each addon. An addon holds `InputGroupText` for a prefix or a unit, an icon, or an `InputGroupButton`.
- A button in the group is an `InputGroupButton`, never a [`Button`](button.md), so it fits inside the border. It is a
  `ghost` button, and takes `variant="outline"` or `"default"` for a Send under a text box. An icon button takes an
  `aria-label` with its action. A button that sends the form takes `type="submit"`.
- A labeled group sits in a [`Field`](field.md), with the `FieldLabel`'s `htmlFor` set to the control's `id`. A group
  with no label in view takes an `aria-label` on its control. See [Accessibility](../foundations/accessibility.md).
- An error is `aria-invalid` on the control, which reddens the whole group, with a `FieldError` under it. See
  [Errors and Validation](../foundations/errors-and-validation.md) for when the form shows it.
- A figure takes `inputMode` and stays text, as the rule on [Input](input.md) says, with `tabular-nums` where it is a
  count.
- A group takes its width as a class, such as `w-24`.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:6f379fe8d1c7 -->

## Usage

```tsx
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupInput,
} from "aperia-ds5"
```

```tsx
<InputGroup className="w-64">
  <InputGroupAddon align="inline-start">
    <InputGroupText>
      <Search />
    </InputGroupText>
  </InputGroupAddon>
  <InputGroupInput aria-label="Search" placeholder="Search..." />
</InputGroup>
```

## Examples

### With Leading Icon

An icon before the text.

```tsx
import { Search } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupInput,
} from "aperia-ds5"

export function InputGroupWithLeadingIcon() {
  return (
    <InputGroup className="w-64">
      <InputGroupAddon align="inline-start">
        <InputGroupText>
          <Search />
        </InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Search" placeholder="Search..." />
    </InputGroup>
  )
}
```

### With Leading Text

Fixed text before the input.

```tsx
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupInput,
} from "aperia-ds5"

export function InputGroupWithLeadingText() {
  return (
    <InputGroup className="w-64">
      <InputGroupAddon align="inline-start">
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Website" placeholder="example.com" />
    </InputGroup>
  )
}
```

### With Trailing Button

A button after the input.

```tsx
import { Mail } from "lucide-react"
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupButton,
} from "aperia-ds5"

export function InputGroupWithTrailingButton() {
  return (
    <InputGroup className="w-64">
      <InputGroupInput
        aria-label="Email"
        placeholder="Enter email"
        type="email"
      />
      <InputGroupAddon align="inline-end">
        <InputGroupButton aria-label="Send">
          <Mail />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}
```

### With Both Addons

Text on both sides.

```tsx
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupInput,
} from "aperia-ds5"

export function InputGroupWithBothAddons() {
  return (
    <InputGroup className="w-72">
      <InputGroupAddon align="inline-start">
        <InputGroupText>$</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput
        aria-label="Amount"
        placeholder="0.00"
        inputMode="decimal"
      />
      <InputGroupAddon align="inline-end">
        <InputGroupText>USD</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  )
}
```

### With Textarea

A title above several lines of text.

```tsx
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "aperia-ds5"

export function InputGroupWithTextarea() {
  return (
    <InputGroup className="w-72">
      <InputGroupAddon align="block-start">
        <InputGroupText>Note</InputGroupText>
      </InputGroupAddon>
      <InputGroupTextarea
        aria-label="Note"
        placeholder="Write something..."
        rows={3}
      />
    </InputGroup>
  )
}
```

## Props

### InputGroupAddon

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"inline-start" \| "inline-end" \| "block-start" \| "block-end"` | `"inline-start"` | Where the addon sits: beside the input at its start or end, or above or below it. |
