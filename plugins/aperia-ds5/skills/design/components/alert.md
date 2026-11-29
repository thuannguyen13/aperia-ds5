# Alert

An alert is a message inside a page, a section, or a form, with an icon, a title, a description, and an action.

## When to use

- A state that holds until it ends, such as a closed record, out-of-date figures, or a service that is down.
- A refusal that belongs to a whole form or section, not to one field.
- A control that saves on change and is refused, such as a switch in a grid. An alert above the grid names the row.

## When not to use

- For confirming an action that just finished, such as "Note added.", use a [Toast](sonner.md). See [Saving and Feedback](../foundations/saving-and-feedback.md).
- For one field with a wrong value, use the message under the field. See [Field](field.md) and [Errors and Validation](../foundations/errors-and-validation.md).
- For a decision people must make before going on, use an [Alert Dialog](alert-dialog.md).
- For a record a role may read but never change, show it without Edit or Delete. See [Disabled With a Reason](../foundations/disabled-with-a-reason.md).

## Principles

- An alert sits inside the page, next to the content it is about, and runs the full width of its container.
- An alert reads icon, title, then description, with its one action at the top right.
- An alert about the whole page is a section of its own above the page's content. On a list page, it sits between the page header and the list toolbar.
- An alert is information, a warning, or an error, and each has its own icon. A warning's color is the app's own.
- An alert people read once can have a close button, and it stays closed until its message changes.

## The app decides

- Which states get an alert.
- Which color pair marks a warning. See [Status](../patterns/status.md).
- Whether an alert carries a description or an action.

## Options

### Variants

| Variant | Emphasis | For |
|---|---|---|
| `default` | Neutral | Information, such as a closed record, or a warning in the app's color pair |
| `destructive` | Red text | Something that is broken, such as an outage or a failed save |

## Choosing a variant

| Rule | Why |
|---|---|
| Use `destructive` only for something that is broken, such as an outage. | People trust the error color. |
| Use `default` for information and for a warning. | A neutral alert reads as a note, and the warning's color pair marks the risk. |

## Rules

### 1. Make an error the destructive variant

The variant colors the icon, the title, and the description together. A red class on `default` leaves part of the alert in the body color.

- **Do:** Show a failed import as `destructive`, with a Retry action.
- **Don't:** Add a red class to a default alert.

### 2. Put the action in the alert's action slot

The action sits at the top right, where people look for it, and never moves with the text.

- **Do:** Put Retry at the alert's top right.
- **Don't:** Put a button, or a link that acts, inside the description.

### 3. Show one alert about the page, under the page header

A page shows one alert about the whole page, so people read it before they start working. When two apply, show the one that stops the most work. An error comes before a warning, and a warning before information.

- **Do:** Show only the outage when a record is closed and the file service is down.
- **Don't:** Stack two alerts, or put one in the pane header, above the page header, or inside a card.

### 4. Match the type to how much it stops

Use information for a limit on changes, such as a closed record. Use a warning for a risk to what the page shows, such as figures that are out of date. Use an error only for something that is broken, such as an outage, so people trust the error color.

- **Do:** Show a closed opportunity as information.
- **Don't:** Show a closed opportunity in the error type.

### 5. Keep a lasting state's alert open

When a state lasts, such as an outage, keep its alert until the state ends. People who close it forget why the page behaves as it does.

- **Don't:** Add a close button to the alert of a closed record.

## Composition

- An alert is `Alert`, a Lucide icon, `AlertTitle`, `AlertDescription`, and `AlertAction`. The icon comes first.
- An alert about the whole page is a direct child of `AppContent`, between `PageHeader` and the content.
- Information is `default` with `InfoIcon`. An error is `destructive` with `CircleAlertIcon`. A warning is `default` with `TriangleAlertIcon` and the app's own status pair through `className`, never raw colors.

```tsx
<Alert className="bg-status-amber text-status-amber-foreground">
  <TriangleAlertIcon />
  <AlertTitle>Figures Out of Date</AlertTitle>
  <AlertDescription>Volume figures are from 11/22/2026.</AlertDescription>
</Alert>
```

- An alert that shows when the page opens takes `role="status"`, so a screen reader reads it with the page. One that appears while people work keeps the default `role="alert"`, which a screen reader announces at once.
- The action is a [`Button`](button.md) with `variant="outline"` and `size="sm"` inside `AlertAction`. A close button goes there too, as the icon button of `Button` with the tooltip "Close".

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:7e3167cf801d -->

## Usage

```tsx
import { Alert, AlertTitle, AlertDescription } from "aperia-ds5"
```

```tsx
<Alert>
  <Terminal />
  <AlertTitle>Heads up!</AlertTitle>
  <AlertDescription>
    You can add components and dependencies to your app using the CLI.
  </AlertDescription>
</Alert>
```

## Examples

### Default

An alert with an icon, a title, and a description.

```tsx
import { Terminal } from "lucide-react"
import { Alert, AlertTitle, AlertDescription } from "aperia-ds5"

export function AlertDemo() {
  return (
    <Alert>
      <Terminal />
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
        You can add components and dependencies to your app using the CLI.
      </AlertDescription>
    </Alert>
  )
}
```

### Destructive

An error, such as a failed save or an expired session.

```tsx
import { CircleAlert } from "lucide-react"
import { Alert, AlertTitle, AlertDescription } from "aperia-ds5"

export function AlertDestructive() {
  return (
    <Alert variant="destructive">
      <CircleAlert />
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>
        Your session has expired. Please log in again.
      </AlertDescription>
    </Alert>
  )
}
```

### With Action

An alert with a button that acts on its message.

```tsx
import { Terminal } from "lucide-react"
import {
  Alert,
  AlertTitle,
  AlertDescription,
  AlertAction,
  Button,
} from "aperia-ds5"

export function AlertWithAction() {
  return (
    <Alert>
      <Terminal />
      <AlertTitle>Update available</AlertTitle>
      <AlertDescription>
        A new version of the application is ready to install.
      </AlertDescription>
      <AlertAction>
        <Button variant="outline" size="sm">
          Update
        </Button>
      </AlertAction>
    </Alert>
  )
}
```

### Title Only

An alert with a title and nothing else.

```tsx
import { Alert, AlertTitle } from "aperia-ds5"

export function AlertTitleOnly() {
  return (
    <Alert>
      <AlertTitle>Note</AlertTitle>
    </Alert>
  )
}
```

### No Icon

An alert with no icon.

```tsx
import { Alert, AlertTitle, AlertDescription } from "aperia-ds5"

export function AlertNoIcon() {
  return (
    <Alert>
      <AlertTitle>No icon</AlertTitle>
      <AlertDescription>
        An alert without a leading icon — just text.
      </AlertDescription>
    </Alert>
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive"` | `"default"` | The type of alert. `destructive` is for an error. |
