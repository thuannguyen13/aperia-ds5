# Switch

A switch lets people turn a setting on or off and see at a glance whether it is on.

## When to use

Use a switch when both of these hold:
- The setting has two states, on and off, and the switch shows which one it is in now.
- The change takes effect as the switch flips, with no Save after it. This is Aperia's convention for a setting, because
  a change with no button to press has to be real the moment it shows. See
  [Saving and Feedback](../foundations/saving-and-feedback.md).

It fits a notification for each event and channel in a grid, and a filter on a list toolbar, such as Active Only. It
also fits a source that people turn on or off in a panel, and a chart's Show Grid.

## When not to use

- For a yes or no that is saved with a form, use a [Checkbox](checkbox.md). A form waits for its Save, so a switch in
  it would show a change as made before it is saved.
- For one value from a list of options, use a [Select](select.md), or a [Radio Group](radio-group.md) when every option
  stays in view. A switch has exactly two states and no other value.
- For a tool that stays on in a toolbar, such as Bold, use a [Toggle](toggle.md). A toggle is a button that shows it is
  on by being pressed, and a switch is a track beside its label.
- For a pick between named views, such as Board and Table, use a [Toggle Group](toggle-group.md).
- For a setting inside a menu, such as a column a table shows, use a [Dropdown Menu](dropdown-menu.md) with a checkbox
  item. The menu shows the state with a check, so a switch inside an item adds a second control.

## Principles

- A switch that is on shows in the primary color in every app, never a status color. See the status-color rule on
  [Status](../patterns/status.md).
- In a grid, each switch has a word for its state beside it, such as Yes or No, so color is not the only sign of
  the state. See the color rule on [Accessibility](../foundations/accessibility.md).

## Behavior

### Layout and sizing

- A switch is a fixed size. It does not stretch with its row, and its label and help text take the row's width.
- When a label wraps to several lines, the switch stays level with the first line only if the label sits in the field's
  content part with its help text. Otherwise it sits level with the middle of the lines.
- A click or a tap lands on a switch from a little past its edge, on every side.

### Interaction

- A click on the switch or on its label flips it. Space or Enter flips it while it has focus.
- A click on help text beside the label does nothing.
- Tab moves to each switch in turn and skips a disabled one.
- A screen reader hears a switch with its label and whether it is on or off.

### States and feedback

| State | What people see | What people can do |
|---|---|---|
| Off | The thumb at the start of the track | Turn it on |
| On | The thumb at the end of the track, filled with the primary color | Turn it off |
| Disabled | The switch dimmed | Read it. Tab skips it. See [Disabled With a Reason](../foundations/disabled-with-a-reason.md) for one that gives its reason. |

## The app decides

- Which state a switch starts in.
- Whether a setting has a line under its label that says what it does.
- Whether a switch is disabled while its change saves, or for a reason.
- Whether a switch in a grid shows Yes and No or other words.
- The words of each label.

## Options

### Sizes

| Size | Height | For |
|---|---|---|
| `default` | 18 | A setting in a form, a card, a sheet, or a toolbar |
| `sm` | 14 | A setting in a table cell, with its Yes or No beside it |

## Choosing a size

| Rule | Why |
|---|---|
| Use `default` for a setting outside a grid. | It is the size every such setting uses, so the switches match from screen to screen. |
| Use `sm` for a setting in a table cell. | The small switch keeps the row short, and its word beside it carries the state. |

## Choosing a layout

The rules run in order.

| Rule | Why |
|---|---|
| Use the switch before its label for a filter on a list toolbar. | The list toolbar builds its switch filters this way, so every list's filter looks the same. |
| Use a row with the label and its help text at the start and the switch at the end for a setting in a form, a card, or a sheet. | A column of rows lines the switches up at one edge, so people scan them. |
| Use the switch with its word in a table cell for a setting in a grid. | The word shows the state without the color. |

## Composition

- A setting row is a [`Field`](field.md) with `orientation="horizontal"`. Put a `FieldContent` with the `FieldLabel`
  and a `FieldDescription` first, then the `Switch`. Add no margin or `ml-auto` to the switch.
- A filter on a list toolbar is a field of the `boolean` type in [`ListToolbar`](list-toolbar.md), which builds the
  switch with its label.
- A switch in a grid is a `Switch` with `size="sm"` in a [`Table`](table.md) cell, inside a [`Label`](label.md) with
  its Yes or No. Name it by its row and its column. See the naming rule on Table.
- A switch that cannot be changed says why in a [`ReasonTooltip`](reason-tooltip.md). See
  [Disabled With a Reason](../foundations/disabled-with-a-reason.md).
- A switch that saves on change takes `disabled` while the save runs, and returns to its saved value when the save is
  refused. See [Errors and Validation](../foundations/errors-and-validation.md).
- Add no color class to a switch. The primary color is the on color in every app.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:8c39fa43199f -->

## Usage

```tsx
import { Field, FieldLabel, Switch } from "aperia-ds5"
```

```tsx
<Field orientation="horizontal" className="w-64">
  <FieldLabel htmlFor="mode">Airplane Mode</FieldLabel>
  <Switch id="mode" />
</Field>
```

## Examples

### Default

A switch with its label, which people can click to toggle it.

```tsx
import { Field, FieldLabel, Switch } from "aperia-ds5"

export function SwitchDemo() {
  return (
    <Field orientation="horizontal" className="w-64">
      <FieldLabel htmlFor="mode">Airplane Mode</FieldLabel>
      <Switch id="mode" />
    </Field>
  )
}
```

### Checked

A switch that starts on.

```tsx
import { Field, FieldLabel, Switch } from "aperia-ds5"

export function SwitchChecked() {
  return (
    <Field orientation="horizontal" className="w-64">
      <FieldLabel htmlFor="sync">Sync automatically</FieldLabel>
      <Switch id="sync" defaultChecked />
    </Field>
  )
}
```

### Disabled

A disabled switch, off and on.

```tsx
import { Field, FieldLabel, Switch } from "aperia-ds5"

export function SwitchDisabled() {
  return (
    <div className="flex w-64 flex-col gap-3">
      <Field orientation="horizontal" data-disabled="true">
        <FieldLabel htmlFor="off">Off</FieldLabel>
        <Switch id="off" disabled />
      </Field>
      <Field orientation="horizontal" data-disabled="true">
        <FieldLabel htmlFor="on">On</FieldLabel>
        <Switch id="on" disabled defaultChecked />
      </Field>
    </div>
  )
}
```

### Sizes

The two sizes.

```tsx
import { Field, FieldLabel, Switch } from "aperia-ds5"

export function SwitchSizes() {
  return (
    <div className="flex w-64 flex-col gap-3">
      <Field orientation="horizontal">
        <FieldLabel htmlFor="small">Small</FieldLabel>
        <Switch id="small" size="sm" defaultChecked />
      </Field>
      <Field orientation="horizontal">
        <FieldLabel htmlFor="default">Default</FieldLabel>
        <Switch id="default" size="default" defaultChecked />
      </Field>
    </div>
  )
}
```

### With Description

A title with a line of help text, and the switch at the end.

```tsx
import {
  Field,
  FieldContent,
  FieldLabel,
  FieldDescription,
  Switch,
} from "aperia-ds5"

export function SwitchWithDescription() {
  return (
    <Field orientation="horizontal" className="w-80">
      <FieldContent>
        <FieldLabel htmlFor="notifications">Notifications</FieldLabel>
        <FieldDescription>Receive updates about your account.</FieldDescription>
      </FieldContent>
      <Switch id="notifications" />
    </Field>
  )
}
```

### In a Table

Each switch is named by its row and its column, so a screen reader hears more than "Email, switch".

```tsx
import { useState } from "react"
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  Label,
  Switch,
} from "aperia-ds5"

const EVENTS = [
  "Task due today",
  "Deal changed stage",
  "Prospect assigned to me",
]

const CHANNELS = ["In App", "Email"]

function InTableSwitch({
  label,
  defaultChecked,
}: {
  label: string
  defaultChecked: boolean
}) {
  const [checked, setChecked] = useState(defaultChecked)
  return (
    <Label>
      <Switch
        size="sm"
        checked={checked}
        onCheckedChange={setChecked}
        aria-label={label}
      />
      {checked ? "Yes" : "No"}
    </Label>
  )
}

export function SwitchInATable() {
  return (
    <Table className="max-w-md">
      <TableHeader>
        <TableRow>
          <TableHead>Event</TableHead>
          {CHANNELS.map((channel) => (
            <TableHead key={channel}>{channel}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {EVENTS.map((event, row) => (
          <TableRow key={event}>
            <TableCell>{event}</TableCell>
            {CHANNELS.map((channel, column) => (
              <TableCell key={channel}>
                <InTableSwitch
                  label={`${event}, ${channel}`}
                  defaultChecked={(row + column) % 2 === 0}
                />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"sm" \| "default"` | `"default"` | The switch's size. |
| `checked` | `boolean` |  | Whether the switch is on, for a switch the app controls. Pass it with `onCheckedChange`. |
| `defaultChecked` | `boolean` |  | Whether the switch starts on, for a switch that keeps its own state. |
| `onCheckedChange` | `(checked: boolean) => void` |  | Called when people turn the switch on or off. |
| `disabled` | `boolean` |  | Stops people from changing the switch. |
