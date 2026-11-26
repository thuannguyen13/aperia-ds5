# Disabled With a Reason

A disabled control tells people why it cannot be used right now. An action that a role can never take is left out instead of disabled. See [Message Templates](copy-templates.md) for the words of a reason.

## Principles

- A disabled button, switch, row, or chip opens its reason in a tooltip. The tooltip opens on hover, on keyboard focus, and on a tap.
- A disabled field shows its reason in a line under it for as long as it is disabled, and its placeholder stays.
- A blocked menu item stays in its place in the menu, and its reason opens beside it. Selecting it does nothing, and the menu stays open.
- A blocked Delete stays where it would be, as a header button, a menu item in More actions, or the Delete in a sheet.
- An action that is left out leaves no gap. The actions around it close up and keep their order.

## The app decides

- Which reason a control gives, when the fixed phrases do not cover it.
- Which field waits on another, and what its line says to do first.

## Choosing a way to block an action

Whether people see an action depends on why they cannot take it.

| Situation | Choice |
|---|---|
| The person's role can never take the action, such as a role that never deletes prospects | Leave the action out everywhere it would show, such as a header button, a menu item, an Add row in a combobox, or Add in an empty state |
| The action is blocked on this record or at this moment, such as a record in use, a field that waits on another, or a closed record | Show the control disabled, with its reason |
| A rule stops this one person, such as an admin taking Roles away from their own role | Show the control disabled, with its reason, such as "You cannot remove your own role's access to Roles." |
| A form's save, or an import with no row set to import, waits on input | Keep the button enabled, and refuse in place when it is pressed. See [Errors and Validation](errors-and-validation.md). |
| The person's role may read a record but never change or delete it | Show the record with no Edit, no Delete, and no banner |
| The person may delete a small record but not change it, such as an option | Open its sheet read-only, with Delete |
| The person may neither change nor delete an option, and its row shows everything about it | The row does not open |
| The person reaches an action anyway, such as through a link or after their role changed | Refuse the save in place with "You do not have access to \<action\>." See [Message Templates](copy-templates.md). |

A value that a person may not see is hidden by its shape, such as $XX,XXX. See [Money and Numbers](money-and-numbers.md) 3. An empty state never hints at permissions. See [Empty States](empty-states.md) 7.

## Rules

### 1. Say why, every time

Give every disabled control its reason. A control with no reason to give has no tooltip, such as a field in a read-only sheet or a switch whose value is still loading.

- **Do:** Give a disabled Delete the reason "This item is in use and cannot be deleted."
- **Don't:** Leave a disabled Save button with no explanation. People have to guess what is missing.

### 2. Keep a blocked control reachable

A control disabled the plain way takes neither the pointer nor the keyboard focus, so a tooltip placed on it never opens. A control that has a reason takes both, so people on a keyboard or a screen reader hear the reason too.

- **Do:** Wrap the disabled control in `ReasonTooltip`, as the Icon Button example on [`Button`](../components/button.md) does.
- **Don't:** Put a plain tooltip on a button that has the `disabled` attribute.

### 3. Use the fixed phrase as it is

Use these three phrases word for word, with nothing added, when a record or option is in use:

- "This item is in use and cannot be deleted."
- "This item is in use and cannot be changed."
- "This item is in use and cannot be removed."

When some of several selected records cannot be deleted, Delete Selected is disabled. Its reason gives the count of blocked records, in one of two forms.

- "1 of the selected merchants is in use and cannot be deleted."
- "2 of the selected merchants are in use and cannot be deleted."

See [Selecting Rows](../patterns/selecting-rows.md).

- **Do:** Write "This item is in use and cannot be deleted." exactly.
- **Don't:** Write "This item cannot be deleted because it is used by 3 opportunities", or add a "so" clause that names what uses it.

### 4. Put a field's reason under it

Put a field's reason in a line under the field, in place of its usual description. A field that waits on another pick says what to do first, and the line goes away once the field is enabled.

- **Do:** Show "Pick a prospect first." under a disabled Contact field with the placeholder "Pick a contact".
- **Don't:** Write the reason into the placeholder, or disable a field with nothing said.

### 5. Leave out what a role can never do

Leave out an action that a role can never take, so no one keeps meeting an action that never works for them.

- **Do:** Leave Delete out of the record's actions for a role that never deletes.
- **Don't:** Show a disabled Delete that says "You do not have access to delete prospects." on every record, or a banner that says the record is read-only.

### 6. Show a record read-only to someone who cannot change it

Open a small record that a person may read but not change in a read-only sheet. Its fields are disabled and Close takes the place of the save button, so no one types a change that cannot be saved.

- **Do:** Open a small record's sheet with its fields disabled and Close in place of Save.
- **Don't:** Open an editable form that refuses the save with "You do not have access to edit contacts."

## Composition

- `ReasonTooltip` wraps anything that cannot be picked, removed, or changed, such as a chip, a row of a [`Combobox`](../components/combobox.md), or a `Switch` in a grid. Its `reason` is the tooltip. With no reason it renders its content as it is.
- A disabled icon button shows its reason as its tooltip. See the Icon Button example on [`Button`](../components/button.md).
- [`RecordActions`](../components/app-shell.md) blocks Delete with `deleteBlocked`, or an action with `blocked`, which is its reason. It leaves out Edit without `onEdit`, Delete without `onDelete`, and any `false` entry in `actions`.
- `BlockedMenuItem` is a blocked item in any `DropdownMenu`. Its `reason` opens beside it, and it refuses its own select.
- A field's line is a `FieldDescription` under the control, with its `id` in the control's `aria-describedby`. `MoneyField`, `FileDrop`, and `FilePicker` take `reason` themselves.
- Leave an Add row out of a `Combobox`, and the action out of an `Empty`, for a role that can never add.
- A read-only sheet is `SheetForm` with `readOnly`. Closing it never asks Discard Changes?.
