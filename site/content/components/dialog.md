# Dialog

A dialog brings a focused task into view without taking users away from the current page.

## When to use

Use a dialog when all of these hold:
- The task needs users' attention until they finish it or close it, and the page waits behind it.
- Users come back to the same place on the page when it closes.
- The task is neither a confirmation nor a record's form, which take the components under When not to use.

It fits rows users check before they save, such as an import's review. It fits a task that needs a few fields before it runs, such as Approve with a risk tier and its terms. It also fits a summary users read and close, such as the record of a change just applied, and a setup flow the first time users open the app.

## When not to use

- For a consequence users must confirm before it happens, rather than a task they work through, use an [Alert Dialog](alert-dialog.md). A new status with only a reason to write is such a confirmation, with the reason field in it.
- For a form that adds or edits a record, even a short one, use a [Sheet Form](sheet-form.md). This is Aperia's convention, so users find every record's form in the same place in every app. See [Forms in Sheets](../patterns/forms-in-sheets.md).
- For a record's details that users read with the page still in view behind them, use a [Sheet](sheet.md).
- For a few controls tied to one button, which close as soon as users click elsewhere and dim nothing, use a [Popover](popover.md).
- For the app-wide search, which lists results as users type and fills a phone's screen, use a [Command](command.md) dialog, as [Global Search](../patterns/global-search.md) builds it.

## Principles

- **The title names the task.** Such as Send Back or Review Import, so users know what they are doing before reading on.
- **When the action goes through, the dialog gets out of the way.** It closes and a toast states the result. A long task, such as an import, shows its result inside and ends with Close instead.

## Behavior

### Layout and sizing

- A dialog opens in the middle of the window, over every pane, and the window dims behind it. The page does not scroll while the dialog is open.
- On a tablet or a desktop, a dialog takes the width of its size, 384px, 672px, or 1152px wide, and stops 16px from each edge of a narrower screen. On a phone, every size spans the screen less 16px on each side.
- Its height fits its content, up to the screen's height less 24px above and below, at every width. A size sets the width only.
- Its header and footer stay in view, and only the content between them scrolls.
- When a software keyboard opens over the page, the dialog moves above it and fits there, and the field being typed in scrolls into view.
- A long title stays on one line and ends in "…".
- On a phone, the footer's buttons stack, with the action on top.

### Interaction

- Opening moves focus to the first control in the dialog. When the content scrolls and holds no control, Tab reaches the content, so the arrow keys scroll it.
- Tab and Shift+Tab move between the dialog's controls and never leave the dialog while it is open.
- A screen reader hears the dialog's title as its name, and its description when it has one.
- Closing gives focus back to the button that opened the dialog, through its trigger or from the app's own state. A dialog opened from a menu item gives it back to the menu's button.

Escape, a click outside, the ×, and Cancel close a dialog in three ways, by its state.

| State | Escape, a click outside, the ×, or Cancel |
|---|---|
| Nothing typed, or no unsaved input | Closes the dialog at once |
| Something typed and not saved | Opens Unsaved Changes over the dialog first |
| Its action running | Does nothing. The × is hidden, and Cancel and the action are disabled. |

- In Unsaved Changes, Continue Editing keeps the dialog and what was typed, and gives focus back to where it was. Discard Changes closes both.
- An action that goes through closes the dialog with no question, even with something typed.
- A dialog with no × still closes on Escape and on a click outside.

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| Open | The title, the content, and the footer's buttons | Work through the task, or close the dialog |
| Asking | Unsaved Changes over the dialog, after a close with something typed | Continue Editing, or discard what they typed |
| Working | No ×, the footer's buttons disabled, and a spinner beside the action's label | Wait. Nothing closes the dialog. |
| Refused | The error just above the footer, with everything typed kept | Fix the problem and try again, or close the dialog |
| Done | The dialog closed and a toast, or a long task's result in the dialog with Close | Go on with the page |

## The app decides

- Which size fits its content.
- Whether the dialog has a description under its title.
- Whether what users typed counts as unsaved, so a close shows Unsaved Changes first.
- The words of its title, description, and action. See [Copy](../foundations/copy.md).
- Its own checks, and the error it shows when the action is refused. See [Errors and Validation](../foundations/errors-and-validation.md).

## Options

### Sizes

| Size | Width on a tablet or a desktop | For |
|---|---|---|
| `default` | 384px | A short step with a few fields, or a short message or summary, such as Send Back |
| `lg` | 672px | A longer read or two columns, such as rows of several fields each, cards side by side, or a list to pick from |
| `xl` | 1152px | A table users check, such as an import's rows or new prices |

## Choosing a size

| Rule | Why |
|---|---|
| Use `default` for a few fields in one column, a short message, or a short summary. | One narrow column keeps the eye on the task. |
| Use `lg` for fields or cards side by side, a list to pick from, or text users read at length. | Two columns at the default width squeeze every field. |
| Use `xl` for a table users check. | A table's columns need the room, and the page still shows at the dialog's edges. |
| Give the dialog a width of its own only when a table needs more room than `xl`. | Every other dialog then matches the same three widths in every app. |

## Rules

### Open one dialog at a time

A second dialog over the first stacks a second dimmed layer, and users lose which task they are in. Unsaved Changes is the one exception, which the dialog opens over itself when users close it with something typed.

- **Do:** Close the first dialog before the next one opens, or show the next step inside the same dialog.
- **Don't:** Open a second dialog over one that is still open, such as a confirmation over a review.

### Let the dialog scroll its own content

Put a long list or a table right under the header, with no box around it that scrolls. A box that scrolls on its own adds a second scrollbar and catches the mouse wheel.

- **Do:** Let a long list or table scroll as part of the dialog's content, such as an import's rows.
- **Don't:** Put a list or table in a box of a fixed height that scrolls inside the dialog.

### Change only a dialog's size

Leave its padding, header, footer, and its margin on a phone as they come. A title drawn as plain text does not name the dialog for a screen reader, and a × drawn by the app has no label.

- **Do:** Pick the size that fits the content, and change nothing else.
- **Don't:** Draw a dialog's title or × yourself, or stretch the dialog to fill a phone.

## Composition

- Write the title as [Copy](../foundations/copy.md) sets. The footer holds Cancel, then the action at the right; a dialog that only shows something ends with Close, as the Action words on Copy set.
- `Dialog` holds `DialogTrigger` and `DialogContent`. `DialogContent` holds `DialogHeader` with `DialogTitle` and `DialogDescription`, then the content, then `DialogFooter`.
- `DialogTrigger` takes `asChild` around the button that opens the dialog, so focus returns to that button when the dialog closes. See [Accessibility](../foundations/accessibility.md).
- `DialogContent` takes `size`, such as `size="xl"` for a review's table. A `sm:max-w-*` class of the app's own replaces the size's width, for a table that needs more room than `xl`.
- Cancel is a [`Button`](button.md) with the Outline variant inside `DialogClose`, so it shows Unsaved Changes as the × does. A Cancel that sets the app's own state closes without asking. A dialog that only shows something ends with Close, which `DialogFooter`'s `showCloseButton` adds.
- A dialog with fields takes `open` and `onOpenChange`, and wraps its header, fields, and footer in one `form`, whose `submit` button is the action. The header and the footer still stay in view.
- `Dialog` takes `dirty` while what was typed differs from where the form started, and `pending` while the action runs. The app closes the dialog itself, by setting `open` to false, when the action goes through.
- `onBeforeClose` on `Dialog`, or `useBeforeClose` in any part inside it, checks before a close users ask for, with how they asked, before `dirty` asks about unsaved changes. Return false to keep the dialog open. While `pending`, the dialog ignores the close and no check runs. A check inside a dialog opened from a sheet guards the dialog, not the sheet.
- `pending` hides the × and disables the footer's buttons. The app wraps its fields in a disabled `FieldSet` and puts a [`Spinner`](spinner.md) in the action's button.
- A [`FieldError`](field.md) just above `DialogFooter` holds a refusal that belongs to no one field.
- `DialogDescription` is one or two lines. A dialog with nothing to say under its title leaves `DialogDescription` out, and needs no hidden one. Long content goes between `DialogHeader` and `DialogFooter`, where it scrolls.
- `showCloseButton={false}` on `DialogContent` hides the × for a prompt whose footer names the way out, such as Not Now.
- A dialog for a long task, such as an import, is one `DialogContent` whose content and footer change as the task moves from review to result.
- A table or a list of items in a dialog sits in a [`Card`](card.md).

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:fecb50248a61 -->

## Usage

```tsx
import {
  Dialog,
  DialogTrigger,
  Button,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  Card,
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  Badge,
  DialogFooter,
  DialogClose,
} from "aperia-ds5"
```

```tsx
<Dialog>
  <DialogTrigger asChild>
    <Button variant="outline">Review Import</Button>
  </DialogTrigger>
  <DialogContent size="xl">
    <DialogHeader>
      <DialogTitle>Review Import</DialogTitle>
      <DialogDescription>
        2 of 3 rows are ready to save. Fix the row marked Error, or skip it.
      </DialogDescription>
    </DialogHeader>
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Stage</TableHead>
            <TableHead>Row</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ROWS.map((row) => (
            <TableRow key={row.name}>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.stage}</TableCell>
              <TableCell>
                <Badge variant={row.ready ? "outline" : "destructive"}>
                  {row.ready ? "Ready" : "Error"}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
    <DialogFooter>
      <DialogClose asChild>
        <Button variant="outline">Cancel</Button>
      </DialogClose>
      <Button>Save 2 Rows</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

## Examples

The examples share this code.

```tsx
import { useState } from "react"
import {
  Dialog,
  DialogTrigger,
  Button,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  FieldSet,
  Field,
  FieldLabel,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Textarea,
  DialogFooter,
  DialogClose,
  Spinner,
} from "aperia-ds5"

const STAGES = ["Application", "Underwriting", "Risk Review"]

type SendBack = { stage: string; reason: string }

const UNTOUCHED: SendBack = { stage: "", reason: "" }

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

function SendBackDialog({
  draft: start = UNTOUCHED,
  held = false,
}: {
  draft?: SendBack
  /** Keeps the action running, to show the dialog while it runs. */
  held?: boolean
}) {
  // Open on load, so the story shows the dialog.
  const [open, setOpen] = useState(true)
  const [draft, setDraft] = useState(start)
  const [sending, setSending] = useState(false)
  const pending = held || sending

  async function send(event: React.FormEvent) {
    event.preventDefault()
    setSending(true)
    // Stands in for the app's server action.
    await wait(1500)
    setSending(false)
    // An action that went through closes the dialog itself, which asks nothing.
    setOpen(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        // Each opening starts fresh.
        if (next) setDraft(UNTOUCHED)
        setOpen(next)
      }}
      dirty={draft.stage !== "" || draft.reason !== ""}
      pending={pending}
    >
      <DialogTrigger asChild>
        <Button variant="outline">Send Back</Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={send}>
          <DialogHeader>
            <DialogTitle>Send Back</DialogTitle>
            <DialogDescription>
              Send Harbor Lane Bistro back to an earlier stage to fix something
              there.
            </DialogDescription>
          </DialogHeader>
          {/* Disabled while the action runs, so nothing changes under it. */}
          <FieldSet disabled={pending}>
            <Field>
              <FieldLabel htmlFor="send-back-stage">Send Back to</FieldLabel>
              <Select
                value={draft.stage}
                onValueChange={(stage) => setDraft({ ...draft, stage })}
              >
                <SelectTrigger id="send-back-stage" className="w-full">
                  <SelectValue placeholder="Pick a stage" />
                </SelectTrigger>
                <SelectContent>
                  {STAGES.map((stage) => (
                    <SelectItem key={stage} value={stage}>
                      {stage}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor="send-back-reason">Reason</FieldLabel>
              <Textarea
                id="send-back-reason"
                rows={3}
                value={draft.reason}
                onChange={(event) =>
                  setDraft({ ...draft, reason: event.target.value })
                }
              />
            </Field>
          </FieldSet>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit" aria-busy={pending || undefined}>
              {pending && <Spinner data-icon="inline-start" />}
              Send Back
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
```

### Default

A review dialog: rows to check before they save, at the `xl` size for a table. Many rows scroll between the title and the buttons.

```tsx
import {
  Dialog,
  DialogTrigger,
  Button,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  Card,
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  Badge,
  DialogFooter,
  DialogClose,
} from "aperia-ds5"

const ROWS = [
  { name: "Northwind Payments", stage: "Proposal", ready: true },
  { name: "Harbor Lane Bistro", stage: "Negotiation", ready: true },
  { name: "Apex Digital Goods", stage: "Discovery", ready: false },
]

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Review Import</Button>
      </DialogTrigger>
      <DialogContent size="xl">
        <DialogHeader>
          <DialogTitle>Review Import</DialogTitle>
          <DialogDescription>
            2 of 3 rows are ready to save. Fix the row marked Error, or skip it.
          </DialogDescription>
        </DialogHeader>
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Stage</TableHead>
                <TableHead>Row</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ROWS.map((row) => (
                <TableRow key={row.name}>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.stage}</TableCell>
                  <TableCell>
                    <Badge variant={row.ready ? "outline" : "destructive"}>
                      {row.ready ? "Ready" : "Error"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button>Save 2 Rows</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
```

### Sizes

Each size with what it is for: `default` for a short step with a few fields, `lg` for a longer read or a two-column layout, `xl` for a table to review. On a phone each keeps a margin on every side.

```tsx
import {
  Dialog,
  DialogTrigger,
  Button,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  Field,
  FieldLabel,
  Input,
  DialogFooter,
  DialogClose,
  Card,
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "aperia-ds5"

const PRICING = [
  {
    merchant: "Northwind Payments",
    mid: "4412 0098 1173",
    current: "2.65%",
    next: "2.49%",
    volume: "$184,250.00",
    change: "($294.80)",
  },
  {
    merchant: "Harbor Lane Bistro",
    mid: "4412 0098 2240",
    current: "2.90%",
    next: "2.75%",
    volume: "$42,610.00",
    change: "($63.92)",
  },
  {
    merchant: "Apex Digital Goods",
    mid: "4412 0098 3391",
    current: "2.49%",
    next: "2.49%",
    volume: "$96,020.00",
    change: "$0.00",
  },
  {
    merchant: "Cedar Street Dental",
    mid: "4412 0098 4407",
    current: "3.10%",
    next: "2.85%",
    volume: "$27,480.00",
    change: "($68.70)",
  },
]

export function DialogSizes() {
  return (
    <div className="flex flex-wrap gap-2">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Default</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Flag for Review</DialogTitle>
            <DialogDescription>
              Sends this quarter&apos;s figures to Dana Whitfield. Add what the
              numbers do not say.
            </DialogDescription>
          </DialogHeader>
          <Field>
            <FieldLabel htmlFor="flag-note">Note</FieldLabel>
            <Input id="flag-note" />
          </Field>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button>Send Flag</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Large</Button>
        </DialogTrigger>
        <DialogContent size="lg">
          <DialogHeader>
            <DialogTitle>Approve with Conditions</DialogTitle>
            <DialogDescription>
              Set the terms Harbor Lane Bistro is approved on.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="terms-reserve">Reserve (%)</FieldLabel>
              <Input id="terms-reserve" inputMode="decimal" />
            </Field>
            <Field>
              <FieldLabel htmlFor="terms-cap">Reserve Cap</FieldLabel>
              <Input id="terms-cap" inputMode="decimal" />
            </Field>
            <Field>
              <FieldLabel htmlFor="terms-volume">Monthly Volume Cap</FieldLabel>
              <Input id="terms-volume" inputMode="decimal" />
            </Field>
            <Field>
              <FieldLabel htmlFor="terms-delay">
                Funding Delay (Days)
              </FieldLabel>
              <Input id="terms-delay" inputMode="numeric" />
            </Field>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button>Approve with Conditions</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Extra Large</Button>
        </DialogTrigger>
        <DialogContent size="xl">
          <DialogHeader>
            <DialogTitle>Review Pricing</DialogTitle>
            <DialogDescription>
              Check the new rates before they apply. 3 of 4 merchants change.
            </DialogDescription>
          </DialogHeader>
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Merchant</TableHead>
                  <TableHead>MID</TableHead>
                  <TableHead className="text-right">Current Rate</TableHead>
                  <TableHead className="text-right">New Rate</TableHead>
                  <TableHead className="text-right">Monthly Volume</TableHead>
                  <TableHead className="text-right">Monthly Change</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {PRICING.map((row) => (
                  <TableRow key={row.mid}>
                    <TableCell>{row.merchant}</TableCell>
                    <TableCell>{row.mid}</TableCell>
                    <TableCell className="text-right">{row.current}</TableCell>
                    <TableCell className="text-right">{row.next}</TableCell>
                    <TableCell className="text-right">{row.volume}</TableCell>
                    <TableCell className="text-right">{row.change}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button>Apply to 3 Merchants</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
```

### Unsaved Input

Type a reason, then press Escape, click outside, or press the × or Cancel: the dialog shows Unsaved Changes first. With nothing typed, it closes at once. Send Back runs for a moment and closes it without asking.

```tsx
export function DialogUnsavedInput() {
  return <SendBackDialog />
}
```

### Working

While the action runs: Escape and a click outside do nothing, the × is hidden, and the footer's buttons are disabled. The action's button shows a spinner beside its label, and the app's fieldset disables the fields.

```tsx
export function DialogWorking() {
  return (
    <SendBackDialog
      draft={{
        stage: "Underwriting",
        reason: "The bank letter is missing its signature.",
      }}
      held
    />
  )
}
```

### Without Close Button

A dialog with no × at the top right, for a prompt whose footer already names the way out, such as Not Now. Escape and a click outside still close it, as Not Now does.

```tsx
import {
  Dialog,
  DialogTrigger,
  Button,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "aperia-ds5"

export function DialogWithoutCloseButton() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open Dialog</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Link Your Accounts</DialogTitle>
          <DialogDescription>
            Link a bank account so its balances show on your dashboard. You can
            link one later in Settings.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Not Now</Button>
          </DialogClose>
          <Button>Link Accounts</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
```

## Props

### Dialog

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` |  | Whether the dialog is open, for a dialog the app opens and closes itself. |
| `defaultOpen` | `boolean` | `false` | Whether the dialog starts open, for a dialog that keeps its own state. |
| `onOpenChange` | `(open: boolean) => void` |  | Called when the dialog opens or closes. Not called for a close that `dirty` asks about first, until users discard, nor for one while `pending`. |
| `dirty` | `boolean` |  | Whether something was typed. Escape, a click outside, the × and Cancel (`DialogClose`) then show Unsaved Changes before the dialog closes. An action that went through closes it by setting `open` to false, which asks nothing. |
| `pending` | `boolean` |  | Whether the dialog's action runs. The dialog ignores every close, hides its ×, and disables its footer's buttons. |
| `onBeforeClose` | `(reason: CloseReason) => boolean \| Promise<boolean>` |  | Checks before a close users ask for, by Cancel, the ×, Escape or a click outside, with how they asked. Return false to keep the dialog open. Parts inside add their own checks with `useBeforeClose`. |

### DialogContent

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"default" \| "lg" \| "xl"` | `"default"` | The dialog's width from `sm` up, by what it holds. "default" (384px) for a short step with a few fields, "lg" (672px) for a longer read or a two-column layout, "xl" (1152px) for a table to review. |
| `showCloseButton` | `boolean` | `true` | Whether the × at the top right shows. |

### DialogFooter

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showCloseButton` | `boolean` | `false` | Adds a Close button after the footer's own buttons. |
