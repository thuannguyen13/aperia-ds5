# Forms in Sheets

A form in a sheet adds or edits a record without leaving the page.

## When to use

- Adding or editing a record, such as Add Contact or Edit Prospect.
- Reading a small record, such as an option, a note, a line item, or a task.
- Turning settings on and off, such as Notification Settings.

## When not to use

- Reading a record with its own related content, such as a prospect with contacts and activity, takes the record's own page.
- Deleting or removing something, or a step whose consequence users must know first, takes an [Alert Dialog](../components/alert-dialog.md). See [Confirmations and Delete](confirmations-and-delete.md).
- A short question that needs an answer before users go on takes a [Dialog](../components/dialog.md).
- Changing a record's status with a reason takes a small [Popover](../components/popover.md) in a table row, or an [Alert Dialog](../components/alert-dialog.md) with a reason field on a record's page or a board.
- Bringing records in from a file takes a small [Popover](../components/popover.md) under the Import button, then the review [Dialog](../components/dialog.md).

## Principles

- **A form keeps users on their page.** Adding or editing a record opens over the page, not in place of it, so users never lose their place.

## Behavior

- The sheet has the task's title, the form under it, and Cancel and the save button. In every other way, the form's sheet is a [Sheet](../components/sheet.md).
- Pressing the save button checks the form, then shows the working state while the save runs. See [Errors and Validation](../foundations/errors-and-validation.md) and [Saving and Feedback](../foundations/saving-and-feedback.md).
- A save that goes through closes the sheet, and a toast states the result. A refused save keeps the sheet open, as [Errors and Validation](../foundations/errors-and-validation.md) shows.
- Closing after typing shows "Unsaved Changes" first, whether by Cancel, the ×, Escape, or a click outside.
- Continue Editing keeps the sheet open with what was typed.
- Discard Changes closes the sheet.
- With nothing typed, the sheet closes at once.
- While the save runs, the sheet does not close.

## The app decides

- Which fields and sections a form has.
- Whether a form has a Delete, or a step before saving, such as an email's Preview.
- Which actions a role has, and so whether a sheet opens read-only. An action a person cannot use is hidden, or shown disabled with its reason. See [Disabled With a Reason](../foundations/disabled-with-a-reason.md).

## Choosing a sheet

The rules run in order, and the first one that fits decides.

| Rule, in order | Why |
|---|---|
| Use a sheet with a table of switches and no save button for settings, such as Notification Settings. | Each switch saves as it is flipped, so a save button would promise a step that does not exist. |
| Use a read-only sheet for a small record that the person may not change. | See the read-only rule on [Disabled With a Reason](../foundations/disabled-with-a-reason.md). |
| Use a wider sheet for rows of amounts that add up, such as an opportunity's line items. The record's page shows the lines read-only. | The lines need the width to line up with their totals. |
| Use the default sheet for every other record's form. | Users find the same form in the same place in every app. |

## Rules

### Use one form for each record

The form adds and edits the record wherever that happens, such as a list, a page, or a picker. Users learn one form for each record.

- **Do:** Open the same add form from a Prospect picker as from the prospects list.
- **Don't:** Add a smaller "quick add" form beside the full one.

### Indent a field under the checkbox that reveals it

When a checked checkbox reveals a field, show the field under it, indented to the start of the checkbox's label. The indent shows that the field belongs to the checkbox.

- **Do:** Indent the "Reminder date" field under "Remind me".
- **Don't:** Place the revealed field at the form's edge, as if it were a field of its own.

## Composition

- Build the sheet from a [`Sheet`](../components/sheet.md) with `SheetContent` and a `SheetHeader` holding the `SheetTitle`. Put [`SheetForm`](../components/sheet-form.md) under the header, directly or as the root of the app's own form component. `SheetForm` holds the form's body and footer, and checks for unsaved changes before the sheet closes.
- `guard={false}` on `SheetForm` turns its check off. `useBeforeClose`, in any part inside the sheet, adds the app's own check beside it, such as for an upload that is still running. Its check hears how users asked to close, `"cancel"`, `"close-button"`, `"escape"`, or `"outside"`, and returns false to keep the sheet open.
- `useSheetForm` holds the draft and its messages, and `useSheet` keys each opening. Check with `form.check(schema, draft)` before saving, and pass a refusal to `form.refused`. Close the sheet only once the save went through.
- Put the record's Delete in `SheetForm`'s `start`, and a step before saving in `beside`.
- Label an optional field "(Optional)". See [Copy](../foundations/copy.md) for how a label and a placeholder read.
- Rows that users add to and remove, such as line items or a record's contacts, sit on a titled card in any sheet, built as the titled card recipe of [`Card`](../components/card.md). Choosing a separation on [Surfaces and Elevation](../foundations/surfaces-and-elevation.md) says why.
- Indent a revealed field with `pl-6`, the width of the checkbox and its gap.
- Build a form section from `FieldSet`, `FieldLegend`, `FieldDescription`, and `FieldGroup` of [`Field`](../components/field.md):

```tsx
<div className="border-t pt-5 first:border-t-0 first:pt-0">
  <FieldSet>
    <FieldLegend variant="legend" className="mb-4 font-semibold">Portfolio</FieldLegend>
    <FieldDescription className="-mt-3">Optional line under the title</FieldDescription>
    <FieldGroup>{/* the section's fields */}</FieldGroup>
  </FieldSet>
</div>
```

- Build a length count from `FieldDescription` under the field it counts. Give the control the same `maxLength`, so the limit stops typing instead of refusing the save.

```tsx
{max !== undefined && value.length >= max * 0.9 && (
  <FieldDescription className="text-right tabular-nums">
    {value.length.toLocaleString("en-US")} / {max.toLocaleString("en-US")}
  </FieldDescription>
)}
```
- A small record's Delete, when the sheet has one, sits apart at the start of the footer, as the rule on Delete's fixed place on [Confirmations and Delete](confirmations-and-delete.md) sets.
