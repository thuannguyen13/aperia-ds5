# Errors and Validation

Errors follow one pattern across the interface, so users always know what went wrong and how to fix it.

## Principles

- **Users hear about problems when they save.** Fields are checked on save, not while users type, so nobody is interrupted mid-entry.
- **Every error points forward.** A message tells users what to change, not only that something failed, so they can always finish the task.
- **Errors stay neutral.** Messages state the rule and never blame users, so they stay focused on the task.

## Behavior

### Interaction

- A field in error shows a message under it that says what to enter. The message goes away as soon as the value changes.
- Pressing the save button shows the message of every field in error, and focus moves to the first one.
- A field that showed an error is checked again as users leave it, so its message comes back if the value is still wrong.
- The app removes spaces at the start and the end of a value before it checks and saves the value, except in a password. The field shows what was typed until the save goes through.
- A form with every field correct saves, and [Saving and Feedback](saving-and-feedback.md) says how the result shows.

## The app decides

- Which fields users must fill, and each field's limits and format.
- Which checks need the server, such as whether a name is already in use.

## Choosing a place for an error

An error shows where the action happened. See [Message Templates](copy-templates.md) for failures, successes, and confirmations, and [Copy](copy.md) for the voice of every message.

| Situation | Where the error shows | Why |
|---|---|---|
| A field holds a missing or wrong value | A message under the field, and the field's border turns red | Users fix the value where they typed it. |
| A form or a dialog is refused, and no one field is at fault | A message above the buttons. No field turns red. The form or dialog stays open with what was typed. See [Forms in Sheets](../patterns/forms-in-sheets.md). | Nothing typed is lost, and no field is blamed for a problem it did not cause. |
| A control that saves on change is refused, such as a switch in a grid | The control returns to its saved value, and an alert above the grid names the row, such as "Pipeline: Email could not be saved. Try again." | The control shows what is saved, and the message stays beside the work. |
| A confirmed action fails, such as a delete | A message inside the confirmation, which stays open. See [Confirmations and Delete](../patterns/confirmations-and-delete.md). | Users can try again without starting over. |
| A file is refused in a drop zone | A message under the drop zone, beside the refused file | Users read the refusal beside the file they dropped. |
| A card or a list cannot load its content | The empty state "Failed to Load" in its place, with Try Again. See [Empty States](empty-states.md). | The rest of the page still works. |
| Something holds for the whole page, such as an outage | An alert under the page header. See [Alert](../components/alert.md). | Users read it before they start working on the page. |
| An action fails and nothing on screen holds it, such as a background job or a page users have left | A toast that stays until it is closed, names what failed, and offers the fix, such as "Report export failed. Try again." See [Saving and Feedback](saving-and-feedback.md). | No place is left on screen to show it. |

## Rules

### Keep the save button enabled

Let users press the save button while a field is empty or wrong, because pressing it shows each field's message. This holds for an import with no row set to import too. A disabled save button gives users no clue what is missing.

- **Do:** Let users press Save with a required field empty, then show "Enter a name." under it.
- **Don't:** Disable the save button until every field is filled.

### Prevent an error instead of reporting it

Where a control can stop a wrong value, stop it there, so users never read an error for it:

- Offer a pick in place of typing when the values are a known list.
- Disable the dates outside the allowed range in a date picker.
- Stop a field with a length limit at the limit and show its count. When users reach the limit, show "\<Field\> is limited to \<N\> characters." under it.
- Ignore the characters a field does not allow, and say under it which it allows, such as "Only letters and numbers."
- Return a number typed outside its range to the nearest allowed value when users leave the field.

- **Do:** Offer a select of the allowed values, such as a state, in place of a text field.
- **Don't:** Accept any date and refuse it when the form saves.

### Turn a field red only when it is at fault

A refusal that no field caused shows as one message above the buttons, and every field stays as it was. Users are not sent to fix a field that is not wrong.

- **Do:** Show one message above the buttons and leave the fields plain, such as "The email or password is incorrect."
- **Don't:** Turn every field red for one refusal that no field caused, such as both the email and the password fields.

### Use a toast only when nothing on screen holds the error

This covers a background job, or a page users have left. While the form, grid, or file is still on screen, users miss a toast that closes, or take the change as saved. An error toast stays until users close it.

- **Do:** Name what failed and offer the fix, such as "Report export failed. Try again."
- **Don't:** Show a form's error in a toast while the form is open, or let an error toast close on its own.

### Name the field and the fix

Write a field's message from its template under Messages for a field. A message with neither leaves users hunting for what to change.

- **Do:** Write "Enter a valid email address." under Email.
- **Don't:** Write "Invalid input." or "Something went wrong."

### Write one message for each known cause

This holds for a field, a form, and a failure toast. Users can fix only a cause the message names.

- **Do:** Refuse a large file with "Logo must be 2 MB or smaller." and an outage with "The file service is not responding. Try again in a few minutes."
- **Don't:** Show one message for several causes, such as "Something went wrong." for a refused file and a service that is down.

### Write the problem neutrally and the fix as a command

State the problem in the third person, the passive voice, and the present tense, and the fix as a command, as in "The file could not be uploaded. Try again." Three kinds of message differ. An instruction is a command alone. A problem the app or a device causes is active, as in "The file service is not responding." A refusal speaks to users, as in "You cannot deactivate yourself."

- **Do:** Write "The server could not be reached. Try again."
- **Don't:** Make users the cause, such as "You entered the wrong password."

## Reference

### Messages for a field

A field's message says what to enter, in a few words that name the field. Each kind of problem has one template.

| Problem | Template | Example |
|---|---|---|
| A field that users must fill and type in is empty | Enter \<a or the\> \<field\>. | Enter a name. |
| A pick that users must make is empty, such as a select, a date, a radio, or a file | Pick \<a or the\> \<field\>. | Pick a stage. |
| A group of checkboxes needs at least one | Pick at least one \<field\>. | Pick at least one channel. |
| A common format is wrong, such as an email address or a phone number | Enter a valid \<field\>. | Enter a valid email address. |
| A format of the app's own is wrong | Enter \<the field\> as \<pattern\>. | Enter the routing number as 9 digits. |
| A value is too short | Enter at least \<N\> characters for \<field\>. | Enter at least 8 characters for the password. |
| A value is outside a limit | \<Field\> must be \<limit\>. | Logo must be 2 MB or smaller. |
| A value breaks a rule | The rule, stated neutrally | Merchant IDs only include letters and numbers. |
| Two fields must match | \<Fields\> do not match. | Passwords do not match. |
| A value is already in use | A \<record\> with this \<field\> already exists. | A contact with this email already exists. |

### Messages for a form or an action

A message that no field holds says what happened and how to recover. It adds why, or how to avoid the problem, only when users need it. Every message follows the writing rules above.

| Problem | Template | Example |
|---|---|---|
| The form is refused, and the app cannot tell which field is wrong | The problem, with no field blamed | The email or password is incorrect. |
| Something users cannot do | You cannot \<action\>. Then who can act, only when the person can reach them in the app. | You cannot deactivate yourself. · You cannot move yourself to a role without Settings. Ask another admin. |
| No access | You do not have access to \<action\>. The same message for everyone. | You do not have access to change rates. |
| The app or a device is the cause | The problem, then the fix | The file service is not responding. Try again in a few minutes. |
| An action did not complete | A failure message. See [Message Templates](copy-templates.md). | Failed to save changes. Try again. |

## Composition

- Check with `form.check(schema, draft)` from `useSheetForm` when the save is pressed. It shows each field's first message, moves focus to the first field in error, and checks those fields again on blur.
- Pass the server's refusal to `form.refused({ error, field? })`. With `field` it shows under that field, and without it above the buttons.
- Mark a field in error with `aria-invalid` on its control and a `FieldError` under it, inside its [`Field`](../components/field.md).
- Trim text values in the schema with zod's `z.string().trim()`, except a password.
- A confirmation that fails has an `AlertDialogAction` `onClick` that returns a rejecting Promise, and the dialog shows its `error` above the buttons. Set `error` to the failure template's words. Left out, it reads as the action's label and "failed. Try again."
- An error that nothing on screen holds is `toast.error(message)`. A problem for the whole page is an `Alert` with `variant="destructive"`, as on [Alert](../components/alert.md).
- A check that needs the server runs with the save. Its message shows under the field it names, or above the buttons when it names no field. A check that saves users real work, such as whether a merchant ID is in use, can run when they leave the field.
