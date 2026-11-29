# Saving and Feedback

Saving and feedback decide when each change is saved and how the app tells people that it went through or failed.

## Principles

- A change saves at once when the control that makes it also shows it. A change waits for a button when it needs a form, a reason, or a decision first. While a save runs, the control shows it is working. See [Loading](loading.md) for a page or a card that waits for its data.
- Undo sits in the toast of a change that saved without a form. Pressing it puts back everything that the change did, such as every permission that one pick changed.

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

### Save a choice where it is made

A grid has no Save button, so no one leaves with choices that were never saved.

- **Do:** Let a control in a grid save as it changes, and show it disabled until the save ends, such as a switch in a notification grid.
- **Don't:** Put a Save Changes button under a grid of switches.

### Offer Undo instead of asking first

Save a change that can be taken back at once and offer Undo. Ask first before a change that cannot be taken back, such as a delete, and offer no Undo. A confirmation then means the change is permanent.

- **Do:** Save a change that can be taken back at once and offer Undo in its toast, such as "Task completed." for a ticked task.
- **Don't:** Ask before a change that can be taken back, such as "Mark Task as Done?"

### Keep the label and the sheet or dialog while it saves

Keep a save button's label beside its spinner and keep the sheet or the dialog open until the save ends, so a refusal still has a place to show.

- **Do:** Keep the button's label beside the spinner, such as "Save Changes".
- **Don't:** Change the label to a progress word, such as "Saving…", or close the sheet or dialog before the save is done.

### Confirm only what the screen does not show

A toast states a result that the screen does not already show. A change that offers Undo is the one exception, because its toast holds Undo.

- **Do:** Show a toast after a sheet saves and closes, such as "Note added.", and none after a switch flips or a row moves.
- **Don't:** Show "Setting saved.", "Filters applied.", or "Order saved." when the screen already shows the change.

### Discard a closed form's input

Closing a form discards what was typed, including files uploaded for the form. The next opening starts fresh, and no one saves stale data by mistake. A sheet or a dialog with typed input asks Discard Changes? first, and Continue Editing keeps it as it was.

- **Do:** Reopen a closed form empty after Discard Changes, such as an Add Note sheet.
- **Don't:** Keep the draft outside the form, so it closes without asking and reopens with last week's text.

## Composition

- Build a form from `FormSheet` around `SheetForm`. Its `pending` disables every field. It also shows a `Spinner` beside the save button's label. `useSheetForm`'s `dirty` makes the sheet ask Discard Changes?, and `useSheet` keys each opening, so a closed form starts fresh.
- After the save, call `onOpenChange(false)`, then `toast.success("Note added.")`. For a refusal, call `form.refused({ error, field? })`. It shows under the field, or above the buttons, and the sheet stays open.
- Mount one [`Toaster`](../components/sonner.md) at the app's root, and send every save confirmation, error, and new notification through it, so toasts from different causes never cover each other. Never mount a second one or draw a toast of your own. A change that saves at once calls `toast.success("Changed to Demo.", { action: { label: "Undo", onClick } })`. `toast.error` stays until it is closed.
- A confirmation that saves is an [`AlertDialog`](../components/alert-dialog.md). Its `AlertDialogAction` `onClick` may return a Promise. While it runs, the action shows a spinner and Cancel is disabled. When it fails, the dialog stays open with the error above its buttons.
- A status change with a reason is an `AlertDialog` built in the app, as the reason dialog on [`Dialog`](../components/dialog.md) is built. Put a `Spinner` with `data-icon="inline-start"` in the action, disable Cancel, and ignore the close while the save is pending.
- A switch in a grid is a `Switch` in a [`Table`](../components/table.md) cell, disabled while it saves. A refusal sets it back and shows an `Alert` with `variant="destructive"` above the table.
- A ticked task shows ticked straight away.
- A file's row shows a spinner while it uploads. Hold the save while `isUploading(files)`, and delete `stagedIds(files)` when the form closes unsaved.
