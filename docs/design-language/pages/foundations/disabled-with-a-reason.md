# Disabled With a Reason

Disabled controls follow one pattern across the interface, so users always learn why an action is unavailable.

## Principles

- **A blocked action stays where users expect it.** It keeps its place, disabled, so users find it and learn why they cannot use it now.
- **"Not now" differs from "never".** An action users can never take is left out, and one they cannot take right now shows disabled with its reason, so the screen offers only what users can reach.
- **A removed action leaves no hole.** The actions around it close up and keep their order, so the layout still looks complete.

## Behavior

- A disabled button, switch, row, or chip opens its reason in a tooltip. The tooltip opens on hover, on keyboard focus, and on a tap.
- On a touch screen, a tap opens a reason and it stays open until a tap elsewhere closes it, because a finger cannot hover.
- A blocked menu item stays in its place in the menu. Its reason opens beside it. Selecting the item does nothing, and the menu stays open.

## The app decides

- Which reason a control gives, when the fixed phrases do not cover it.
- Which field waits on another, and what its line says to do first.

## Choosing a way to block an action

Whether users see an action depends on why they cannot take it. See [Message Templates](copy-templates.md) for the words of a reason. The rules below also cover a record that is read-only.

| Rule | Why |
|---|---|
| Show the control disabled, with its reason, when the action is blocked on this record or now, such as a record in use or a field that waits on another. | The action works elsewhere, so users need to know what to change. |
| Show the control disabled, with its reason, when a rule stops one user, such as an admin taking Roles away from their own role. The reason reads "You cannot remove your own role's access to Roles." | A hidden action would look broken to the one user who needs it explained. |
| Keep a form's save enabled, as the rule on keeping the save button enabled on [Errors and Validation](errors-and-validation.md) says. | A disabled save hides what is missing. |
| Open an option's sheet read-only, as the rule on showing a small record read-only below says, when users may delete a small record but not change it, such as an option. | Users reach Delete, and the fields show that nothing in them changes. |
| Do not open an option's row when users may neither change nor delete it and the row shows everything about it. | A sheet would show only what the row already shows. |
| Refuse the save in place with "You do not have access to \<action\>." when users reach an action anyway, such as through a link or after their role changed. See [Message Templates](copy-templates.md). | The refusal is the one place users see that the action is blocked. |

A value users may not see follows the rule on hiding an amount with its shape on [Money and Numbers](money-and-numbers.md). An empty state follows the rule on never saying who to ask on [Empty States](empty-states.md).

## Choosing a place for a reason

| Rule | Why |
|---|---|
| Show the reason in a tooltip over a disabled button, a row of a list, a chip, or a switch. | The control stays in its place, and hover, keyboard focus, or a tap opens the reason. |
| Show the reason in a tooltip beside a blocked item in a menu, such as Delete in a record's More actions menu. | The item keeps its place in the menu, and the menu stays open when users point at it. |
| Show the reason in a line under a disabled field, in place of its usual description. | Users read the reason with the field, and the placeholder keeps saying what goes in it. |

## Rules

### Give a disabled control its reason

This holds for every control users could use once something changes. A control with nothing to explain takes no tooltip, such as a field in a read-only sheet or a switch whose value is still loading.

- **Do:** Give Delete the reason "This item is in use and cannot be deleted."
- **Don't:** Disable a button with no tooltip, so users guess what is missing.

### Keep a blocked control reachable

A control disabled the plain way takes neither the pointer nor the keyboard focus, so a tooltip placed on it never opens. A control that has a reason takes both, so users on a keyboard or a screen reader hear the reason too.

- **Do:** Let a blocked control take keyboard focus, so its reason opens on focus.
- **Don't:** Put a tooltip on a control that takes neither the pointer nor focus, such as a button with the `disabled` attribute.

### Use the fixed phrase as it is

Use these three phrases word for word, with nothing added, when a record or option is in use:

- "This item is in use and cannot be deleted."
- "This item is in use and cannot be changed."
- "This item is in use and cannot be removed."

When some of several selected records cannot be deleted, disable Delete Selected and give the count of blocked records in its reason, in one of two forms.

- "1 of the selected merchants is in use and cannot be deleted."
- "2 of the selected merchants are in use and cannot be deleted."

- **Do:** Write "This item is in use and cannot be deleted." exactly.
- **Don't:** Write "This item cannot be deleted because it is used by 3 opportunities", or add a "so" clause that names what uses it.

### Put a field's reason under it

A field that waits on another pick says what to do first, and its line goes away once the field is enabled. The placeholder keeps saying what goes in the field.

- **Do:** Show the reason under the disabled field and keep its placeholder, such as "Pick a prospect first." under a disabled Contact field.
- **Don't:** Write the reason into the placeholder, or disable a field with nothing said.

### Leave out an action users can never take

This covers an action users' role never allows and an action a kind of record never supports. A control that can never turn on only adds clutter.

- **Do:** Leave Delete out of a record's actions for a role that can never delete.
- **Don't:** Show a disabled Delete on every record with "You do not have access to delete prospects."

### Show a small record read-only to users who cannot change it

Open it in a read-only sheet, with its fields disabled and Close in place of the save button, so users never type a change that cannot be saved. When users may delete the record, the sheet keeps Delete.

- **Do:** Open an option users may not change with its fields disabled, Close in place of Save, and Delete when they may delete it.
- **Don't:** Open an editable form that refuses the save with "You do not have access to edit contacts."

## Composition

- `ReasonTooltip` wraps anything that cannot be picked, removed, or changed, such as a chip, a row of a [`Combobox`](../components/combobox.md), or a `Switch` in a grid. Its `reason` is the tooltip. With no reason it renders its content as it is.
- A disabled button is a `disabled` [`Button`](../components/button.md) inside a `ReasonTooltip`, never inside a plain tooltip. `ReasonTooltip` makes it reachable, as the rule on keeping a blocked control reachable asks.
- [`RecordActions`](../components/app-shell.md) blocks Delete with `deleteBlocked`, or an action with `blocked`, which is its reason. It leaves out Edit without `onEdit`, Delete without `onDelete`, and any `false` item in `actions`.
- `IN_USE_DELETE` holds the deleted phrase, which `deleteBlocked` uses. Write the changed and removed phrases as they are above.
- `BlockedMenuItem` is a blocked item in any `DropdownMenu`. Its `reason` opens beside it, and it refuses its own select.
- A field's line is a `FieldDescription` under the control, with its `id` in the control's `aria-describedby`. `MoneyField`, `FileDrop`, and `FilePicker` take `reason` themselves.
- Leave an Add row out of a `Combobox`, and the action out of an `Empty`, for a role that can never add.
- A read-only sheet is `SheetForm` with `readOnly`. Closing it never shows Unsaved Changes.
