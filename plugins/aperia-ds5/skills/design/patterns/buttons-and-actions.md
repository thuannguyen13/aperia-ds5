# Buttons and Actions

Buttons and Actions sets where each action sits and which button type it takes, so people find the same action in the same place everywhere. See [Button](../components/button.md) for the button itself.

## Principles

- A page's actions sit on its page header's title line, with the primary action last. A record's actions follow them.
- A record's actions run in one order. Edit comes first, then the other actions, then the actions that end the record's work, and Delete comes last. A record page shows three or fewer as buttons. With more, the first two stay buttons and the other actions fold into a More actions menu, Delete included. On a phone, every record action folds.
- A list's actions, such as Import and Add Prospect, sit at the right end of its toolbar, after Sort. While the list is empty, every action that adds moves to the middle of the empty state. See [List Toolbar](list-toolbar.md).
- A card's Add sits at the right of its header. While the card is empty, Add moves to the middle of the empty state, and the header has none. A row in a card shows a button only when its click is already taken, such as a task's Edit beside its checkbox.
- A sheet's footer and a dialog end with Cancel, then the action, at the right. A dialog's action is named after the change, such as "Delete Project", not OK. A small record's Delete sits at the start of the sheet's footer, away from Save. See [Forms in Sheets](forms-in-sheets.md) and [Confirmations and Delete](confirmations-and-delete.md).
- A table row's actions sit in a More actions menu at the end of the row, with up to two frequent actions as icon buttons before it. The row opens its record, so no row has an Open or View button. See [Tables](tables.md).

## The app decides

- Which actions a page, a card, or a row has.
- Which action is primary in each area.

## Choosing a button type

An area is a part of the screen with its own actions, which is a page header, a card, a sheet, or a dialog. Ask these questions in order and stop at the first yes.

| Question, in order | Type | Example |
|---|---|---|
| Is it the one action that this area exists for? | Primary | Save, Add Prospect |
| Does it delete, remove, or revoke? | Destructive | Delete, Remove Member, Revoke Access |
| Does it take people somewhere else? | Link | View All |
| Is it repeated on every row, or part of another control? | Ghost | A row's Edit icon, the close (×) of a dialog or sheet |
| Is it a removable filter chip? | Secondary | A filter chip on a phone |
| None of the above | Outline | Cancel, Edit, Export, and Add in a card header |

## Rules

### 1. Use one primary button per area

A list toolbar belongs to its page header's area, so a list page has one Primary across its header and its toolbar, which is the toolbar's Add. An area with no main action has no Primary button, and its other actions are Outline.

- **Do:** Make Save the one Primary button of a sheet, with Cancel in Outline.
- **Don't:** Put two Primary buttons side by side, such as Save and Save and Add Another, or a Primary button in a card whose only action is Add.

### 2. Choose the type by asking the questions in order

Stop at the first yes in Choosing a button type, so the same action has the same type on every screen. A confirmation's action is the one exception. It is Destructive when it deletes, removes, or revokes, because the color warns before the click. See [Confirmations and Delete](confirmations-and-delete.md).

- **Do:** Make Cancel beside Save an Outline button and View All a Link button.
- **Don't:** Pick a type for its look, such as Secondary for Cancel or Ghost for Export in a page header.

## Composition

- A button's type is the `variant` of [`Button`](../components/button.md), in the order of the questions. `default` is Primary, followed by `destructive`, `link`, `ghost`, `secondary`, and `outline`.
- An icon-only button is the Icon Button example on `Button`, which gives it its tooltip and accessible name, and the reason while it is disabled.
- A record's actions are [`RecordActions`](../components/app-shell.md) in `PageHeader`'s `menu`. A sheet's footer is [`SheetForm`](../components/sheet-form.md). A confirmation's buttons are `AlertDialogCancel` and `AlertDialogAction` of an [`AlertDialog`](../components/alert-dialog.md).
