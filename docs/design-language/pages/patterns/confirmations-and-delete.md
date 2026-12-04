# Confirmations and Delete

A confirmation asks users to approve a change that cannot be undone, such as deleting a record, before the app makes it.

## When to use

- Deleting or taking away saved data, such as Delete Prospect, Remove Member, or Revoke Access, takes a destructive confirmation.
- A step that replaces what someone entered without deleting a record, such as Apply Template, which replaces lines already there, takes a confirmation. Its action is destructive unless the step offers Undo.
- Dropping what was typed in a form takes "Unsaved Changes", which a [`SheetForm`](../components/sheet-form.md) asks itself.

## When not to use

- A form or other content in a window takes a [Dialog](../components/dialog.md).
- A save needs no confirmation. It goes through or is refused in place.
- A change users can take back needs no confirmation. It saves at once and offers Undo. See [Saving and Feedback](../foundations/saving-and-feedback.md).
- A status change that needs a reason takes the reason dialog. See [Alert Dialog](../components/alert-dialog.md).

## Principles

- **Nothing changes until users agree.** A confirmation opens from the button that starts the change, and only its action makes the change.
- **After a delete, users land where the record was listed.** Deleting from a record's page returns users to its list, so they never face an empty page.

## Behavior

- A confirmation is an [Alert Dialog](../components/alert-dialog.md). A failed delete says "Prospect failed to delete. Try again." above the buttons.
- A change that goes through closes the confirmation, and a toast says "Prospect deleted."
- A confirmation opened from a small record's sheet sits over the sheet. Once the record is deleted, the sheet closes too.

## The app decides

- Which records users may delete.
- The words of the title, the consequence, and the action. See [Message Templates](../foundations/copy-templates.md).

## Rules

### Name the change in the title and on the action

Title a deletion "Confirm Delete \<Item\>", with Delete as its action, and ask about another change with a question its action repeats, such as "Change to Demo?" with Change to Demo. Users then read what will happen before they press.

- **Do:** Title the dialog "Confirm Delete Project" and label its action "Delete".
- **Don't:** Write "Are you sure?", or label the action "OK", "Yes", "Confirm", or "Continue".

### Use the destructive color only when something is lost for good

An action takes the destructive color when it changes saved data or throws away work, and users cannot undo it right away. Deleting a record or a file, taking away someone's access, and discarding unsaved changes take it. Clearing filters, a selection, or a sort changes only what the screen shows, so it stays plain. So does removing a tag or a filter, which users can add back as it was. An archive with Undo or an easy restore is plain, and one with neither is destructive. Apply Template, which replaces lines someone entered, is destructive unless it offers Undo. Red on every remove teaches users to ignore it.

- **Do:** Show Delete Project, Remove Member, and Discard Changes in the destructive color.
- **Don't:** Show Delete Project in the default color, or Clear All and Reset Sort in the destructive color.

### Keep an item's Delete in its fixed place

An item's own view, its page header or its sheet's footer, holds its Delete. A row's Delete follows the row-actions rule on [Data Table](../components/data-table.md), and every Delete is confirmed.

- **Do:** Put a record page's Delete last of its page header's actions, and a small record's Delete at the start of its sheet's footer.
- **Don't:** Put a Delete beside Save in a sheet's footer, or delete from a row with no confirmation.

## Composition

- Build the confirmation from an [`AlertDialog`](../components/alert-dialog.md). `AlertDialogTitle` holds the title, `AlertDialogDescription` the consequence, and `AlertDialogCancel` and `AlertDialogAction` the buttons. A destructive action takes `variant="destructive"`.
- Return the delete's promise from the action's `onClick`. See [Alert Dialog](../components/alert-dialog.md).
- After a delete from a record's page, navigate to the list the record came from, then call `toast.success("Prospect deleted.")`.
- A record page's Delete is the last of [`RecordActions`](../components/app-shell.md). `deleteBlocked` blocks it with a reason. See [Disabled With a Reason](../foundations/disabled-with-a-reason.md).
- A small record's Delete is a destructive [`Button`](../components/button.md) in an `AlertDialogTrigger`, placed in [`SheetForm`](../components/sheet-form.md)'s `start`. Close the sheet yourself once the delete went through. When the record cannot be deleted, disable the button inside a `ReasonTooltip` with the reason.
