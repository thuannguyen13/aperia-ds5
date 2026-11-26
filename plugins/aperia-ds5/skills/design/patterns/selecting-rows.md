# Selecting Rows

Selecting rows lets people tick several records in a table and act on all of them at once, such as Export Selected or
Delete Selected. See [Tables](tables.md) for the table itself.

## Principles

- A checkbox starts every row, and Select all sits in the column headings. Select all shows a dash while only some of
  the rows on the page are selected.
- Ticking the first row swaps the list's own actions for the selection bar, which holds the count, Clear Selection, and
  the actions on the selected rows. Clearing the last row brings the list's actions back.
- The selection stays while people move between pages or change the sort. The bar's count includes the selected rows on
  other pages.
- Export Selected downloads the selected records, and Edit Selected opens a sheet that sets one field to one value on
  every one of them. Both keep the selection.
- Delete Selected asks first, with the count in the question, such as "Delete 3 Merchants?". The records are gone
  afterward, so the selection clears.
- When some selected records cannot be deleted, Delete Selected stays in the bar, disabled, with a reason that counts
  the blocked records. See [Disabled With a Reason](../foundations/disabled-with-a-reason.md).

## The app decides

- Which of the three actions the selection bar has.
- Which fields Edit Selected can change, such as Stage or Owner. They are the fields that take one value on many
  records.
- Whether the selection also clears on a new page, for a list that people work through one page at a time, such as a
  queue to review.

## Rules

### 1. Add checkboxes only for an action on several rows

A list with no action for selected rows has no checkboxes, so a checkbox always leads somewhere.

- **Do:** Bring up the actions on the selected rows as soon as a row is ticked.
- **Don't:** Add checkboxes to a list that has nothing to do with a ticked row.

### 2. Name the count in the selection bar

People see what they are about to act on when the count sits beside the actions.

- **Do:** Show the count and the actions together, such as "2 selected" beside Delete Selected.
- **Don't:** Keep Export and Delete in the toolbar, grayed out until a row is ticked, or show the count only in the
  footer.

### 3. Keep the search, filters, and Sort in reach

The selection bar takes the place of the list's actions and nothing else, so people can still narrow or reorder the
list while rows are selected.

- **Do:** Show the selection bar at the toolbar's right end, with the search beside it.
- **Don't:** Swap the whole toolbar for the selection bar. A new search then means clearing the selection first.

### 4. Select the rows on the page shown

Select all ticks the rows people can see.

- **Do:** Let Select all tick the rows in view, such as 4 of 57.
- **Don't:** Let one tick select all 57 records, most of them on pages no one has opened.

### 5. Clear the selection when the search or filters change

Every selected row stays one that people can see, and the bar's count matches the rows in view.

- **Do:** Clear the selection when a search narrows the list.
- **Don't:** Keep rows selected after a search or a filter hides them. Delete Selected would then remove records that
  no one can see.

## Composition

- Build the list from `useDataTable`, `DataTableContent`, and `DataTablePagination`, from `aperia-ds5/data-table`.
  [`DataTable`](../components/data-table.md) has no selection bar. `useDataTable` holds the selection.
- The checkbox column is the first column, built from [`Checkbox`](../components/checkbox.md).
- Clear the selection with `table.resetRowSelection()` in the search's and the filters' `onChange`.
- A row that opens its record keeps `opensOnClick`, which ignores a click on the checkbox.
- Edit Selected opens `FormSheet` with `SheetForm`, titled with the count, such as "Edit 3 Merchants", and submitted
  with "Save Changes". Its first field is a `Select` of the fields that can change together. The second field is the
  control that the record's own sheet uses for the chosen field.
- Delete Selected opens an `AlertDialog` titled "Delete 3 Merchants?", with the action "Delete 3 Merchants". Its
  description reads "This permanently deletes the 3 selected merchants." See
  [Message Templates](../foundations/copy-templates.md) for the toast that follows.
- A blocked Delete Selected is `disabled`, inside `ReasonTooltip`. Build the reason with `plural` from
  `aperia-ds5/format`.

```tsx
{
  id: "select",
  header: ({ table }) => (
    <Checkbox
      aria-label="Select All on This Page"
      checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
      onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
    />
  ),
  cell: ({ row }) => (
    <Checkbox
      aria-label={`Select ${row.original.name}`}
      checked={row.getIsSelected()}
      onCheckedChange={(value) => row.toggleSelected(!!value)}
    />
  ),
  enableSorting: false,
  enableHiding: false,
}
```

### Selection bar

Build the selection bar in the app from `Button` and `ReasonTooltip`, and pass it to `ListToolbar` as `actions` while a
row is selected. The bar is one element, so on a phone it takes the toolbar's first row, and its actions wrap under the
count. The actions are Outline, and Delete Selected is Destructive. The bar has no Primary button.

```tsx
<ListToolbar
  search={search}
  filters={filters}
  sort={sort}
  actions={
    selected.length > 0 ? (
      <div role="toolbar" aria-label="Selected merchants" className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium tabular-nums">{selected.length} selected</span>
        <Button variant="ghost" onClick={() => table.resetRowSelection()}>
          Clear Selection
        </Button>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={exportSelected}>
            <DownloadIcon data-icon="inline-start" />
            Export Selected
          </Button>
          <Button variant="outline" onClick={() => setEditing(true)}>
            Edit Selected
          </Button>
          <ReasonTooltip reason={blocked}>
            <Button variant="destructive" disabled={Boolean(blocked)} onClick={() => setConfirming(true)}>
              Delete Selected
            </Button>
          </ReasonTooltip>
        </div>
      </div>
    ) : (
      listActions
    )
  }
/>
```
