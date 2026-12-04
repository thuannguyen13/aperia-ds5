# Message Templates

Messages follow the templates of Aperia's UI Style Guide, so users recognize at once what a message means.

## Principles

- **A message names the real thing.** It uses the record's name as users know it, never a table or a column name, so users know exactly what changed.
- **A success says what was done to what.** It names the item and the action, so users can confirm the result at a glance.
- **Every message is a finished sentence.** It ends with its full stop or question mark, so it reads as a complete thought, not a fragment.

## The app decides

- The glossary word of each record, written \<Item\> in a template.
- Which fix an instruction offers, such as "Try again."

## Choosing a template

See [Copy](copy.md) for the rules behind the wording.

Angle brackets mark what you fill in. \<Action\> is a present-tense verb. Examples such as "Acme Renewal" stand for any record.

| Situation | Template | Example |
|---|---|---|
| An action did not complete | \<Action\> failed. · \<Item\> failed to \<action\>. · Failed to \<action\>. | Request failed. · Profile failed to update. · Failed to download document. |
| A failure that users must act on | The failure, then an instruction | Request failed. Resubmit the request. · Failed to save changes. Try again. |
| A failure with a known cause | The failure, the cause in the passive voice, then an instruction | Failed to save notification settings. The server could not be reached. Try again. |
| A card or list could not load | Failed to \<Action\>, with no item, as an empty state's title. The card or list around it names the item. | Failed to Load |
| An action went through | \<Item\> \<past-tense action\>. | Note added. · Case created. · Card status updated. · Transaction removed. |
| A warning about a state that limits what users get | \<What is true\>, so \<the effect\>. \<Instruction\>, only when users can act. | Multiplier is 0, so this line adds no revenue. Set a multiplier to count it. |
| More results than can be shown | Too many results to display. Narrow your criteria and search again. | |
| A button or file at work | Its own label, disabled, with a spinner. No "Saving…" or "Uploading…". | |
| A field or a form is refused | See [Errors and Validation](errors-and-validation.md) | |
| Nothing yet, or a search or filter finds nothing | See [Empty States](empty-states.md) | |
| An item that cannot be deleted, changed, or removed | See the fixed phrases on [Disabled With a Reason](disabled-with-a-reason.md) | |
| A disabled control whose cause is not on screen | The field's hint says what to do. When the cause is in view, say nothing more. | To remove a product, first remove its line items. |
| A missing value, an empty optional pick, or a hidden amount | See [Empty States](empty-states.md) and [Money and Numbers](money-and-numbers.md) | |

A failure message adds a time stamp, as in "Request failed on 10/13/2020 02:40:32 PM.", only when asked for. A success message never uses "has been", "successfully", or more than the result. [Saving and Feedback](saving-and-feedback.md) says when a success shows and where toasts show, and [Errors and Validation](errors-and-validation.md) says where a failure shows.

## Rules

### Use the template's words

Fill in the angle brackets and change nothing else. A reworded template makes one situation read two ways.

- **Do:** Fill in the template, such as "Profile failed to update." from \<Item\> failed to \<action\>.
- **Don't:** Add words the template does not have, such as "Your note has been successfully added!" where the template gives "Note added."

## Reference

### Confirmations

Each part of a confirmation takes these words. [Confirmations and Delete](../patterns/confirmations-and-delete.md) says when to ask.

| Part | Template | Example |
|---|---|---|
| Title | Confirm Delete \<Item\> for a deletion, and \<Action\> \<Item\>? for another change | Confirm Delete Contact · Change to Demo? |
| Message | The record and what happens to it, plus a consequence only when users must know it first (data lost, cannot be undone, other records affected) | You are changing Acme Renewal from Discovery to Demo. · This permanently deletes Acme Renewal and its 4 tasks. |
| Buttons | Cancel · Delete for a deletion, and Cancel · \<Action\> \<Item\> for another change | Cancel · Delete · Cancel · Change to Demo |

- The message names the record, so a wrong pick shows.
- A deletion says "This permanently deletes \<the record\>[ and \<what goes with it\>]."
- When the count is known, the title and the message match it, as in "Confirm Delete 3 Merchants" and "This permanently deletes 3 merchants."
- The action takes the color that [Confirmations and Delete](../patterns/confirmations-and-delete.md) sets for it.

### Unsaved changes

Use these words exactly, even when part of the work already saved. The message never names the form, what saved, or how users left it.

| Case | Title | Message | Buttons |
|---|---|---|---|
| One form, with its record visible behind it | Unsaved Changes | You have unsaved changes. Do you want to discard your changes? | Continue Editing · Discard Changes |
| Several records are open, and the changed one may be hidden | Unsaved Changes | You have unsaved changes in a \<Name\>. This will close all \<Names\> without saving. Do you want to discard your changes? | Continue Editing · Discard Changes |
| Several records are open, and which ones changed is unknown | Unsaved Changes | This will close all \<Names\> without saving. Do you want to discard any changes you may have in a \<Name\>? | Continue Editing · Discard Changes |

## Composition

- Build a confirmation from [`AlertDialog`](../components/alert-dialog.md). `AlertDialogTitle` holds "Confirm Delete Contact", `AlertDialogDescription` holds the message, and `AlertDialogCancel` and `AlertDialogAction` are the two buttons.
- `SheetForm`, and a `Dialog` with `dirty`, show Unsaved Changes themselves, with the wording of one form.
- Use `EmptyTitle` and `EmptyDescription` for an empty state, and `NoResults` when a search or filters match nothing.
- Use `ReasonTooltip` and the Icon Button example on [`Button`](../components/button.md) for why something is disabled, `Spinner` in a working button that keeps its label, and `HIDDEN_MONEY` from `aperia-ds5/format`.
- A message follows the voice and the case rules of [Copy](copy.md).
