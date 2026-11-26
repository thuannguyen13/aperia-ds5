# Message Templates

Message templates give each message an app shows the same words every time it asks, warns, refuses, fails, succeeds, or has nothing to show. They follow Aperia's User Interface Style Guide V4.3.

## Principles

- Every message is a complete sentence with its full stop, or a question with its question mark. A message's title is in Title Case like any heading.
- A confirmation has a title that names the action and the record, a message about the record, and two buttons.
- A message that names a record uses the record's glossary word, never a table or a column name.
- A success message names the item and the action done to it.

## The app decides

- The glossary word of each record, written \<Item\> in a template.
- Which fix an instruction offers, such as "Try again."

## Choosing a template

See [Copy](copy.md) for the rules behind the wording.

Angle brackets mark what you fill in. \<Action\> is a present-tense verb. Examples such as "Acme Renewal" stand for any record.

| Situation | Template | Example |
|---|---|---|
| An action did not complete | \<Action\> failed. · \<Item\> failed to \<action\>. · Failed to \<action\>. | Request failed. · Profile failed to update. · Failed to download document. |
| A failure that people must act on | The failure, then an instruction | Request failed. Resubmit the request. · Failed to save changes. Try again. |
| A failure with a known cause | The failure, the cause in the passive voice, then an instruction | Failed to save notification settings. The server could not be reached. Try again. |
| A card or list could not load | Failed to \<Action\>, with no item, as an empty state's title. The card or list around it names the item. | Failed to Load |
| An action went through | \<Item\> \<past-tense action\>. | Note added. · Case created. · Card status updated. · Transaction removed. |
| More results than can be shown | Too many results to display. Narrow your criteria and search again. | |
| A button or file at work | Its own label, disabled, with a spinner. No "Saving…" or "Uploading…". | |
| A field or a form is refused | See [Errors and Validation](errors-and-validation.md) | |
| Nothing yet, or a search or filter finds nothing | See [Empty States](empty-states.md) | |
| An item that cannot be deleted, changed, or removed | See [Disabled With a Reason](disabled-with-a-reason.md) 3 | |
| A disabled control whose cause is not on screen | The field's hint says what to do. When the cause is in view, say nothing more. | To remove a product, first remove its line items. |
| A missing value, an empty optional pick, or a hidden amount | See [Empty States](empty-states.md) 9 and [Money and Numbers](money-and-numbers.md) 3 | |

A failure message adds a time stamp, as in "Request failed on 10/13/2020 02:40:32 PM.", only when asked for. A success message never uses "has been", "successfully", or more than the result.

## Rules

### 1. Use the template's words

Reword a template only for a business reason the app has recorded. A reworded template makes one situation read two ways.

- **Do:** Write "Profile failed to update." from \<Item\> failed to \<action\>.
- **Don't:** Write "Your note has been successfully added!" where the template gives "Note added."

## Reference

### Confirmations

Use a confirmation for an action that is hard to undo, or for an action that changes something people cannot see.

| Part | Template | Example |
|---|---|---|
| Title | \<Action\> \<Item\>? | Delete Contact? · Change to Demo? |
| Message | The record and what happens to it, plus a consequence only when people must know it first (data lost, cannot be undone, other records affected) | You are changing Acme Renewal from Discovery to Demo. · This permanently deletes Acme Renewal and its 4 tasks. |
| Buttons | Cancel · \<Action\> \<Item\> | Cancel · Delete Contact · Cancel · Change to Demo |

- The message names the record, so a wrong pick shows.
- A deletion says "This permanently deletes \<the record\>[ and \<what goes with it\>]."
- When the count is known, the title and the message match it, as in "Delete 3 Merchants?" and "This permanently deletes 3 merchants."
- The action's color is the one on [Confirmations and Delete](../patterns/confirmations-and-delete.md) 2.

### Unsaved changes

Use these words exactly, even when part of the work already saved. The message never names the form, what saved, or how people left it.

| Case | Title | Message | Buttons |
|---|---|---|---|
| One form, with its record visible behind it | Discard Changes? | What you entered in this form is lost. | Continue Editing · Discard Changes |
| Several records are open, and the changed one may be hidden | Discard Changes? | You have unsaved changes in a \<Name\>. This will close all \<Names\> without saving. Do you want to discard your changes? | Continue Editing · Discard Changes |
| Several records are open, and which ones changed is unknown | Discard Changes? | This will close all \<Names\> without saving. Do you want to discard any changes you may have in a \<Name\>? | Continue Editing · Discard Changes |

## Composition

- Build a confirmation from [`AlertDialog`](../components/alert-dialog.md). `AlertDialogTitle` holds "Delete Contact?", `AlertDialogDescription` holds the message, and `AlertDialogCancel` and `AlertDialogAction` are the two buttons.
- `SheetForm` asks Discard Changes? itself, with the wording of one form.
- Use `EmptyTitle` and `EmptyDescription` for an empty state, and `NoResults` when a search or filters match nothing.
- Use `ReasonTooltip` and the Icon Button example on [`Button`](../components/button.md) for why something is disabled, `Spinner` in a working button that keeps its label, and `HIDDEN_MONEY` from `aperia-ds5/format`.
