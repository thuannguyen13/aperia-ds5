# Errors and Validation

Errors and validation tell people what went wrong, in the place they were working, so they can fix it.

## Principles

- A field in error has a red border and a message under it that says what to enter. The message goes away as soon as the value changes.
- Pressing the save button shows the message of every field in error, and focus moves to the first one.
- The app removes spaces at the start and the end of a value before it checks and saves the value, except in a password. The field shows what was typed until the save goes through.

## The app decides

- Which fields people must fill, and each field's limits and format.
- Which checks need the server, such as whether a name is already in use.

## Choosing a place for an error

An error shows where the action happened. See [Message Templates](copy-templates.md) for failures, successes, and confirmations, and [Copy](copy.md) for the voice of every message.

| Situation | Where the error shows |
|---|---|
| A field holds a missing or wrong value | A message under the field, and the field's border turns red |
| A form or a dialog is refused, and no one field is at fault | A message above the buttons. No field turns red. See [Forms in Sheets](../patterns/forms-in-sheets.md). |
| A control that saves on change is refused, such as a switch in a grid | The control returns to its saved value, and an alert above the grid names the row, such as "Pipeline: Email could not be saved. Try again." |
| A confirmed action fails, such as a delete | A message inside the confirmation, which stays open. See [Confirmations and Delete](../patterns/confirmations-and-delete.md). |
| A file is refused in a drop zone | A message under the drop zone, beside the refused file |
| A card or a list cannot load its content | The empty state "Failed to Load" in its place, with Try Again. See [Empty States](empty-states.md). |
| Something holds for the whole page, such as an outage | An alert under the page header. See [Alert](../components/alert.md). |
| An action fails and nothing on screen holds it, such as a background job or a page the person has left | A toast that stays until it is closed, names what failed, and offers the fix, such as "Report export failed. Try again." See [Saving and Feedback](saving-and-feedback.md). |

## Rules

### Check on save, not while people type

Check every field when the save button is pressed. Check a field again as people leave it after it showed an error, so its message comes back if the value is still wrong. A check that needs the server runs with the save, and its message shows under the field it names, or above the buttons when it names no field. A check that saves people real work, such as whether a merchant ID is in use, can run when they leave the field.

- **Do:** Leave a field plain while someone types, such as "dana@north".
- **Don't:** Show "Enter a valid email address." after the first letter.

### Keep the save button enabled

Pressing the save button is what shows people each missing value under its field.

- **Do:** Let people press the save button with a field empty, and show what is missing under it.
- **Don't:** Disable the save button until every field is filled. People are left guessing why nothing happens.

### Prevent an error instead of reporting it

Stop a wrong value in the control where you can, so people never read an error for it.

- A pick replaces typing wherever the values are a known list.
- A date picker disables the dates outside the allowed range.
- A field with a length limit stops at the limit and shows its count. A note under the field says "\<Field\> is limited to \<N\> characters." when people type past it.
- A field that allows only some characters ignores the others, and a note under it says which it allows, such as "Only letters and numbers."
- A number typed outside its range returns to the nearest allowed value when people leave the field.

- **Do:** Disable the dates outside the allowed range in a date picker.
- **Don't:** Accept any date and refuse it when the form saves.

### Show an error where the action happened

Show an error under its field, above a form's or a dialog's buttons, or above the grid for a control that saves on change. People miss a toast that disappears while the form is still on screen, or they think the change was saved.

- **Do:** Name the row in an alert above a grid, such as "Pipeline: Email could not be saved. Try again."
- **Don't:** Show a toast that disappears while the form, grid, or file is still on screen.

### Turn a field red only when it is at fault

A refusal that no field caused shows as one message above the buttons, and every field stays as it was. People are not sent to fix a field that is not wrong.

- **Do:** Show one message above the buttons and leave the fields plain, such as "The email or password is incorrect."
- **Don't:** Turn every field red for one refusal that no field caused, such as both the email and the password fields.

### Keep a refused form open with what was typed

A form or a dialog that the server refuses stays open with everything people typed, so they fix the problem without starting again.

- **Do:** Keep the form open with its fields filled when the server refuses it, such as an Add Contact sheet.
- **Don't:** Close the form or clear its fields after a refusal.

### Use a toast only when nothing on screen holds the error

Use a toast for an error only when no place on screen is left for it, such as a background job or a page the person has left. The toast stays until it is closed, so no one misses it.

- **Do:** Name what failed and offer the fix, such as "Report export failed. Try again."
- **Don't:** Let an error toast close on its own.

### Name the field and the fix

A field's message names the field and says what to enter, so people know what to change.

- **Do:** Name the field and say what to enter, such as "Enter a valid email address."
- **Don't:** Name no field and no fix, such as "Invalid input." or "Something went wrong."

### Write one message for each known cause

Each known cause has its own message, so people learn what happened and not only that something did.

- **Do:** Refuse a large file with "Logo must be 2 MB or smaller." and an outage with "The file service is not responding. Try again in a few minutes."
- **Don't:** Show one message for several causes, such as "Something went wrong." for a refused file and a service that is down.

### Write the problem and the fix in set voices

State the problem in the third person and the passive voice, and the fix in the active imperative. Both use the present tense, so every error reads the same way and the fix is a command.

- **Do:** Write "The server could not be reached. Try again."
- **Don't:** Write "You entered the wrong password."

### Name a dialog's exit by what it does

A dialog that stops an operation has Cancel. A dialog that only informs has Close.

- **Do:** Put Close on a dialog that only informs, such as one that shows an import's results.
- **Don't:** Put Cancel on a dialog that only informs, since it has nothing to cancel.

## Reference

### Messages for a field

A field's message says what to enter, in a few words that name the field. Each kind of problem has one template.

| Problem | Template | Example |
|---|---|---|
| A field that people must fill and type in is empty | Enter \<a or the\> \<field\>. | Enter a name. |
| A pick that people must make is empty, such as a select, a date, a radio, or a file | Pick \<a or the\> \<field\>. | Pick a stage. |
| A group of checkboxes needs at least one | Pick at least one \<field\>. | Pick at least one channel. |
| A common format is wrong, such as an email address or a phone number | Enter a valid \<field\>. | Enter a valid email address. |
| A format of the app's own is wrong | Enter \<the field\> as \<pattern\>. | Enter the routing number as 9 digits. |
| A value is too short | Enter at least \<N\> characters. | Enter at least 8 characters. |
| A value is outside a limit | \<Field\> must be \<limit\>. | Logo must be 2 MB or smaller. |
| A value breaks a rule | The rule, stated neutrally | Merchant IDs only include letters and numbers. |
| Two fields must match | \<Fields\> do not match. | Passwords do not match. |
| A value is already in use | A \<record\> with this \<field\> already exists. | A contact with this email already exists. |

### Messages for a form or an action

A message that no field holds says what happened and how to recover. It adds why, or how to avoid the problem, only when people need it. Every message follows the writing rules above.

| Problem | Template | Example |
|---|---|---|
| The form is refused, and the app cannot tell which field is wrong | The problem, with no field blamed | The email or password is incorrect. |
| Something people cannot do | You cannot \<action\>. Then who can act, only when the person can reach them in the app. | You cannot deactivate yourself. · You cannot move yourself to a role without Settings. Ask another admin. |
| No access | You do not have access to \<action\>. The same message for everyone. | You do not have access to change rates. |
| The app or a device is the cause | The problem, then the fix | The file service is not responding. Try again in a few minutes. |
| An action did not complete | A failure message. See [Message Templates](copy-templates.md). | Failed to save changes. Try again. |

## Composition

- Check with `form.check(schema, draft)` from `useSheetForm` when the save is pressed. It shows each field's first message, moves focus to the first field in error, and checks those fields again on blur.
- Pass the server's refusal to `form.refused({ error, field? })`. With `field` it shows under that field, and without it above the buttons.
- Mark a field in error with `aria-invalid` on its control and a `FieldError` under it, inside its [`Field`](../components/field.md).
- Trim text values in the schema with zod's `z.string().trim()`, except a password.
- A confirmation that fails has an `AlertDialogAction` `onClick` that returns a rejecting Promise, and the dialog shows its `error`.
- An error that nothing on screen holds is `toast.error(message)`. A problem for the whole page is an `Alert` with `variant="destructive"`, as on [Alert](../components/alert.md).
