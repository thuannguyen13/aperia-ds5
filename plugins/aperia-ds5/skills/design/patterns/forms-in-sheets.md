# Forms in Sheets

A form in a sheet adds or edits a record without leaving the page. To confirm an action, use an [Alert Dialog](../components/alert-dialog.md).

## Principles

- The sheet has a header with the task's title, the form under it, and a footer with Cancel and the save button. The fields scroll, and the footer stays. On a phone, the sheet takes the full width and height.
- Pressing the save button checks the form, then shows the working state while the save runs. See [Errors and Validation](../foundations/errors-and-validation.md) and [Saving and Feedback](../foundations/saving-and-feedback.md).
- A save that goes through closes the sheet, and a toast states the result. See [Errors and Validation](../foundations/errors-and-validation.md) for a refused save.
- Closing after typing asks "Discard Changes?" first.
- A small record's Delete, when the sheet has one, sits apart at the start of the footer. See [Confirmations and Delete](confirmations-and-delete.md) 3.
- A read-only sheet shows disabled fields, with Close in place of Cancel and the save button.

## The app decides

- Which fields and sections a form has.
- Whether a form has a Delete, or a step before saving, such as an email's Preview.
- Which actions a role has, and so whether a sheet opens read-only. An action a person cannot use is hidden, or shown disabled with its reason. See [Disabled With a Reason](../foundations/disabled-with-a-reason.md).

## Choosing a container

| Situation | Choice |
|---|---|
| Adding or editing a record, such as Add Contact or Edit Prospect | A sheet with the record's form |
| Editing rows of amounts that add up, such as an opportunity's line items | A wider sheet with a titled card for each group of lines. The record's page shows the lines read-only. |
| Reading a record with its own related content, such as a prospect with contacts and activity | The record's own page |
| Reading a small record, such as an option, a note, a line item, or a task | Its sheet, read-only when the person may not change it |
| Deleting or removing something, or a step whose consequence people must know first | A confirmation. See [Confirmations and Delete](confirmations-and-delete.md). |
| A short question that needs an answer before people go on | A [Dialog](../components/dialog.md) |
| Changing a record's status with a reason | A small panel under the status from a table row, or the reason dialog from the record's page or a board drop |
| Turning settings on and off, such as Notification Settings | A sheet with a table of switches and no save button, because each switch saves as it is flipped |
| Bringing records in from a file | A small panel under the Import button, then the review dialog |

## Rules

### 1. Use one form for each record

The form adds and edits the record wherever that happens, such as a list, a page, or a picker. People learn one form for each record.

- **Do:** Open the same add form from a Prospect picker as from the prospects list.
- **Don't:** Add a smaller "quick add" form beside the full one.

### 2. Split a long form with sections

A long form groups its fields under section titles, each with a divider across the sheet. A sheet of line items is the one exception, and it uses a titled card for each group.

- **Do:** Put a section title and a divider across the sheet over each group, such as Details and Portfolio.
- **Don't:** Put boxes or cards inside the sheet to group fields.

### 3. Indent a field under the checkbox that reveals it

When a checked checkbox reveals a field, show the field under it, indented to the start of the checkbox's label. The indent shows that the field belongs to the checkbox.

- **Do:** Indent the "Reminder date" field under "Remind me".
- **Don't:** Place the revealed field at the form's edge, as if it were a field of its own.

## Composition

- Build the sheet from [`FormSheet`](../components/sheet-form.md) around `SheetForm`, which holds the form's body and footer. Never build a form sheet from a raw [`Sheet`](../components/sheet.md).
- `useSheetForm` holds the draft and its messages, and `useSheet` keys each opening. Check with `form.check(schema, draft)` before saving, and pass a refusal to `form.refused`. Close the sheet only once the save went through.
- Put the record's Delete in `SheetForm`'s `start`, and a step before saving in `beside`.
- Label an optional field "(Optional)". See [Copy](../foundations/copy.md) for how a label and a placeholder read.
- A wider sheet is a `FormSheet` with `className="data-[side=right]:sm:max-w-6xl"`, and a titled card for each group of lines, built as the titled card recipe of [`Card`](../components/card.md).
- Indent a revealed field with `pl-6`, the width of the checkbox and its gap.
- Build a form section from `FieldSet`, `FieldLegend`, `FieldDescription`, and `FieldGroup` of [`Field`](../components/field.md):

```tsx
<div className="-mx-4 border-t px-4 pt-5 first:border-t-0 first:pt-0">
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
