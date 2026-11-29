# Data Table

A data table helps people find and work through a long list of records, with search, filters, Sort, and pages already in their usual places.

## When to use

Use a data table when all of these hold:
- The list is what the page is for, because people come to find a record in it.
- Every record has the same kinds of values, so each column holds one kind, such as a stage or a volume.
- The list can grow past one screen, so people need to search, filter, sort, or page through it.

It fits an app's main lists, such as Prospects, Asset Requests, or an audit log. A short list fits only when people also search it. Otherwise it is a Table.

## When not to use

- For records that belong to another record and show whole, such as an opportunity's line items or a settings list, use a [Table](table.md). A table has no search, filters, Sort, or pages, because people read every row.
- For records that people move between stages, shown as columns of cards, use the [List Toolbar](list-toolbar.md) over a board. A data table draws a table only, and its toolbar holds a Board / Table switch for an app that offers both.
- For a short list inside a card that only sorts, use the Sort button alone. See [Sort](../patterns/sort.md).

## Principles

- In a list whose rows people select, ticking a row puts the count and the actions on the selected rows in place of the list's own actions. The search, filters, and Sort stay.

## Behavior

### Layout and sizing

- The toolbar and the footer sit on the page, and the table sits in a white box between them. The toolbar shows only the parts the app turns on.
- A wide table scrolls sideways inside its white box, on a phone too, and the page stays still.
- Plain text in a cell ends in "…" past 320 wide, and a badge or a button stays whole, as in a [Table](table.md). See the long-text rule on [Screen Sizes](../foundations/screen-sizes.md).
- On a phone, the toolbar folds to the search with Filter and Sort as icon buttons. The list's actions come first. See [List Toolbar](list-toolbar.md).
- A list with no rows at all shows only its empty state in the white box, with no toolbar, headings, or footer.

### Interaction

- Search narrows the rows as people type and ignores capitals. It looks in every column, or in the one column the app names.
- Search finds a row by the text its cells show and by the values they store. A Volume shown as "$482,150" is found by "$482", "482,150", or "482150".
- Search ignores accents, punctuation, and the spaces around the text, as list search does. The spaces between words count.
- The list returns to page 1 after a new search, filter, or sort.
- Sort sets the list's one order. When headings sort too, pressing a heading sorts by that column, first in the column's own direction and then in the other. A heading never returns the list to its default order, and Sort does.
- A heading and Sort show the same sort at once, and a pressed heading keeps focus. A screen reader hears each sorting heading as ascending, descending, or not sorted.
- Columns, when the list has it, opens a list of checkboxes with a column in each. The list stays open while people tick several, and Escape closes it and returns focus to Columns. A column the app locks is not listed.
- A row that opens its record takes a click anywhere on it, or Enter or Space while it has focus. A click on a control in the row, such as its checkbox or its More actions menu, belongs to that control.
- A row that opens is one Tab stop, and the controls inside it are Tab stops of their own after it. A screen reader reads it by the label the app gives it, or by its cells when the app gives none.
- Clear Filters empties the search and every filter at once, and the message goes with them. Focus is then on no control, so it returns to the start of the page.

### States and feedback

| State | What people see | What people can do |
|---|---|---|
| Rows | The toolbar, the rows in a white box, and the count and pages under them | Search, filter, sort, move between pages, and open a row |
| Narrowed | Only the rows that the search and filters leave, with the count of those | Change or clear the search and filters |
| No results | The toolbar stays. The box holds "No Results" and a line that names the search or the filters, and the footer is gone | Change the search or filters. With filters on, press Clear Filters |
| No rows at all | The empty state alone, with an icon, the title "No Merchants" from the noun, the app's line, and its buttons that add records | Add records with those buttons |
| Selected | A stronger fill on each row that the app's checkbox column selects | Act on the rows, as the app builds it |

## The app decides

- Which columns the table has, and which of them the list searches, filters, and sorts by.
- Which filter form the list uses. See [Filters](../patterns/filters.md).
- The list's own buttons, and the line and buttons of its empty state.
- Whether rows have checkboxes for an action on several of them. Such a list is built from the parts and looks the same.
- Whether a row opens its record, and the name a screen reader reads for it.
- Which actions a row has. See the row-actions rule on [Tables](../patterns/tables.md).
- What shows while the rows load or fail to load. See [Loading](../foundations/loading.md).

## Options

### Toolbar parts

Each part is optional, and a list with none of them shows only its table and footer.

| Part | Shows | For |
|---|---|---|
| `search` | A search field that names what it searches | A list whose rows people look up by a name or an ID |
| `filters` | One Filter button, or fixed controls with `form: "simple"` | A list whose columns people narrow |
| `sort` | One Sort button | A list whose order people change |
| `actions` | The list's buttons at the right end, the primary last | Add Merchant, Import, Export |
| `columnsMenu` | A Columns menu before Sort | A list with more columns than fit, where people choose which to see |

### Column headings

| Heading sort | Headings | For |
|---|---|---|
| `false` | Plain text | A list that people sort from Sort, such as Merchants by Volume |
| `true` | The headings that `sort` names sort the table too, sharing Sort's one sort | A list whose people also sort by pressing a heading |

## Choosing a heading

| Rule | Why |
|---|---|
| Sort from the toolbar's Sort, and leave `headingSort` off. | A heading and Sort set one sort, so each shows the other's change. Sort is the default way to sort. |

## Choosing a column set

The rules run in order.

| Rule | Why |
|---|---|
| Set `columnsMenu` on a table that has more columns than fit, where people choose which to see. | People hide the columns they do not need, so the rest fit. |
| Leave `columnsMenu` off on every other table. | The menu only shows and hides columns. It saves no view and keeps no column order. |

## Rules

### Put the data table straight on the page

When a list page holds a data table, put it under the page header in the page column. The data table draws its own white box, with the toolbar and the footer on the page, so a card around it draws a box in a box.

- **Do:** Put the data table under the page header, such as Merchants.
- **Don't:** Wrap the data table in a [Card](card.md).

### Select the rows on the page shown

Nothing then happens to a record that people have not seen.

- **Do:** Let Select all tick the rows in view, such as 4 of 57.
- **Don't:** Let one tick select all 57 records, most of them on pages no one has opened.

### Clear the selection when the search or filters change

A new search or filter can hide selected rows. Clearing the selection means every selected row is one people can see.

- **Do:** Clear the selection when a search narrows the list.
- **Don't:** Keep rows selected after a search or a filter hides them. Delete Selected would then remove records that
  no one can see.

## Composition

- Import `DataTable` from `aperia-ds5/data-table`, which also re-exports TanStack Table. Its `columns` are TanStack column definitions.
- Each filter field's `id` and each sort option's `value` is a column's id.
- `noun` names the records, as `["merchant", "merchants"]`. The count under the table and the title of the empty state read it, so "3 merchants" and "No Merchants" do not say "rows".
- A column of numbers takes `meta: { align: "right" }`, which moves the heading with its numbers. See [Money and Numbers](../foundations/money-and-numbers.md).
- A column with no `cell` shows its value as text that ends in "…" past a set width. `meta: { cellClassName }` sets a wider cap.
- A row that opens its record takes `onRowOpen`, with `rowLabel` naming what identifies the record, such as "Open Northwind Payments".
- A row's actions are the last column, in a More actions menu. A column of checkboxes is a column of [`Checkbox`](checkbox.md) with "Select All" in its heading.
- A column that the Columns menu leaves out, such as the checkboxes or the row's actions, takes `enableHiding: false`. A column that search skips takes `enableGlobalFilter: false`.
- Search finds each value as it is stored, a number also as `money` writes it, and a day or a `Date` also as `formatDate` writes it, both from `aperia-ds5/format`. A column whose cells show other text, such as a label for a stored code, takes `meta: { searchText }`, a function that returns that text for a record.
- `empty` sets the empty state's title, line, icon, and buttons, in the toolbar's order. See the empty-list rules on [Empty States](../foundations/empty-states.md).
- A control only the app needs, such as a Board / Table switch, goes in the toolbar's `children`.
- Build from the parts for a different layout, actions on the selected rows, or state that the app keeps, such as server paging.
- `useDataTable` holds the state, and `DataTableToolbar`, `DataTableContent`, and `DataTablePagination` take its table. Leave out the toolbar and footer when `isDataTableEmpty(table)` is true.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:16b8fc0d1fce -->

Guidance: [Tables](../patterns/tables.md)

## Usage

```tsx
import { DataTable } from "aperia-ds5/data-table"
```

```tsx
<DataTable
  columns={columns}
  data={merchants}
  noun={NOUN}
  search={{ placeholder: "Search merchants" }}
  filters={{ fields: filterFields }}
  sort={sortFields}
/>
```

## Examples

The examples share this code.

```tsx
import { MoreHorizontal } from "lucide-react"
import {
  type SortOption,
  type FilterField,
  Checkbox,
  Badge,
  DropdownMenu,
  DropdownMenuTrigger,
  Button,
  DropdownMenuContent,
  DropdownMenuItem,
} from "aperia-ds5"
import { type ColumnDef, type DataTableFeatures } from "aperia-ds5/data-table"

type Merchant = {
  id: string
  merchant: string
  status: "active" | "review" | "closed"
  email: string
  volume: number
}

const merchants: Merchant[] = [
  {
    id: "m1",
    merchant: "Harbor Coffee",
    status: "active",
    email: "ops@harborcoffee.com",
    volume: 482150,
  },
  {
    id: "m2",
    merchant: "Northside Hardware",
    status: "review",
    email: "billing@northsidehw.com",
    volume: 129400,
  },
  {
    id: "m3",
    merchant: "Lumen Pharmacy",
    status: "active",
    email: "finance@lumenrx.com",
    volume: 903220,
  },
  {
    id: "m4",
    merchant: "Parkway Auto",
    status: "closed",
    email: "owner@parkwayauto.com",
    volume: 58710,
  },
  {
    id: "m5",
    merchant: "Blue Fern Florist",
    status: "active",
    email: "hello@bluefern.com",
    volume: 76300,
  },
  {
    id: "m6",
    merchant: "Summit Outfitters",
    status: "active",
    email: "accounts@summitout.com",
    volume: 344980,
  },
  {
    id: "m7",
    merchant: "Cedar Street Deli",
    status: "review",
    email: "cedar.deli@gmail.com",
    volume: 41250,
  },
  {
    id: "m8",
    merchant: "Orbit Electronics",
    status: "active",
    email: "ar@orbitelec.com",
    volume: 1208400,
  },
  {
    id: "m9",
    merchant: "Maple Dental Group",
    status: "active",
    email: "office@mapledental.com",
    volume: 265100,
  },
  {
    id: "m10",
    merchant: "Tidewater Books",
    status: "closed",
    email: "shop@tidewaterbooks.com",
    volume: 19870,
  },
  {
    id: "m11",
    merchant: "Granite Fitness",
    status: "active",
    email: "front@granitefit.com",
    volume: 158320,
  },
  {
    id: "m12",
    merchant: "Copper Kettle Bakery",
    status: "review",
    email: "orders@copperkettle.com",
    volume: 63440,
  },
]

const statusVariant = {
  active: "secondary",
  review: "outline",
  closed: "destructive",
} as const

const columns: ColumnDef<DataTableFeatures, Merchant>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableHiding: false,
  },
  { accessorKey: "merchant", header: "Merchant" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue<Merchant["status"]>("status")
      return (
        <Badge variant={statusVariant[status]} className="capitalize">
          {status}
        </Badge>
      )
    },
  },
  { accessorKey: "email", header: "Email" },
  {
    accessorKey: "volume",
    header: "Volume",
    meta: { align: "right" },
    cell: ({ row }) => (
      <span className="tabular-nums">
        {new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 0,
        }).format(row.getValue("volume"))}
      </span>
    ),
  },
  {
    id: "actions",
    enableHiding: false,
    enableGlobalFilter: false,
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label="More actions">
            <MoreHorizontal />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            onClick={() => navigator.clipboard.writeText(row.original.email)}
          >
            Copy Email
          </DropdownMenuItem>
          <DropdownMenuItem>View Merchant</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
]

const filterFields: FilterField[] = [
  {
    id: "status",
    label: "Status",
    type: "enum",
    all: "All statuses",
    options: [
      { value: "active", text: "Active" },
      { value: "review", text: "Review" },
      { value: "closed", text: "Closed" },
    ],
  },
  { id: "volume", label: "Volume", type: "money" },
]

const sortFields: SortOption[] = [
  { value: "merchant", label: "Merchant" },
  { value: "volume", label: "Volume", starts: "desc" },
]

const NOUN = ["merchant", "merchants"] as const

const base = {
  columns,
  data: merchants,
  noun: NOUN,
  search: { placeholder: "Search merchants" },
  filters: { fields: filterFields },
  sort: sortFields,
}
```

### Default

A list with search, filters, Sort, and pages.

```tsx
import { DataTable } from "aperia-ds5/data-table"

export function DataTableDemo() {
  return <DataTable {...base} />
}
```

### Many Rows

More rows than one page holds, with Previous and Next.

```tsx
import { DataTable } from "aperia-ds5/data-table"

const manyMerchants: Merchant[] = Array.from({ length: 57 }, (_, i) => {
  const base = merchants[i % merchants.length]
  return {
    ...base,
    id: `m${i + 1}`,
    merchant: `${base.merchant} #${Math.floor(i / merchants.length) + 1}`,
    volume: Math.round(base.volume * (0.6 + ((i * 37) % 80) / 100)),
  }
})

export function DataTableManyRows() {
  return <DataTable {...base} data={manyMerchants} />
}
```

### Simple Filters

Each filter is a fixed control on the toolbar, instead of one Filters button.

```tsx
import { DataTable } from "aperia-ds5/data-table"

export function DataTableSimpleFilters() {
  return (
    <DataTable {...base} filters={{ fields: filterFields, form: "simple" }} />
  )
}
```

### With Actions

The list's own buttons sit at the right end of the toolbar, the primary last.

```tsx
import { Download, Plus } from "lucide-react"
import { Button } from "aperia-ds5"
import { DataTable } from "aperia-ds5/data-table"

export function DataTableWithActions() {
  return (
    <DataTable
      {...base}
      actions={
        <>
          <Button variant="outline">
            <Download data-icon="inline-start" />
            Export
          </Button>
          <Button>
            <Plus data-icon="inline-start" />
            Add Merchant
          </Button>
        </>
      }
    />
  )
}
```

### Search One Column

A search that looks in one column only.

```tsx
import { DataTable } from "aperia-ds5/data-table"

export function DataTableSearchOneColumn() {
  return (
    <DataTable
      {...base}
      search={{ placeholder: "Search emails", column: "email" }}
    />
  )
}
```

### Plain Columns

Columns with no filters or Sort, so the toolbar holds only search.

```tsx
import { DataTable } from "aperia-ds5/data-table"

export function DataTablePlainColumns() {
  return (
    <DataTable
      columns={[
        { accessorKey: "merchant", header: "Merchant" },
        { accessorKey: "email", header: "Email" },
        { accessorKey: "volume", header: "Volume" },
      ]}
      data={merchants}
      noun={NOUN}
      search={{ placeholder: "Search merchants" }}
    />
  )
}
```

### Heading Sort

A heading and the Sort button set one sort, so each shows the other's change.

```tsx
import { DataTable } from "aperia-ds5/data-table"

export function DataTableHeadingSort() {
  return (
    <DataTable
      {...base}
      headingSort
      columns={[
        { accessorKey: "merchant", header: "Merchant" },
        { accessorKey: "email", header: "Email" },
        {
          accessorKey: "volume",
          header: "Volume",
          meta: { align: "right" },
          cell: ({ row }) => (
            <span className="tabular-nums">
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
                maximumFractionDigits: 0,
              }).format(row.getValue<number>("volume"))}
            </span>
          ),
        },
      ]}
    />
  )
}
```

### With Columns Menu

The Columns menu before Sort, which shows and hides columns.

```tsx
import { DataTable } from "aperia-ds5/data-table"

export function DataTableWithColumnsMenu() {
  return <DataTable {...base} columnsMenu />
}
```

### Empty

A list with no rows at all shows its empty state alone, with no toolbar or headings. The title comes from `noun`.

```tsx
import { DataTable } from "aperia-ds5/data-table"

export function DataTableEmpty() {
  return <DataTable {...base} data={[]} />
}
```

### Empty With Actions

`empty` sets the title, the line under it, and the buttons that add records, side by side.

```tsx
import { Upload, Plus } from "lucide-react"
import { Button } from "aperia-ds5"
import { DataTable } from "aperia-ds5/data-table"

export function DataTableEmptyWithActions() {
  return (
    <DataTable
      {...base}
      data={[]}
      empty={{
        description: "Merchants you add or import show up here.",
        actions: (
          <>
            <Button variant="outline">
              <Upload data-icon="inline-start" />
              Import
            </Button>
            <Button>
              <Plus data-icon="inline-start" />
              Add Merchant
            </Button>
          </>
        ),
      }}
    />
  )
}
```

### No Results

A search or filters that match nothing keep the toolbar, so people can change them, and show No Results with Clear Filters.

```tsx
import { DataTable } from "aperia-ds5/data-table"

export function DataTableNoResults() {
  return <DataTable {...base} />
}
```

### Hand Built

Built from the parts with `useDataTable`: a toolbar with an Export button that reads the selection, the table, and the pages.

```tsx
import { Download } from "lucide-react"
import { Button } from "aperia-ds5"
import {
  useDataTable,
  isDataTableEmpty,
  DataTableToolbar,
  DataTableContent,
  DataTablePagination,
} from "aperia-ds5/data-table"

function BuildYourOwnExample() {
  const table = useDataTable({ columns, data: merchants })
  const selected = table.getFilteredSelectedRowModel().rows.length
  // With no rows at all, the empty state stands alone: no toolbar and no footer.
  const empty = isDataTableEmpty(table)

  return (
    <div className="w-full">
      {!empty && (
        <DataTableToolbar
          table={table}
          search={{ placeholder: "Search merchants" }}
          filters={{ fields: filterFields }}
          sort={sortFields}
          noun={NOUN}
          actions={
            <Button variant="outline" disabled={!selected}>
              <Download data-icon="inline-start" />
              Export {selected || ""}
            </Button>
          }
        />
      )}
      <DataTableContent table={table} noun={NOUN} />
      {!empty && <DataTablePagination table={table} noun={NOUN} />}
    </div>
  )
}

export function DataTableHandBuilt() {
  return <BuildYourOwnExample />
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` (required) | `ColumnDef<DataTableFeatures, TData>[]` |  | TanStack column definitions: which fields show, how cells render, and which columns hide. |
| `data` (required) | `TData[]` |  | The rows, one object for each row. |
| `noun` | `readonly [string, string]` |  | What a row is, one and many, for the count under the table: ["merchant", "merchants"]. |
| `search` | `{ placeholder: string; column?: string }` |  | The list's search: `placeholder`, and `column` to look in one column only. Left out, no search. |
| `filters` | `{ fields: readonly FilterField[]; form?: ListFilters["form"] }` |  | What the list filters by (`FilterField`, each `id` a column's id) and `form`: `advanced` or `simple`. |
| `sort` | `readonly SortOption[]` |  | What the list sorts by (`SortOption`, each `value` a column's id), in one Sort button. |
| `actions` | `React.ReactNode` |  | The list's own buttons, such as Export or Add Merchant, at the toolbar's right end with the primary last. |
| `columnsMenu` | `boolean` | `false` | The Columns menu in the toolbar, which shows and hides columns. Off by default. |
| `headingSort` | `boolean` | `false` | Lets the column headings that `sort` names sort the table too, as one sort shared with the Sort button. Off by default. |
| `empty` | `{ icon?: React.ReactNode; title?: React.ReactNode; description?: React.ReactNode; actions?: React.ReactNode }` |  | What the list shows with no rows at all: `title`, `description`, `icon` and `actions`, each optional. The title is "No [Items]" from `noun` when left out. |
| `onRowOpen` | `(row: Row<DataTableFeatures, TData>) => void` |  | Opens a row's record: a click on the row, or Enter or Space on it, calls it with the row (`row.original` is the record). A click on a control in the row, such as its checkbox, a link or its More actions menu, stays the control's. |
| `rowLabel` | `(row: Row<DataTableFeatures, TData>) => string` |  | The name screen readers read for a row that opens, such as the record's name. Its cells' text when left out. |
| `children` | `React.ReactNode` |  | More controls for the toolbar's slot, before the Columns menu and Sort. |
