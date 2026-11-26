# Banner Alerts

A banner alert tells people about a state of the whole page, such as a closed record or an outage, until that state ends. For the result of an action, use a [toast](../components/sonner.md).

## Principles

- A banner alert is a section of its own, under the page header and above the page's content. On a list page, it sits between the page header and the list toolbar.
- A banner alert runs the full width of the page column.
- A banner alert has an icon and a title, and it can have a description and one action.
- A banner alert is one of three types, information, warning, or error, and each type has its own icon.
- A banner alert about something people read once can have a close button, and it stays closed until its message changes.

## The app decides

- Which states of a page get a banner alert.
- The color pair of the warning type. See [Status](status.md).
- Whether a banner alert has a description and an action.

## Choosing a message

| Message | Use |
|---|---|
| A state holds for the whole page, such as a closed record, figures that are out of date, or a service that is down | A banner alert |
| The result of an action that needs nothing more, such as "Note added." | A toast. See [Saving and Feedback](../foundations/saving-and-feedback.md). |
| One field holds a wrong value | A message under the field. See [Errors and Validation](../foundations/errors-and-validation.md). |
| A control that saves on change is refused, such as a switch in a grid | An alert above the grid that names the row. See [Errors and Validation](../foundations/errors-and-validation.md). |
| A role may read a record but never change it | Nothing. The record shows without Edit or Delete. See [Disabled With a Reason](../foundations/disabled-with-a-reason.md). |

## Rules

### 1. Show one banner alert, under the page header

A page shows one banner alert, so people read it before they start working. When two apply, show the one that stops the most work. An error comes before a warning, and a warning before information.

- **Do:** Show only the outage when a record is closed and the file service is down.
- **Don't:** Stack two banner alerts, or put one in the pane header, above the page header, or inside a card.

### 2. Match the type to how much it stops

Use information for a limit on changes, such as a closed record. Use a warning for a risk to what the page shows, such as figures that are out of date. Use an error only for something that is broken, such as an outage, so people trust the error color.

- **Do:** Show a closed opportunity as information.
- **Don't:** Show a closed opportunity in the error type.

### 3. Keep a lasting state's banner alert open

When a state lasts, such as a closed record, its banner alert has no close button and goes away when the state ends. People who closed it forget why the page behaves as it does.

- **Don't:** Add a close button to the banner alert of a closed record.

## Composition

- An [`Alert`](../components/alert.md) is a banner alert. It is a direct child of `AppContent`, between `PageHeader` and the content, with a Lucide icon first, then `AlertTitle`, `AlertDescription`, and `AlertAction`.
- Information is `Alert` with `InfoIcon`. An error is `Alert` with `variant="destructive"` and `CircleAlertIcon`. A warning is `Alert` with `TriangleAlertIcon` and the app's amber status pair through `className`.

```tsx
<Alert className="bg-status-amber text-status-amber-foreground *:data-[slot=alert-description]:text-status-amber-foreground">
  <TriangleAlertIcon />
  <AlertTitle>Figures Out of Date</AlertTitle>
  <AlertDescription>Volume figures are from 11/22/2026.</AlertDescription>
</Alert>
```

- A banner alert that shows when the page opens takes `role="status"`, so a screen reader reads it with the page. One that appears while people work keeps the default `role="alert"`, which a screen reader announces at once.
- A close button goes in `AlertAction`, as the Icon Button example of [`Button`](../components/button.md) with the tooltip "Close".
