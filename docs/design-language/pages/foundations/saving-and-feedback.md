# Saving and Feedback

Saving follows one pattern across the interface, so users always know whether a change went through.

## Principles

- **A choice saves where users make it.** A simple change, such as a ticked task, saves at once, with no Save button to remember.
- **Users always know whether a change is saved.** The interface shows that a save is working and when it went through, so nobody has to wonder.
- **Work is never lost without warning.** Users are asked before what they typed is thrown away, and a refused save keeps everything they entered.

## Behavior

### Interaction

- A change saves at once when the control that makes it also shows it. A change waits for a button when it needs a form, a reason, or a decision first. While a save runs, the control shows it is working. See [Loading](loading.md) for a page or a card that waits for its data.
- A control in a grid saves as it changes, and stays disabled until its save ends, so a grid has no Save button.
- Undo sits in the toast of a change that saved without a form, such as a ticked task or a card dropped on a board. Pressing it puts back everything that the change did, such as every permission that one pick changed.
- A refused save shows where the change was made, and nothing users typed or chose is lost. See [Errors and Validation](errors-and-validation.md) for where each failure shows.
- Closing a sheet or a dialog after typing shows Unsaved Changes first, and Continue Editing keeps it as it was. An untouched sheet closes at once, and closing waits while a save runs. See [Dialog](../components/dialog.md).

## The app decides

- Which message a toast states. See [Message Templates](copy-templates.md).
- Whether a status change can be reversed, which is the only case where its toast offers Undo.
- Whether several records open at once use other words for Unsaved Changes. See [Message Templates](copy-templates.md).

## Choosing a save timing

| Change | When it saves | Why |
|---|---|---|
| A filter, a sort, or a search on a list | At once, with no button to apply. It is kept in the page's address, not saved to a record. See [Filters](../patterns/filters.md). | The list is the result, and it changes as users choose. |
| A switch or a pick in a grid, such as a notification setting or a role's level | At once, as it changes | The grid has no Save button. |
| A ticked task | At once, as the box is ticked | Ticking a task is one click and easy to take back. |
| A new order of options | At once, as the row is dropped. Inside a form, with the form. See [Reordering](../patterns/reordering.md). | What users see is the saved order. |
| A card dropped on another column of a board | At once, with Undo. A new status that needs a reason asks for it first. | A move is one drag and easy to take back. |
| A status change with a reason | When its button is pressed, in a small panel or a dialog | It waits for the reason. |
| A delete, or another step whose consequence users must know first | When the confirmation's action is pressed. See [Confirmations and Delete](../patterns/confirmations-and-delete.md). | It cannot be taken back. |
| Adding or editing a record | When the save button is pressed, in a form in a sheet. See [Forms in Sheets](../patterns/forms-in-sheets.md). | No record is saved half-filled. |
| A setting that is not a list, such as the app's default currency | When Save Changes is pressed, in the sheet that Edit opens from the setting's card | Its values change together, so they save together. |
| A file on a form | It uploads as soon as it is picked and is saved with the form. See [Files and Images](../patterns/files-and-images.md). | The file is stored before the form is saved, so the record can hold it. |

## Rules

### Offer Undo instead of asking first

Save a change that can be taken back at once and offer Undo. Ask first before a change that cannot be taken back, such as a delete, and offer no Undo. A confirmation then means the change is permanent.

- **Do:** Save a change that can be taken back at once and offer Undo in its toast, such as "Task completed." for a ticked task.
- **Don't:** Ask before a change that can be taken back, such as "Mark Task as Done?"

### Keep the label and the sheet or dialog while it saves

A form in a sheet and a confirmation do this by themselves. A save button the app builds, such as a reason dialog's action, keeps its label beside its spinner, and its dialog stays open until the save ends, so a refusal still has a place to show.

- **Do:** Keep "Change to Demo" beside the spinner until the save ends.
- **Don't:** Change the label to "Saving…", or close the dialog before the save ends.

### Show a toast only for a result the screen does not show

A change that offers Undo is the one exception. Its toast shows even when the screen shows the change, because the toast holds Undo.

- **Do:** Show a toast after a sheet saves and closes, such as "Note added.", and none after a switch flips or a row moves.
- **Don't:** Show "Setting saved.", "Filters applied.", or "Order saved." when the screen already shows the change.

### Discard a closed form's input

A form in a sheet starts fresh at each opening. Keep no copy of its input elsewhere, such as in the app's state or the browser's storage, and delete the files uploaded for a form that closes unsaved, so users never save stale data by mistake.

- **Do:** Reopen a closed form empty after Discard Changes.
- **Don't:** Keep the draft outside the form, so it closes without asking and reopens with last week's text.

### Show every toast in the one stack

Save confirmations, errors, and new notifications all show in one [Toast](../components/sonner.md) stack, so toasts from different causes never cover each other.

- **Do:** Send a new-notification toast through the same stack as a save confirmation.
- **Don't:** Mount a second stack, or draw a toast of your own, for one kind of message.

## Reference

### While it saves

Each kind of change shows its working state in its own place. A page or a card that waits for its data shows a loading state instead. See [Loading](loading.md).

| Change | Working state |
|---|---|
| A form in a sheet | Every field is disabled, and the save button shows a spinner beside its label. |
| A status change, or another dialog that saves | The action shows a spinner beside its label, and Cancel is disabled. The panel or dialog stays open until the save ends. |
| A switch in a grid | The switch shows its new value and is disabled until the save ends. |
| A ticked task | The box shows ticked straight away. |
| A file | Its row shows a spinner while it uploads. The form cannot be saved until every file is done. |

### When it goes through

What confirms a save depends on whether the screen already shows the change.

| Change | What confirms it |
|---|---|
| A filter, a sort, a search, a switch in a settings sheet, or a new order of options | Nothing more, because the list or the switch shows the change |
| A form in a sheet | The sheet closes, and a toast states the result, such as "Note added." |
| A ticked task, a status change, a card dropped on a board, or a pick in a roles grid | A toast with the result and Undo, such as "Changed to Demo." |

## Composition

- Build a form from `FormSheet` around `SheetForm`. Its `pending` disables every field. It also shows a `Spinner` beside the save button's label. `useSheetForm`'s `dirty` makes the sheet show Unsaved Changes, and `useSheet` keys each opening, so a closed form starts fresh.
- After the save, call `onOpenChange(false)`, then `toast.success("Note added.")`. A refusal is on [Errors and Validation](errors-and-validation.md).
- Mount one [`Toaster`](../components/sonner.md) at the app's root, and send every toast through it. A change that saves at once calls `toast.success("Changed to Demo.", { action: { label: "Undo", onClick } })`.
- A confirmation that saves is an [`AlertDialog`](../components/alert-dialog.md). Its `AlertDialogAction` `onClick` may return a Promise. While it runs, the action shows a spinner and Cancel is disabled.
- A status change with a reason is an `AlertDialog` built in the app, as the reason dialog on [`Dialog`](../components/dialog.md) is built. Put a `Spinner` with `data-icon="inline-start"` in the action, disable Cancel, and ignore the close while the save is pending.
- A switch in a grid is a `Switch` in a [`Table`](../components/table.md) cell, disabled while it saves. A refusal sets it back and shows an `Alert` with `variant="destructive"` above the table.
- A ticked task shows ticked straight away.
- A file's row shows a spinner while it uploads. Hold the save while `isUploading(files)`, and delete `stagedIds(files)` when the form closes unsaved.
