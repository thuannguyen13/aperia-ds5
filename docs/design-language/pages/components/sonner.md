# Toast

A toast tells users what just happened, such as a saved note or a new notification, without taking them away from their work.

## When to use

Use a toast when all of these hold:
- The message is about something that already happened, a result or an arrival, not a state the page is in.
- The screen does not already show it.
- Users do not need to answer it before they go on.

It fits a result after a sheet saves and closes, such as "Note added.", with Undo when the change can be reversed. It also
fits a new notification, and an error that nothing on screen holds, such as a background job that failed.

## When not to use

- For a message that stays on the page while a situation lasts, such as a closed record or a service that is down, use
  an [Alert](alert.md). A toast closes on its own, except an error, and sits in a corner outside the page's content.
- For an error that a field, a form, a grid, or a dialog can hold, show it there. A toast over a form that is still
  open is easy to miss. See [Errors and Validation](../foundations/errors-and-validation.md).
- For a decision users must make before they go on, use an [Alert Dialog](alert-dialog.md). A toast blocks nothing
  and asks for nothing, except Undo.
- For a record's state, such as Overdue, use a [Badge](badge.md), which stays beside the record.
- For a change the screen already shows, such as a flipped switch or a moved row, show no toast. See
  [Saving and Feedback](../foundations/saving-and-feedback.md).

## Behavior

### Layout and sizing

- The stack of toasts sits at the top right of the window. On a narrow screen, it spans the top of the screen, with a
  margin at each side.
- Three toasts show at most, the newest in front. Past three new notifications, one toast counts the
  extra ones, such as "2 more new notifications."
- A toast's text takes the free width and wraps, so a long message makes the toast taller. Its actions and its × end
  at the right edge, with the × last.

### Interaction

- A toast appears without taking focus. A screen reader hears it through a polite live region named Notifications.
- A success, info, warning, or plain toast closes about 4 seconds after it appears. Hovering over the stack holds it
  open, and it closes a few seconds after the pointer leaves.
- A toast that is an error stays until it is closed, and has a ×. Any toast set to stay has a × too.
- Alt and T move focus to the stack. Tab then reaches each toast, its ×, and its actions, in that order.
- Pressing the ×, or an action, closes the toast. Pressing a notification toast opens its record and closes the toast.
  Pressing the count of the extra ones runs the app's action for it, such as opening the Notifications panel.

## The app decides

- The words of each toast. See [Message Templates](../foundations/copy-templates.md).
- Which action a toast offers, such as Undo or Try Again.
- Whether a message that needs a read, such as a warning about something that was not saved, stays until it is closed.
- What a notification toast and the count of the extra ones open.

## Options

### Kinds

| Kind | Icon | For |
|---|---|---|
| `toast` | None | A message that is no result, failure, or warning |
| `toast.success` | A check mark | A finished action, such as "Case created." or "Email copied." |
| `toast.info` | An information mark | A change that is worth a line, such as "Card status updated." |
| `toast.warning` | A warning mark | A result with a limit, such as "Too many results to display." |
| `toast.error` | An error mark | A failure that nothing on screen holds, such as "Report export failed." |
| `toastNotification` | Its picture, such as an avatar | A new notification, with the same sentence as the Notifications panel |

## Choosing a kind

The rules run in order, and the first one that fits decides.

| Rule, in order | Why |
|---|---|
| Use `toast.error` only for a failure that nothing on screen holds, and offer the fix as its action. | It stays until it is closed, so no one misses it. |
| Use `toastNotification` for a new notification. | It has the notification's picture and sentence, and opens its record. |
| Use `toast.warning` for a result that went through with a limit. | The mark says to look twice. |
| Use `toast.success` for every other finished action, with Undo when the change can be reversed. Keep `toast.info` and plain `toast` for a message that is no finished action. | Every finished action shows the same check mark, so users stop looking. |

## Composition

- A toast with an action is `toast.success("Changed to Demo.", { action: { label: "Undo", onClick } })`. An error that
  offers its fix is `toast.error("Report export failed.", { action: { label: "Try Again", onClick } })`.
- A toast that must be read before it goes takes `duration: Infinity`, and the library adds its ×.
- A new notification is `toastNotification({ media, message, onOpen, onMore })`, with `media` such as an
  [`Avatar`](avatar.md) and `label` when `message` is not plain text.
- Import `toast` and `toastNotification` from `aperia-ds5`, never from `sonner`. The library's `toast` keeps an error
  until it is closed and gives it a ×, and a second copy of Sonner does not reach the app's `Toaster`.
- Mount `<Toaster />` once at the app's root, with no `position`, `closeButton`, or `toastOptions` classes. It already
  sits at the top right, keeps three toasts, and ends each row with the ×. A class that fights those can move the × off
  the row's end.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:b7ba1bee5880 -->

Guidance: [Saving and Feedback](../foundations/saving-and-feedback.md)

## Usage

```tsx
import { Toaster, Button, toast } from "aperia-ds5"
```

```tsx
<>
  <Toaster />
  <Button variant="outline" onClick={() => toast.success("Note added.")}>
    Show toast
  </Button>
</>
```

## Examples

### Default

A toast that confirms an action, and closes on its own.

```tsx
import { Button, toast } from "aperia-ds5"

export function ToasterDemo() {
  return (
    <Button variant="outline" onClick={() => toast.success("Note added.")}>
      Show toast
    </Button>
  )
}
```

### Success

A success toast.

```tsx
import { Button, toast } from "aperia-ds5"

export function ToasterSuccess() {
  return (
    <Button variant="outline" onClick={() => toast.success("Case created.")}>
      Success toast
    </Button>
  )
}
```

### Error

An error stays until it is closed, so it has a close button.

```tsx
import { Button, toast } from "aperia-ds5"

export function ToasterError() {
  return (
    <Button
      variant="outline"
      onClick={() => toast.error("Failed to save changes. Try again.")}
    >
      Error toast
    </Button>
  )
}
```

### Error With an Action

An error that offers its fix as an action. The close button comes after the action, at the right edge.

```tsx
import { Button, toast } from "aperia-ds5"

export function ToasterErrorWithAction() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.error("Report export failed.", {
          action: { label: "Try Again", onClick: () => {} },
        })
      }
    >
      Error toast
    </Button>
  )
}
```

### Notifications

New notifications share the one stack. Three show at most, and past three one toast counts the rest.

```tsx
import { Button, toastNotification, Avatar, AvatarFallback } from "aperia-ds5"

const people = [
  ["Dana Whitfield", "DW", "Harbor Coffee"],
  ["Luis Ortega", "LO", "Parkway Auto"],
  ["Mia Chen", "MC", "Lumen Pharmacy"],
  ["Sam Patel", "SP", "Orbit Electronics"],
] as const

export function ToasterNotifications() {
  let at = 0
  return (
    <Button
      variant="outline"
      onClick={() => {
        const [name, initials, record] = people[at++ % people.length]
        toastNotification({
          media: (
            <Avatar size="sm">
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
          ),
          message: (
            <>
              <span className="font-medium text-foreground">{name}</span>{" "}
              assigned you{" "}
              <span className="font-medium text-foreground">{record}</span>.
            </>
          ),
          label: `${name} assigned you ${record}.`,
          onOpen: () => {},
          onMore: () => {},
        })
      }}
    >
      New notification
    </Button>
  )
}
```

### Variants

The kinds of toast.

```tsx
import { Button, toast } from "aperia-ds5"

export function ToasterAllVariants() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        onClick={() => toast("Your session ends in 5 minutes.")}
      >
        Default
      </Button>
      <Button variant="outline" onClick={() => toast.success("Case created.")}>
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.error("Failed to save changes. Try again.")}
      >
        Error
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.warning(
            "Too many results to display. Narrow your criteria and search again."
          )
        }
      >
        Warning
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.info("Card status updated.")}
      >
        Info
      </Button>
    </div>
  )
}
```
