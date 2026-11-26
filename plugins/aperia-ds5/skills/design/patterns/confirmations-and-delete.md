# Confirmations and Delete

A confirmation asks people to approve a change that cannot be undone, such as deleting a record, before the app makes it. For a form or other content in a window, use a [Dialog](../components/dialog.md).

## Principles

- A confirmation opens as a small alert dialog from the button that starts the change, and nothing changes until people press its action. It asks the change as a question, says the consequence in one line, and ends with Cancel and the named action.
- While the change runs, the action shows a spinner and Cancel is disabled. A failed change shows its error above the buttons, such as "Prospect failed to delete. Try again.", and the confirmation stays open.
- A change that goes through closes the confirmation, and a toast states the result, such as "Prospect deleted." After a delete from a record's page, people land on its list.
- A confirmation opened from a small record's sheet sits over the sheet. Once the record is deleted, the sheet closes too.

## The app decides

- Which records people may delete.
- The words of the question, the consequence, and the action. See [Message Templates](../foundations/copy-templates.md).

## Choosing a confirmation

| Situation | Choice |
|---|---|
| Deleting or removing something, such as Delete Prospect, Remove Member, or Revoke Access | A destructive confirmation |
| A step that changes content without deleting a record, such as Apply Template, which replaces lines already there | A confirmation with the default action |
| Dropping what was typed in a form | "Discard Changes?", which a [`FormSheet`](../components/sheet-form.md) asks itself |
| A save | No confirmation. It goes through or is refused in place. |
| A change people can take back | No confirmation. It saves at once and offers Undo. See [Saving and Feedback](../foundations/saving-and-feedback.md). |
| A status change that needs a reason | The reason dialog. See [Dialog](../components/dialog.md). |

## Rules

### 1. Name the change, as a question

The action repeats the question's words, so people read what will happen before they press.

- **Do:** Ask "Delete Project?" and label the action "Delete Project".
- **Don't:** Write "Are you sure?", "Confirm Delete Project", or a bare "Delete", "OK", or "Yes".

### 2. Use the destructive color for removal

Delete, Remove, and Revoke take the destructive color, and a step that deletes no record, such as Apply Template, takes the default. The destructive color then always means removal.

- **Do:** Show Delete Project in the destructive color.
- **Don't:** Show Delete in the default color, or Apply Template in the destructive color.

### 3. Keep Delete on the record

A record has one Delete, where the record opens. A Delete on every row invites accidents. A note written inside a card is the exception. Its author deletes it from the note, and it still asks first, such as "Delete Note?". See [Tables](tables.md) for which records have a page.

- **Do:** Put a record page's Delete last of its page header's actions, and a small record's Delete at the start of its sheet's footer.
- **Don't:** Put a Delete button on every table row, or beside Save in the sheet's footer.

## Composition

- Build the confirmation from an [`AlertDialog`](../components/alert-dialog.md). `AlertDialogTitle` holds the question, `AlertDialogDescription` the consequence, and `AlertDialogCancel` and `AlertDialogAction` the buttons. A removal's action takes `variant="destructive"`.
- Return the delete's promise from the action's `onClick`, so the dialog shows the spinner and the error.
- After a delete from a record's page, navigate to the list the record came from, then call `toast("Prospect deleted.")`.
- A record page's Delete is the last of [`RecordActions`](../components/app-shell.md). `deleteBlocked` blocks it with a reason. See [Disabled With a Reason](../foundations/disabled-with-a-reason.md).
- A small record's Delete is a destructive [`Button`](../components/button.md) in an `AlertDialogTrigger`, placed in [`SheetForm`](../components/sheet-form.md)'s `start`. Close the sheet yourself once the delete went through. When the record cannot be deleted, disable the button inside a `ReasonTooltip` with the reason.
