# Data Table

A data table helps users find and work through a long list of records, with search, filters, Sort, and pages already in their usual places.

## When to use

- Use it for every list of records, even a short one, so every list has the same search, sort, paging, and empty state.

It fits an app's main lists, such as Prospects, Asset Requests, or an audit log.

## When not to use

- For only a few rows that users read as a whole, with nothing to search, sort, or page, such as an order's lines, use a [Table](table.md).
- For one record's own values, which have no columns to compare, use a [Card](card.md) with its values lined up in one column.
- For tasks or notes that share no columns, which users read one after another, use an [Item](item.md) list in a card.
- For records that users move between stages, shown as columns of cards, use the [List Toolbar](list-toolbar.md) over a board. A data table draws a table only, and an app adds its own control in the toolbar's `children`.

## Principles

- **A record opens from its name.** The name is a link, so users see what opens the record and can open it in a new tab.
- **Anything users can click in a cell is in the Link color.** Everything else is plain text, so users see at a glance what responds.
- **Groups read as one block.** A group row names each group and, when it has one, carries its total, so users see each group's size before reading its rows.
- **Selecting rows changes the actions, not the tools.** Ticking a row puts the count and the selection's actions in place of the list's own actions, while search, filters, and Sort stay, so users keep their place.

## Behavior

### Layout and sizing

- The toolbar sits on the page, and the table sits in a white box under it. The toolbar shows only the parts the app turns on.
- The box's footer is a [List Pager](list-pager.md), with the count at its left end, the pages in the middle, and Rows per Page at its right end. The footer stays white and is as tall as a row.
- A wide table scrolls sideways inside its white box, on a phone too, and the page stays still.
- When a table is wider than its box and scrolls sideways, its actions column stays at the right edge, its heading too.
- A divider on its left shows while content scrolls under it, and not when the table is scrolled to its right end or fits.
- The pinned cells take their row's fill, under the pointer and when selected, so nothing shows through.
- An actions column where no row has an action is not drawn, its heading included, and one row with an action keeps it.
- Plain text in a cell ends in "…" past 320px wide at every width, and a badge or a button stays whole, as in a [Table](table.md). See the long-text rule on [Screen Sizes](../foundations/screen-sizes.md).
- On a phone, the toolbar folds to the search with Filter and Sort as icon buttons. The list's actions come first. See [List Toolbar](list-toolbar.md).
- A list with no rows at all shows only its empty state in the white box, with no toolbar, headings, or footer.
- When a search or filters match nothing, the toolbar stays, and the white box holds only No Results, with no headings or footer.

### Interaction

- Search narrows the rows as users type and ignores capitals. It looks in every column, or in the one column the app names.
- Search finds a row by the text its cells show and by the values they store. A Volume shown as "$482,150" is found by "$482", "482,150", or "482150".
- Search ignores accents, punctuation, and the spaces around the text, as list search does. The spaces between words count.
- The list returns to page 1 after a new search, filter, sort, or page size.
- Picking 50 in Rows per Page shows 50 rows on each page, and the count follows, such as "1–50 of 57 items".
- Headings sort by default. Pressing a heading sorts by that column, first ascending, then descending, for every column, numbers and dates too.
- A third press returns the list to its own order, with or without a Sort button, and the Sort button reads Sort.
- A heading lines up with its column's values. In a right-aligned column, its sort icon sits before the text, so the text ends on the values' right edge at rest, on hover, and when sorted.
- Every column that can sort sorts from its heading, and the Sort button's menu lists the same columns.
- With a Sort button, an unsorted heading shows its sort icon only under the pointer or with keyboard focus.
- On a touch screen with a Sort button, unsorted headings show no sort icon, and a tap on a heading still sorts.
- With no Sort button, every unsorted heading shows a muted sort icon at rest.
- A sorted heading always shows the arrow of its direction.
- A heading and Sort show the same sort at once, and a pressed heading keeps focus. A screen reader hears each sorting heading as ascending, descending, or not sorted.
- Columns, when the list has it, opens a list of checkboxes with a column in each. The list stays open while users tick several, and Escape closes it and returns focus to Columns. A column the app locks is not listed.
- A record opens from its name, a link in its row, and a click elsewhere on the row does nothing.
- Clear Filters empties the search and every filter at once, and the message goes with them. Focus then moves to the search.

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| Rows | The toolbar, then the rows in a white box, with the count, the pages, and Rows per Page in its footer | Search, filter, sort, move between pages, pick how many rows a page shows, and open a record from its name |
| Narrowed | Only the rows that the search and filters leave, with the count of those | Change or clear the search and filters |
| No results | The toolbar stays. The box holds only "No Results" and its line, with no headings and no footer | Change the search or filters. With filters on, press Clear Filters |
| No rows at all | The empty state alone, with an icon, the title "No Items" unless the app sets one, the app's line, and its buttons that add records | Add records with those buttons |
| Selected | A stronger fill on each row that the app's checkbox column selects | Act on the rows, as the app builds it |

## The app decides

- Which columns the table has, and which of them the list searches, filters, and sorts by.
- Which filter form the list uses. See [Filters](../patterns/filters.md).
- The list's own buttons, and the line and buttons of its empty state.
- Whether rows have checkboxes for an action on several of them. Such a list is built from the parts and looks the same.
- Whether the rows fall into groups.
- Which records open on their own page and which in a sheet, as [Forms in Sheets](../patterns/forms-in-sheets.md) sets.
- Which actions a row has, and which of them sit beside More Actions.
- What shows while the rows load or fail to load. See [Loading](../foundations/loading.md).

## Options

### Toolbar parts

Each part is optional, and a list with none of them shows only its table and footer.

| Part | Shows | For |
|---|---|---|
| `search` | A search field that names what it searches | A list whose rows users look up by a name or an ID |
| `filters` | One Filter button, or fixed controls with `form: "simple"` | A list whose columns users narrow |
| `sort` | One Sort button | A list whose order users change |
| `actions` | The list's buttons at the right end, the primary last | Add Merchant, Import, Export |
| `columnsMenu` | A Columns menu before Sort | A list with more columns than fit, where users choose which to see |

### Column headings

| Heading sort | Headings | For |
|---|---|---|
| `false` | Plain text | A list that users sort only from Sort, such as Merchants by Volume |
| `true` | Every column that can sort sorts from its heading, the same columns Sort lists. With no Sort, a third press returns the list's own order | A list whose users sort by pressing a heading, the default |

## Choosing a heading

| Rule | Why |
|---|---|
| Leave `headingSort` on. | Users expect a table to sort from its headings, and a heading shows the order that Sort sets. |
| Add Sort to a list that users also read on a phone or as a board. | A board has no headings, and on a phone the headings are often scrolled off screen. Sort is in the same place in every list. |

## Choosing a column set

The rules run in order.

| Rule | Why |
|---|---|
| Set `columnsMenu` on a table that has more columns than fit, where users choose which to see. | Users hide the columns they do not need, so the rest fit. |
| Leave `columnsMenu` off on every other table. | The menu only shows and hides columns. It saves no view and keeps no column order. |

## Rules

### Put the data table straight on the page

When a list page holds a data table, put it under the page header in the page column. The data table draws its own white box, with the toolbar on the page above it, so a card around it draws a box in a box.

- **Do:** Put the data table under the page header, such as Merchants.
- **Don't:** Wrap the data table in a [Card](card.md).

### Leave out the divider under a list's title

A card that holds a list runs from its title to the toolbar and the column headings, 16px apart. The only line is the one under the headings, so the card reads as one piece.

- **Do:** Put the toolbar and the headings straight under the title, with no divider between them.
- **Don't:** Draw a divider under the title, which makes the card look split in two.

### Select the rows on the page shown

Nothing then happens to a record that users have not seen.

- **Do:** Let Select all tick the rows in view, such as 4 of 57.
- **Don't:** Let one tick select all 57 records, most of them on pages no one has opened.

### Clear the selection when the search or filters change

A new search or filter can hide selected rows. Clearing the selection means every selected row is one users can see.

- **Do:** Clear the selection when a search narrows the list.
- **Don't:** Keep rows selected after a search or a filter hides them. Delete Selected would then remove records that no one can see.

### Link the record's name

An Open or View button repeats the link, and a click anywhere on the row opens records by accident.

- **Do:** Show each task's name as a link in the Link color that opens the task.
- **Don't:** Put an Open or View button on each row, or make a click anywhere on the row open the record.

### Put a row's actions in its More Actions menu

Put a row's actions in a More Actions (⋯) menu at the row's end, so no one deletes data by accident. Bring out up to 2 actions that users use often, as icon buttons beside the More Actions button. Put a destructive action last in the menu, after a divider. It is still confirmed. See [Confirmations and Delete](../patterns/confirmations-and-delete.md).

When a row has 2 actions or fewer, show them as buttons, with no menu. A button that shows only on hover also shows on keyboard focus, and stays visible on a touch screen.

- **Do:** Put a row's less frequent actions in the menu, and bring out the one users use most, such as Mark Complete.
- **Don't:** Line up an icon button for every action on each row, such as Edit, Reassign, and Delete.

### Keep a row's actions in view

A row's actions stay at the right edge of a wide table, so users can act on a row without scrolling to find its menu. Data Table pins the actions column for you.

- **Do:** Name the row's actions column `actions`, so it stays at the right edge while the facts scroll under it.
- **Don't:** Leave the actions in a column that scrolls off screen with the facts.

### Keep table rows plain

Give rows no stripe or fill of their own. A fill that alternates reads as if it meant something, and the fill under the pointer already helps users follow a row. Only a group row has a fill of its own.

- **Do:** Show a table's rows on one fill, divided by lines, such as a Tasks table.
- **Don't:** Shade every other row.

### Show contact details as plain text

Show phone numbers, emails, and websites as plain text, so the record's name is the one link in its row that users scan for. They link only on a record's page, as [Copy](../foundations/copy.md) sets.

- **Do:** Show "(214) 555-0142" and "dana@northwind.com" as plain text in a Contacts table.
- **Don't:** Underline a column of contact details in the link color.

### Line up a heading with its column's values

A heading that ends short of its numbers reads as a column apart from them. In a right-aligned column, such as an amount, end the heading on the values' right edge, with the sort icon on the heading's left. In a left-aligned column, start the heading on the values' left edge, with the icon on its right.

- **Do:** Show the icon left of "Volume", so its last letter sits over the numbers' edge.
- **Don't:** Put the icon after "Volume", so the heading ends short of the numbers.

### Name a control in a cell by its row and its column

Name a switch, checkbox, or select in a cell "row, column", with the group in front when rows come in groups, such as "Sales Rep, Prospects, Delete". A screen reader otherwise hears only "Email, switch".

- **Do:** Give the switch in the Email cell of "Deal changed stage" the name "Deal changed stage, Email".
- **Don't:** Leave the control with no name, or name it "Email" in every row.

## Composition

- A list that is the page's main content has no card title, and its toolbar sits on the page above the table's card. A list that shares the page with other sections takes a title in its card, built with `DataTableContent card={false}`.
- Import `DataTable` from `aperia-ds5/data-table`, which also re-exports TanStack Table. Its `columns` are TanStack column definitions.
- Each filter field's `id` and each sort option's `value` is a column's id. `sort` shows the Sort button. Its fields only rename or reorder columns, since every column that can sort is listed.
- A column leaves both Sort and its heading with `enableSorting: false`.
- A list in a titled card is a plain `Card` with a `CardHeader` for the title, then `DataTableToolbar`, then `DataTableContent` with `card={false}` and `DataTablePagination` as its `footer`. The card's gap spaces each part 16px apart, and none takes padding of its own.
- The count always names the records items, such as "3 items". The empty state's title is "No Items" unless `empty` sets another.
- A column of numbers takes `meta: { align: "right" }`, which moves the heading with its numbers. See [Money and Numbers](../foundations/money-and-numbers.md).
- A column with no `cell` shows its value as text that ends in "…" past a set width. `meta: { cellClassName }` sets a wider cap.
- The record's name is a `RecordLink` in its column's `cell`, imported from `aperia-ds5/data-table` beside `DataTable`, and so is anything else users can click in a cell. See [Table](table.md) for how it links or opens a sheet.
- A row's actions are the last column, in a More Actions menu. A column whose id is `actions`, or that takes `meta: { pinned: "end" }`, is pinned to the right edge. A column of checkboxes is a column of [`Checkbox`](checkbox.md) with "Select All" in its heading.
- A column that the Columns menu leaves out, such as the checkboxes or the row's actions, takes `enableHiding: false`. A column that search skips takes `enableGlobalFilter: false`.
- Search finds each value as it is stored, a number also as `formatCurrency` writes it, and a day or a `Date` also as `formatDate` writes it, both from `aperia-ds5/format`. A column whose cells show other text, such as a label for a stored code, takes `meta: { searchText }`, a function that returns that text for a record.
- `empty` sets the empty state's title, line, icon, and buttons, in the toolbar's order. See the empty-list rules on [Empty States](../foundations/empty-states.md).
- An app's own control goes in the toolbar's `children`.
- `DataTable` does not write the address. To keep the page and the page size there, build from the parts and hold the paging with `readPaging` and `pagingAddress`, as the Build your own page shows.
- Build from the parts for a different layout, actions on the selected rows, or state that the app keeps, such as server paging.
- `useDataTable` holds the state, and `DataTableToolbar`, `DataTableContent`, and `DataTablePagination` take its table. `DataTablePagination` goes in `DataTableContent`'s `footer`, so the pager sits in the table's box. Leave out the toolbar when `isDataTableEmpty(table)` is true.
- A record opens on its own page from its link. In a split view, which is experimental, it may open in the pane beside the table instead. See [App Shell](../foundations/app-shell.md).
- A row's menu is a [`DropdownMenu`](dropdown-menu.md) that an icon button named More Actions opens, in the table's last column.

### Group row

Build the group row in the app from `TableRow` and `TableCell`. Put each group in its own `TableBody` when the groups can be reordered. The row keeps the `muted` fill under the pointer, so it never reads as a hovered row, and holds the group's name with a total or buttons at its end.

```tsx
<TableRow className="bg-muted hover:bg-muted">
  <TableCell
    colSpan={columnCount}
    className="text-xs font-medium text-muted-foreground"
  >
    <div className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-1.5">{logo}Acme Bank</span>
      <span className="flex items-center gap-1 tabular-nums">$48,500</span>
    </div>
  </TableCell>
</TableRow>
```

### Scroll table

Build the scroll table in the app as a `div` around a [`Table`](table.md). The region takes keyboard focus and a name, because the table's own scroll is out of the keyboard's reach, even when its cells hold links to Tab to.

```tsx
<div
  role="region"
  aria-label="Commissions"
  tabIndex={0}
  className="overflow-x-auto outline-none focus-visible:ring-2 focus-visible:ring-ring *:data-[slot=table-container]:overflow-visible"
>
  <Table>…</Table>
</div>
```

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:de225032a3e5 -->

## Usage

```tsx
import { DataTable } from "aperia-ds5/data-table"
```

```tsx
<DataTable
  columns={columns}
  data={merchants}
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
import {
  type ColumnDef,
  type DataTableFeatures,
  RecordLink,
} from "aperia-ds5/data-table"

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
        aria-label="Select All"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select Row"
      />
    ),
    enableHiding: false,
  },
  {
    accessorKey: "merchant",
    header: "Merchant",
    // The record opens from its name, a link to its page.
    cell: ({ row }) => (
      <RecordLink href={`#merchant-${row.original.id}`}>
        {row.original.merchant}
      </RecordLink>
    ),
  },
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
          <Button variant="ghost" size="icon-sm" aria-label="More Actions">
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
    all: "All Statuses",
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
  { value: "volume", label: "Volume" },
]

const base = {
  columns,
  data: merchants,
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

Columns with no filters or Sort button, so the toolbar holds only search. Each heading sorts: ascending, then descending, then back to the list's order.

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
      search={{ placeholder: "Search merchants" }}
    />
  )
}
```

### Plain Headings

Headings that stay plain text, for a list users sort only from the Sort button.

```tsx
import { DataTable } from "aperia-ds5/data-table"

export function DataTablePlainHeadings() {
  return <DataTable {...base} headingSort={false} />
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

A list with no rows at all shows its empty state alone, with no toolbar or headings. The title is "No Items".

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

A search or filters that match nothing keep the toolbar, so users can change them, and show No Results with Clear Filters.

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
  dataTableSortFields,
  DataTableToolbar,
  DataTableContent,
  DataTablePagination,
} from "aperia-ds5/data-table"

function BuildYourOwnExample() {
  const table = useDataTable({ columns, data: merchants })
  const selected = table.getFilteredSelectedRowModel().rows.length
  // With no rows at all, the empty state stands alone: no toolbar and no footer.
  const empty = isDataTableEmpty(table)
  // Every column that can sort, in Sort's menu and on its heading alike.
  const sort = dataTableSortFields(table, sortFields)

  return (
    <div className="w-full">
      {!empty && (
        <DataTableToolbar
          table={table}
          search={{ placeholder: "Search merchants" }}
          filters={{ fields: filterFields }}
          sort={sort}
          actions={
            <Button variant="outline" disabled={!selected}>
              <Download data-icon="inline-start" />
              Export {selected || ""}
            </Button>
          }
        />
      )}
      <DataTableContent
        table={table}
        sort={sort}
        footer={<DataTablePagination table={table} />}
      />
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
| `search` | `{ placeholder: string; column?: string }` |  | The list's search: `placeholder`, and `column` to look in one column only. Left out, no search. |
| `filters` | `{ fields: readonly FilterField[]; form?: ListFilters["form"] }` |  | What the list filters by (`FilterField`, each `id` a column's id) and `form`: `advanced` or `simple`. |
| `sort` | `true \| readonly SortOption[]` |  | The Sort button. Its menu lists every column that can sort, the same as the headings; a field only renames a column or moves it. `true` names each by its heading. |
| `actions` | `React.ReactNode` |  | The list's own buttons, such as Export or Add Merchant, at the toolbar's right end with the primary last. |
| `columnsMenu` | `boolean` | `false` | The Columns menu in the toolbar, which shows and hides columns. Off by default. |
| `headingSort` | `boolean` | `true` | Lets the column headings sort the table. On by default. With `sort`, the headings it names sort the same one sort as the Sort button, and each shows the other's change. With no `sort` there is no Sort button, and every column that can sort sorts from its heading. A heading sorts ascending, then descending, then back to the list's own order. `false` keeps the headings plain text. |
| `rowsPerPage` | `boolean` | `true` | Rows per Page at the footer's right end, which shows 25, 50, 75 or 100 rows and goes back to page 1. On by default; `false` leaves it out, for a list whose page size never changes. |
| `empty` | `{ icon?: React.ReactNode; title?: React.ReactNode; description?: React.ReactNode; actions?: React.ReactNode }` |  | What the list shows with no rows at all: `title`, `description`, `icon` and `actions`, each optional. The title is "No Items" when left out. |
| `children` | `React.ReactNode` |  | More controls for the toolbar's slot, before the Columns menu and Sort. |
