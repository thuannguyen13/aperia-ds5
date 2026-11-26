# Buttons and Actions

Each action sits in a set place and takes a set button type, so people find the same action in the same place everywhere. See [Button](../components/button.md) for the button itself.

## Principles

- The same action takes the same button type and sits in the same place on every screen.
- In a row of actions, the primary action is last, at the end of the line.
- Each area of the screen with its own actions has one main button. The other actions are quieter.

## The app decides

- Which actions a page, a card, or a row has.
- Which action is primary in each area.

## Choosing a button type

An area is a part of the screen with its own actions, which is a page header, a card, a sheet, or a dialog. Ask these questions in order and stop at the first yes.

| Question, in order | Type | Example |
|---|---|---|
| Is it the one action that this area exists for? | Primary | Save, Add Prospect |
| Does it delete, remove, or revoke? | Destructive | Delete, Remove Member, Revoke Access |
| Does it take people somewhere else? | Link | Go to Pipeline |
| Is it repeated on every row, or part of another control? | Ghost | A row's Edit icon, the close (×) of a dialog or sheet |
| None of the above | Outline | Cancel, Edit, Export, Add in a card header, and View All, which opens a sheet |

## Rules

### 1. Use one primary button per area

A list toolbar belongs to its page header's area, so a list page has one Primary across its header and its toolbar, which is the toolbar's Add. An area with no main action has no Primary button, and its other actions are Outline.

- **Do:** Make Save the one Primary button of a sheet, with Cancel in Outline.
- **Don't:** Put two Primary buttons side by side, such as Save and Save and Add Another, or a Primary button in a card whose only action is Add.

### 2. Choose the type by asking the questions in order

Stop at the first yes in Choosing a button type, so the same action has the same type on every screen. See [Confirmations and Delete](confirmations-and-delete.md) 2 for the one exception.

- **Do:** Make Cancel beside Save an Outline button, and View All an Outline button.
- **Don't:** Pick a type for its look, such as Ghost for Cancel beside Save.

## Reference

### Where an action sits

| Place | Where its actions sit | See |
|---|---|---|
| Page header | On the title's line, the page's actions first and the record's after them | [Page Header](page-header.md) |
| List | At the right end of the list toolbar, after Sort | [List Toolbar](list-toolbar.md) |
| Card | At the right of the card's header | [Cards and Tiles](cards-and-tiles.md) |
| Sheet | In the footer, Cancel then the save button at the right | [Forms in Sheets](forms-in-sheets.md) |
| Dialog | At the bottom right, Cancel then the action | [Confirmations and Delete](confirmations-and-delete.md) 1 |
| Table row | At the end of the row, in a More actions menu, or directly when the row has 2 actions or fewer | [Tables](tables.md) 3 |

## Composition

- A button's type is the `variant` of [`Button`](../components/button.md), in the order of the questions. `default` is Primary, followed by `destructive`, `link`, `ghost`, and `outline`.
- An icon-only button is the Icon Button example on `Button`, which gives it its tooltip and accessible name, and the reason while it is disabled.
- A record's actions are [`RecordActions`](../components/app-shell.md) in `PageHeader`'s `menu`. A sheet's footer is [`SheetForm`](../components/sheet-form.md). A confirmation's buttons are `AlertDialogCancel` and `AlertDialogAction` of an [`AlertDialog`](../components/alert-dialog.md).
