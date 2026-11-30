# Alert

An alert tells users about something that affects the page or form they are working in, and gives them a next step when there is one.

## When to use

Use an alert when all of these hold:
- The message is about the whole page, a section, or a form, not about one field.
- The message holds until the situation ends or users fix it, so it stays in the page instead of closing on its own.
- Users need it in view while they work, beside the content it is about.

It fits a state that holds, such as a closed record, out-of-date figures, or a service that is down. It also fits the
refusal of a whole form or section. When a control that saves on change is refused, such as a switch in a grid, an
alert above the grid names the row.

## When not to use

- For the result of an action that just finished, such as "Note added.", use a [Toast](sonner.md). A toast closes on
  its own and leaves the page as it was. An alert stays in the page until the situation ends. For an error that
  nothing on screen holds, such as a background job that failed, use a toast that stays until it is closed. See
  [Saving and Feedback](../foundations/saving-and-feedback.md).
- For one field with a wrong value, use the message under the field. See [Field](field.md) and
  [Errors and Validation](../foundations/errors-and-validation.md).
- For a decision users must make before they go on, use an [Alert Dialog](alert-dialog.md). An alert asks for nothing
  before users continue, and it blocks nothing.
- For a record's state in a word or two, such as Closed or Overdue, use a [Badge](badge.md). An alert explains and can
  offer an action.
- For a record a role may read but never change, show it without Edit or Delete. See
  [Disabled With a Reason](../foundations/disabled-with-a-reason.md).

## Principles

- **An alert sits with what it is about.** It sits inside the page, next to the content it concerns, so users connect
  the message to its cause.
- **Each kind has its own icon.** Information, a warning, and an error each have their own icon, so users tell them
  apart without relying on color.
- **A lasting state stays; a one-time notice can go.** An alert about a state that lasts has no close button. A notice
  users read once can be closed, and stays closed until its message changes, so it does not return on every visit.

## Behavior

- An alert spans the full width of its container and grows with its text. A long value with no spaces, such as a URL,
  wraps inside it, also on a phone.
- The title and the description wrap before the action, so the text stays clear of it.
- A destructive alert colors only its icon in the error color. Its title and description keep the text colors of a
  default alert.
- A button in an alert's action keeps its own colors in every variant.
- An alert has the alert role by default, so a screen reader announces it as soon as it appears. An alert set to the
  status role is read politely, which suits one that is there when the page opens.
- An alert takes no focus when it appears and is not a stop for the keyboard. A button or link inside it is one.
- An alert does not close on its own and has no close button of its own. The app adds one.

## The app decides

- Which color pair marks a warning. See [Status](../patterns/status.md).
- Whether an alert has a description or a title alone, and whether it has an action.
- Whether users can close an alert, and what keeps it closed.
- The wording of each title and description. See [Message Templates](../foundations/copy-templates.md).

## Options

### Variants

| Variant | Emphasis | For |
|---|---|---|
| `default` | Neutral | Information, such as a closed record, and a warning in the app's color pair |
| `destructive` | Red icon | Something that is broken, such as an outage or a failed save |

## Choosing a type

| Rule | Why |
|---|---|
| Use `default` with `InfoIcon` for a limit on what users can do, such as a closed record. | A neutral alert reads as a note. |
| Use `default` with `TriangleAlertIcon` and the app's warning pair for a risk to what the page shows, such as figures that are out of date. | The pair marks the risk without the error color. |
| Use `destructive` with `CircleAlertIcon` only for something that is broken, such as an outage or a refused form. | Users trust the error color when it is rare. |

## Rules

### Make an error the destructive variant

The variant colors the icon in the app's error color, and the title and the description stay neutral. A raw red class on
`default` does not follow that color, or Dark mode.

- **Do:** Show an error as `destructive`, such as a failed import with a Try Again action.
- **Don't:** Add a red class to a default alert.

### Put the action in the alert's action slot

The action sits at the top right, where users look for it, and the text wraps before it. An action inside the text
moves with it.

- **Do:** Put the one action at the alert's top right, such as Try Again.
- **Don't:** Put a button, or a link that acts, inside the description, such as a Try Again button.

### Show one alert about the page, under the page header

A page shows one alert about the whole page, so users read it before they start working. When two apply, show the one
that stops the most work. An error comes before a warning, and a warning before information.

- **Do:** Show only the outage when a record is closed and the file service is down.
- **Don't:** Stack two alerts, or put one in the pane header or above the page header.

## Composition

- An alert is `Alert`, a Lucide icon, `AlertTitle`, `AlertDescription`, and `AlertAction`. The icon comes first.
- An alert about the whole page is a direct child of `AppContent`, between `PageHeader` and the content. On a list
  page, it sits between the page header and the list toolbar. An alert about a section sits in that section.
- A warning is `default` with `TriangleAlertIcon`, the app's pale warning fill on the `Alert` and its warning color on
  the icon only, through `className`, never raw colors. The title and the description stay neutral, so they take no
  color class.

```tsx
<Alert className="bg-status-amber">
  <TriangleAlertIcon className="text-status-amber-foreground" />
  <AlertTitle>Figures Out of Date</AlertTitle>
  <AlertDescription>Volume figures are from 11/22/2026.</AlertDescription>
</Alert>
```

- An alert that shows when the page opens takes `role="status"`. One that appears while users work keeps the default
  `role="alert"`.
- The action is a [`Button`](button.md) with `variant="outline"` and `size="sm"` inside `AlertAction`. A close button
  goes there too, as the icon button of `Button` with the tooltip "Close".

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:d449d6f92501 -->

## Usage

```tsx
import { Alert, AlertTitle, AlertDescription } from "aperia-ds5"
```

```tsx
<Alert>
  <Terminal />
  <AlertTitle>New Feature</AlertTitle>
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
      <AlertTitle>New Feature</AlertTitle>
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
      <AlertTitle>Update Available</AlertTitle>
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
      <AlertTitle>No Icon</AlertTitle>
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
