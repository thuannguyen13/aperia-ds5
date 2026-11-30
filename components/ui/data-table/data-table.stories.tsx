import type { Meta, StoryObj } from "@storybook/react-vite"
import { Download, MoreHorizontal, Plus, Upload } from "lucide-react"
import { userEvent, within } from "storybook/test"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Checkbox } from "../checkbox/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import type { FilterField } from "../list-toolbar/filters"
import type { SortOption } from "../sort-control/sort"
import { DataTable } from "./data-table"
import {
  DataTableContent,
  DataTablePagination,
  dataTableSortFields,
  DataTableToolbar,
  isDataTableEmpty,
  RecordLink,
  useDataTable,
  type ColumnDef,
  type DataTableFeatures,
} from "."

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

// 57 rows, so Previous and Next have six pages to move through
const manyMerchants: Merchant[] = Array.from({ length: 57 }, (_, i) => {
  const base = merchants[i % merchants.length]
  return {
    ...base,
    id: `m${i + 1}`,
    merchant: `${base.merchant} #${Math.floor(i / merchants.length) + 1}`,
    volume: Math.round(base.volume * (0.6 + ((i * 37) % 80) / 100)),
  }
})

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

// What the list filters by: each field's id is a column's id.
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

// What the list sorts by: each value is a column's id.
const sortFields: SortOption[] = [
  { value: "merchant", label: "Merchant" },
  { value: "volume", label: "Volume", starts: "desc" },
]

const NOUN = ["merchant", "merchants"] as const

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
          noun={NOUN}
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
        noun={NOUN}
        footer={<DataTablePagination table={table} noun={NOUN} />}
      />
    </div>
  )
}

function DataTableUsage() {
  return (
    <DataTable
      columns={columns}
      data={merchants}
      noun={NOUN}
      search={{ placeholder: "Search merchants" }}
      filters={{ fields: filterFields }}
      sort={sortFields}
    />
  )
}

const meta: Meta<typeof DataTable<Merchant>> = {
  title: "Components/Lists and Tables/Data Table",
  component: DataTable,
  parameters: {
    layout: "padded",
    docs: {
      usage: DataTableUsage,
      description: {
        component:
          "[View in Figma](https://www.figma.com/design/uXivJU4N3R0LWu0mbimHWt/Aperia-Shadcn-Library--Enhanced-?node-id=18719-212930)",
      },
    },
  },
  argTypes: {
    columns: {
      control: false,
      description:
        "TanStack column definitions: which fields show, how cells render, and which columns hide.",
    },
    data: {
      control: false,
      description: "The rows, one object for each row.",
    },
    noun: {
      control: false,
      table: { type: { summary: "readonly [string, string]" } },
    },
    search: {
      control: false,
      description:
        "The list's search: `placeholder`, and `column` to look in one column only. Left out, no search.",
    },
    filters: {
      control: false,
      description:
        "What the list filters by (`FilterField`, each `id` a column's id) and `form`: `advanced` or `simple`.",
    },
    sort: {
      control: false,
      description:
        "The Sort button. Its menu lists every column that can sort, the same as the headings; a field only renames a column, moves it, or sets its first direction (`starts`). `true` names each by its heading.",
      table: { type: { summary: "true | readonly SortOption[]" } },
    },
    actions: { control: false },
    empty: {
      control: false,
      description:
        'What the list shows with no rows at all: `title`, `description`, `icon` and `actions`, each optional. The title is "No [Items]" from `noun` when left out.',
    },
    columnsMenu: { control: "boolean" },
    headingSort: { control: "boolean" },
  },
}

export default meta
type Story = StoryObj<typeof meta>

/** A list with search, filters, Sort, and pages. */
/** The props every example starts from. */
const base = {
  columns,
  data: merchants,
  noun: NOUN,
  search: { placeholder: "Search merchants" },
  filters: { fields: filterFields },
  sort: sortFields,
}

/** A list with search, filters, Sort, and pages. */
export const Default: Story = {
  render: (args) => <DataTable {...base} {...args} />,
}

/** More rows than one page holds, with Previous and Next. */
export const ManyRows: Story = {
  render: () => <DataTable {...base} data={manyMerchants} />,
}

/** Each filter is a fixed control on the toolbar, instead of one Filters button. */
export const SimpleFilters: Story = {
  render: () => (
    <DataTable {...base} filters={{ fields: filterFields, form: "simple" }} />
  ),
}

/** The list's own buttons sit at the right end of the toolbar, the primary last. */
export const WithActions: Story = {
  render: () => (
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
  ),
}

/** A search that looks in one column only. */
export const SearchOneColumn: Story = {
  render: () => (
    <DataTable
      {...base}
      search={{ placeholder: "Search emails", column: "email" }}
    />
  ),
}

/**
 * Columns with no filters or Sort button, so the toolbar holds only search. Each heading sorts: its own direction, then
 * the other, then back to the list's order.
 */
export const PlainColumns: Story = {
  render: () => (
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
  ),
}

/** Headings that stay plain text, for a list users sort only from the Sort button. */
export const PlainHeadings: Story = {
  render: () => <DataTable {...base} headingSort={false} />,
}

/** A heading and the Sort button set one sort, so each shows the other's change. */
export const HeadingSort: Story = {
  render: () => (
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
  ),
}

/** The Columns menu before Sort, which shows and hides columns. */
export const WithColumnsMenu: Story = {
  render: () => <DataTable {...base} columnsMenu />,
}

/** A list with no rows at all shows its empty state alone, with no toolbar or headings. The title comes from `noun`. */
export const Empty: Story = {
  render: () => <DataTable {...base} data={[]} />,
}

/** `empty` sets the title, the line under it, and the buttons that add records, side by side. */
export const EmptyWithActions: Story = {
  render: () => (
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
  ),
}

/** A search or filters that match nothing keep the toolbar, so users can change them, and show No Results with Clear Filters. */
export const NoResults: Story = {
  render: () => <DataTable {...base} />,
  play: async ({ canvasElement }) => {
    const search = within(canvasElement).getByRole("textbox", {
      name: "Search merchants",
    })
    await userEvent.type(search, "zzzzzz")
  },
}

/** Built from the parts with `useDataTable`: a toolbar with an Export button that reads the selection, the table, and the pages. */
export const HandBuilt: Story = {
  parameters: { controls: { disable: true } },
  render: () => <BuildYourOwnExample />,
}
