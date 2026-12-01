# Alert Dialog

An alert dialog makes users stop and answer a question before the app goes on, so a change that matters does not happen by accident.

## When to use

Use an alert dialog when all of these hold:
- The app is about to make a change, and users need to know its consequence before it happens.
- Users answer with Cancel or the action. At most one thing the action needs sits in the dialog, such as a reason.
- Users do not work through the dialog. A task with several fields or rows to check takes a dialog.

It fits a delete or a removal, and a step that replaces what users entered, such as Apply Template. It fits the Discard
Changes? that a [Dialog](dialog.md) and a [Sheet Form](sheet-form.md) open themselves when users close them with
something typed. It fits a status change that needs a reason, such as Change to Lost. It also fits a notice that stops
users from going on until they close it, such as a usage limit reached, when Close is the only answer.

## When not to use

- For a task users work through, such as rows to check or fields to fill, rather than a consequence they confirm, use a
  [Dialog](dialog.md).
- For a form that adds or edits a record, even a short one, use a [Sheet Form](sheet-form.md). This is Aperia's
  convention, so users find every record's form in the same place in every app.
- For a change users can take back, which saves at once and offers Undo with no question, see
  [Saving and Feedback](../foundations/saving-and-feedback.md).
- For a message that needs no answer, such as a save that went through, use a [Toast](sonner.md). A message that stays
  on the page, such as a warning above a form, is an [Alert](alert.md).

## Principles

- **Users know exactly what they agree to.** The title names the change, and one line under it says what the change will do.
- **The safe choice comes first.** Cancel comes first and the action last, at the right. A notice that only needs acknowledging holds Close alone.

## Behavior

### Layout and sizing

- An alert dialog opens in the middle of the window, over every pane. The window dims behind it, and the page does not scroll.
- On a tablet or a desktop, the default size is 384px wide and the small size is 320px. On a phone, both are 320px.
- Its height fits its content, and stops 24px short of the screen's top and bottom at every width, with the footer in
  view, however long the consequence. Content between the header and the footer scrolls, such as a reason field, and
  the header stays in view too.
- When a software keyboard opens over the page, the dialog moves above it and fits there.
- A long title or consequence wraps in full and is never cut. See the long-text rule on
  [Screen Sizes](../foundations/screen-sizes.md).
- In the default size, the title and the consequence line up at the left, and the footer's buttons sit at the right.
  On a phone, the title centers and the buttons stack, with the action on top.
- In the small size, the title centers and the two buttons share the width side by side, on a phone too.
- An icon sits beside the title on a tablet or a desktop, and above it on a phone.

### Interaction

- Opening moves focus to Cancel, so pressing Enter right away backs out of the change.
- Tab and Shift+Tab cycle between Cancel and the action, and focus stays inside the dialog.
- A screen reader hears an alert dialog, named by its title and described by its consequence line.
- Closing gives focus back to the control that opened the dialog, such as a button, or the menu button of the menu whose
  item opened it.

Escape, a click outside, and Cancel answer by state. The dialog has no ×.

| State | Escape | A click outside | Cancel |
|---|---|---|---|
| Waiting for the answer | Closes the dialog | Does nothing | Closes the dialog |
| The action running | Does nothing | Does nothing | Disabled |
| The action refused | Closes the dialog | Does nothing | Closes the dialog |

- The action runs the change. When the change goes through, the dialog closes. When it is refused, the dialog stays open
  with the error above the buttons, and pressing the action again tries again. A change that finishes at once closes the
  dialog as the action is pressed.
- A screen reader reads the error as it appears. Focus moves to the dialog, and Tab then reaches Cancel.
- Opening the dialog again starts clean, with no spinner and no error.

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| Open | The question, the consequence, Cancel, and the action | Cancel, or confirm the change |
| Working | A spinner beside the action's label, with Cancel and the action disabled | Wait. Nothing closes the dialog. |
| Refused | The error above the buttons, and the dialog still open | Press the action again, or cancel |
| Done | The dialog closed, and a toast says what happened | Go on with the page |

## The app decides

- Which changes need a confirmation. See [Confirmations and Delete](../patterns/confirmations-and-delete.md).
- Which size fits its question and consequence.
- Whether an icon sits beside the title.
- Whether the action waits for something, such as a reason, and the reason it gives. See
  [Disabled With a Reason](../foundations/disabled-with-a-reason.md).
- The words of the error, and of a question or action that its template does not cover. See [Copy](../foundations/copy.md).
- What the action does, and where users land after it goes through.

## Options

### Sizes

| Size | Width on a tablet or a desktop | For |
|---|---|---|
| `default` | 384 | A question with a consequence of a sentence or two, or with a field, such as Confirm Delete Project or Change to Lost? |
| `sm` | 320 | A short question with a one-line consequence, such as Send to Next Stage? |

## Choosing a size

| Rule | Why |
|---|---|
| Use `default` for a consequence of more than one line, or a confirmation with a field. | The wider panel keeps the consequence to a few lines and gives the field room. |
| Use `sm` for a one-line consequence with short button labels and no field. | The two buttons share the width, so the pair stays together on a phone. |

## Composition

- Write the title and the line from [Message Templates](../foundations/copy-templates.md). The action takes the destructive color only when something saved is lost for good, by the destructive-color rule on [Confirmations and Delete](../patterns/confirmations-and-delete.md).
- `AlertDialog` holds `AlertDialogTrigger` and `AlertDialogContent`. `AlertDialogContent` holds `AlertDialogHeader` with
  `AlertDialogTitle` and `AlertDialogDescription`, then `AlertDialogFooter` with `AlertDialogCancel` and
  `AlertDialogAction`.
- `AlertDialogTrigger` takes `asChild` around the button that starts the change. A dialog the app opens itself, such as
  from a menu item, takes `open` and `onOpenChange`, and focus still returns to the control that opened it.
- The action's `onClick` returns the work's Promise, such as the delete call. The dialog then stays open with a spinner
  until the Promise settles. It closes when the Promise resolves, and shows the error when it rejects.
- `error` on the action sets the error's words. Without it, the line is the action's label and "failed. Try again."
- An `onClick` that returns nothing closes the dialog as the action is pressed, so a refused change looks like one that
  went through.
- The question, the consequence, the action's words, and where a Delete sits are in
  [Confirmations and Delete](../patterns/confirmations-and-delete.md).
- `AlertDialogAction` and `AlertDialogCancel` take a [`Button`](button.md)'s `variant` and `size`. Cancel takes another
  label when it names the way back, such as Continue Editing for Unsaved Changes.
- A reason dialog is an `AlertDialog` with a [`Field`](field.md) between its header and its footer. When the badges or
  text above the field already show the change, `AlertDialogDescription` takes `sr-only` so a screen reader still hears
  it.
- An icon is `AlertDialogMedia` inside `AlertDialogHeader`, before the title.
- The Unsaved Changes that a `Dialog` or a `SheetForm` shows is built in. The app builds none for them.
- Cancel and the action are plain buttons, so a confirmation opened inside a form never submits the form.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:70989e223e1b -->

Guidance: [Confirmations and Delete](../patterns/confirmations-and-delete.md)

## Usage

```tsx
import {
  AlertDialog,
  AlertDialogTrigger,
  Button,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "aperia-ds5"
```

```tsx
<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="outline">Open Alert Dialog</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Confirm Archive Item</AlertDialogTitle>
      <AlertDialogDescription>
        This moves the item to the archive. You can restore it later.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Archive</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

## Examples

The examples share this code.

```tsx
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))
```

### Default

A question with Cancel and an action that closes the dialog.

```tsx
import {
  AlertDialog,
  AlertDialogTrigger,
  Button,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "aperia-ds5"

export function AlertDialogDemo() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Open Alert Dialog</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm Archive Item</AlertDialogTitle>
          <AlertDialogDescription>
            This moves the item to the archive. You can restore it later.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Archive</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
```

### Destructive

An action that deletes, with the destructive button.

```tsx
import {
  AlertDialog,
  AlertDialogTrigger,
  Button,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "aperia-ds5"

export function AlertDialogDestructive() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Delete Account</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm Delete Account</AlertDialogTitle>
          <AlertDialogDescription>
            This will permanently delete your account and all of your data. This
            action is irreversible.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
```

### With Media

An icon above the title that shows what the action affects.

```tsx
import { TrashIcon } from "lucide-react"
import {
  AlertDialog,
  AlertDialogTrigger,
  Button,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "aperia-ds5"

export function AlertDialogWithMedia() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Delete File</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia>
            <TrashIcon />
          </AlertDialogMedia>
          <AlertDialogTitle>Confirm Delete File</AlertDialogTitle>
          <AlertDialogDescription>
            This will permanently delete <strong>report-q4.pdf</strong>. You
            cannot undo this action.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
```

### Small Size

The small size, for a short question whose two buttons share the width.

```tsx
import {
  AlertDialog,
  AlertDialogTrigger,
  Button,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "aperia-ds5"

export function AlertDialogSmallSize() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Small Dialog</Button>
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm Delete Item</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently deletes the item.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
```

### Working

An action that returns a Promise, so the dialog waits for it with a spinner.

```tsx
import {
  AlertDialog,
  AlertDialogTrigger,
  Button,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "aperia-ds5"

export function AlertDialogWorking() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Delete Prospect</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm Delete Prospect</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently deletes Harbor Freight Payments and all its
            opportunities and tasks.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={() => wait(1500)}>
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
```

### Failed

A rejected Promise, which leaves the dialog open with an error line above its buttons.

```tsx
import {
  AlertDialog,
  AlertDialogTrigger,
  Button,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "aperia-ds5"

export function AlertDialogFailed() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">Delete Prospect</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm Delete Prospect</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently deletes Harbor Freight Payments and all its
            opportunities and tasks.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={() =>
              wait(1000).then(() => Promise.reject(new Error("Server error")))
            }
          >
            Delete Prospect
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
```

## Props

### AlertDialog

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` |  | Whether the dialog is open, for a dialog the app opens and closes itself. |
| `defaultOpen` | `boolean` | `false` | Whether the dialog starts open, for a dialog that keeps its own state. |
| `onOpenChange` | `(open: boolean) => void` |  | Called when the dialog opens or closes, but not while its action runs. |

### AlertDialogContent

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"default" \| "sm"` | `"default"` | "sm" for a short question whose two buttons share the width. |

### AlertDialogAction

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `React.ComponentProps<typeof Button>["variant"]` | `"default"` | The button's look, one of Button's variants, such as "destructive" for a delete. |
| `size` | `React.ComponentProps<typeof Button>["size"]` | `"default"` | The button's size, one of Button's sizes. |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` | A plain button, so a confirmation inside a form never submits the form. |
| `onClick` | `(event: React.MouseEvent<HTMLButtonElement>) => void \| Promise<unknown>` |  | Return a Promise, such as from an async function, to keep the dialog open until the Promise settles. |
| `error` | `string` |  | The line shown when the Promise rejects, by default the label and "failed. Try again." |

### AlertDialogCancel

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `React.ComponentProps<typeof Button>["variant"]` | `"outline"` | The button's look, one of Button's variants. |
| `size` | `React.ComponentProps<typeof Button>["size"]` | `"default"` | The button's size, one of Button's sizes. |
| `type` | `"button" \| "submit" \| "reset"` | `"button"` | A plain button, so Cancel inside a form never submits the form. |
