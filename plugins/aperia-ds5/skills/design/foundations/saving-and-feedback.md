# Saving and Feedback

Saving and feedback decide when each change is saved and how the app tells people that it went through or failed. See [Message Templates](copy-templates.md) for the words of each message, and [Loading](loading.md) for a page or a card that waits for its data.

## Principles

- A change saves at once when the control that makes it also shows it. A change waits for a button when it needs a form, a reason, or a decision first. While a save runs, the control shows it is working.
- When a change goes through, a toast states the result, unless the screen already shows the change.
- Toasts sit at the top right of the screen on a desktop and across the top on a phone. Three show at most. Past three, one toast says how many more arrived, such as "4 more new notifications."
- A toast closes on its own, except an error toast, which stays until it is closed and has a close button.
- Undo sits in the toast of a change that saved without a form. Pressing it puts back everything that the change did, such as every permission that one pick changed.
- A refused save shows where the change was made, and nothing that people typed or chose is lost. See [Errors and Validation](errors-and-validation.md) for where each kind of failure shows.

## The app decides

- Which message a toast states. See [Message Templates](copy-templates.md).
- Whether a status change can be reversed, which is the only case where its toast offers Undo.
- Whether several records open at once use other words for Discard Changes?. See [Message Templates](copy-templates.md).

## Choosing a save timing

| Change | When it saves |
|---|---|
| A filter, a sort, or a search on a list | At once, with no button to apply. It is kept in the page's address, not saved to a record. See [Filters](../patterns/filters.md). |
| A switch or a pick in a grid, such as a notification setting or a role's level | At once, as it changes |
| A ticked task | At once, as the box is ticked |
| A new order of options | At once, as the row is dropped. Inside a form, with the form. See [Reordering](../patterns/reordering.md). |
| A card dropped on another column of a board | At once, with Undo. A new status that needs a reason asks for it first. |
| A status change with a reason | When its button is pressed, in a small panel or a dialog |
| A delete, or another step whose consequence people must know first | When the confirmation's action is pressed. See [Confirmations and Delete](../patterns/confirmations-and-delete.md). |
| Adding or editing a record | When the save button is pressed, in a form in a sheet. See [Forms in Sheets](../patterns/forms-in-sheets.md). |
| A setting that is not a list, such as the app's default currency | When Save Changes is pressed, in the sheet that Edit opens from the setting's card |
| A file on a form | It uploads as soon as it is picked and is saved with the form. See [Files and Images](../patterns/files-and-images.md). |

## Rules

### 1. Save a choice where it is made

A grid has no Save button, so no one leaves with choices that were never saved.

- **Do:** Let a switch in a notification grid save as it is flipped, and show it disabled until the save ends.
- **Don't:** Put a Save Changes button under a grid of switches.

### 2. Offer Undo instead of asking first

Save a change that can be taken back at once and offer Undo. Ask first before a change that cannot be taken back, such as a delete, and offer no Undo. A confirmation then always means the change is permanent.

- **Do:** Save a ticked task at once and offer Undo in its toast ("Task completed.").
- **Don't:** Ask "Mark Task as Done?" before a change that can be taken back.

### 3. Keep the label and the sheet while it saves

Keep a save button's label beside its spinner and keep the sheet open until the save ends, so a refusal still has a place to show.

- **Do:** Keep "Save Changes" beside the spinner.
- **Don't:** Change the label to "Saving…", or close the sheet before the save is done.

### 4. Confirm only what the screen does not show

A toast states a result that the screen does not already show. A change that offers Undo is the one exception, because its toast holds Undo.

- **Do:** Show "Note added." after a sheet saves and closes, and nothing after a switch flips or a row moves.
- **Don't:** Show "Setting saved.", "Filters applied.", or "Order saved." when the screen already shows the change.

### 5. Discard a closed form's input

Closing a form discards what was typed, including files uploaded for the form. The next opening starts fresh, and no one saves stale data by mistake. A sheet with typed input asks Discard Changes? first, and Continue Editing keeps the sheet as it was.

- **Do:** Type in Add Note, press Escape, and let the sheet reopen empty after Discard Changes.
- **Don't:** Keep the draft outside the sheet, so it closes without asking and reopens with last week's text.

### 6. Show every toast in the one stack

Send save confirmations, errors, and new notifications through the same stack, so toasts from different causes never cover each other.

- **Do:** Send a new-notification toast through the same stack as a save confirmation.
- **Don't:** Mount a second stack, or draw a toast of your own, for one kind of message.

## Composition

- Build a form from `FormSheet` around `SheetForm`. Its `pending` disables every field. It also shows a `Spinner` beside the save button's label. `useSheetForm`'s `dirty` makes the sheet ask Discard Changes?, and `useSheet` keys each opening, so a closed form starts fresh.
- After the save, call `onOpenChange(false)`, then `toast("Note added.")`. For a refusal, call `form.refused({ error, field? })`. It shows under the field, or above the buttons, and the sheet stays open.
- Mount one [`Toaster`](../components/sonner.md) at the app's root. A change that saves at once calls `toast("Changed to Demo.", { action: { label: "Undo", onClick } })`. `toast.error` stays until it is closed.
- A confirmation that saves is an [`AlertDialog`](../components/alert-dialog.md). Its `AlertDialogAction` `onClick` may return a Promise. While it runs, the action shows a spinner and Cancel is disabled. When it fails, the dialog stays open with the error above its buttons.
- A status change with a reason is an `AlertDialog` built in the app, as the reason dialog on [`Dialog`](../components/dialog.md) is built. Put a `Spinner` with `data-icon="inline-start"` in the action, disable Cancel, and ignore the close while the save is pending.
- A switch in a grid is a `Switch` in a [`Table`](../components/table.md) cell, disabled while it saves. A refusal sets it back and shows an `Alert` with `variant="destructive"` above the table.
- A ticked task shows ticked straight away.
- A file's row shows a spinner while it uploads. Hold the save while `isUploading(files)`, and delete `stagedIds(files)` when the form closes unsaved.
