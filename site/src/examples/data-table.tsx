import * as React from "react"
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "aperia-ds5"
import {
  DataTable,
  DataTableContent,
  DataTablePagination,
  dataTableSortFields,
  DataTableToolbar,
  isDataTableEmpty,
  useDataTable,
  type ColumnDef,
  type DataTableFeatures,
} from "aperia-ds5/data-table"
import { ArrowUpDownIcon, MoreHorizontalIcon, PlusIcon } from "lucide-react"
import { DoDont, Example, LiveOptions } from "../blocks"
import { StateCards } from "../states"
import { dataTableAnatomy } from "./data-table-anatomy"
import { NameLink, Wide } from "./shared"

type Merchant = { merchant: string; volume: number }

const MERCHANTS: Merchant[] = [
  { merchant: "Harbor Coffee", volume: 482150 },
  { merchant: "Lumen Pharmacy", volume: 903220 },
  { merchant: "Orbit Electronics", volume: 1208400 },
]

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value)

/** The Volume column as an app writes it: `meta.align` moves the heading with its numbers. */
const aligned: ColumnDef<DataTableFeatures, Merchant>[] = [
  {
    accessorKey: "merchant",
    header: "Merchant",
    cell: ({ row }) => <NameLink>{row.original.merchant}</NameLink>,
  },
  {
    accessorKey: "volume",
    header: "Volume",
    meta: { align: "right" },
    cell: ({ row }) => (
      <span className="tabular-nums">{money(row.original.volume)}</span>
    ),
  },
]

const SORT = [{ value: "merchant", label: "Merchant" }] as const
const FILTERS = {
  fields: [{ id: "volume", label: "Volume", type: "money" as const }],
}

/** A table's toolbar with one part on, so each part of the Options table shows alone. */
function ToolbarPart({ part }: { part: string }) {
  const table = useDataTable({ columns: aligned, data: MERCHANTS })
  return (
    // A preview is just a preview: the right-hand group sits at the start (no ml-auto), not where the real toolbar puts it.
    <div
      className={
        part === "search"
          ? "w-64 [&_[data-slot=list-toolbar]>.ml-auto]:ml-0"
          : "w-fit [&_[data-slot=list-toolbar]>.ml-auto]:ml-0"
      }
    >
      <DataTableToolbar
        table={table}
        search={
          part === "search" ? { placeholder: "Search merchants" } : undefined
        }
        filters={part === "filters" ? FILTERS : undefined}
        sort={part === "sort" ? SORT : undefined}
        columnsMenu={part === "columnsMenu"}
        actions={part === "actions" ? <Button>Add Merchant</Button> : undefined}
      />
    </div>
  )
}

/** One heading: plain, or sorting with no Sort button, so ⇅ shows at rest. */
function Heading({ sorts }: { sorts: boolean }) {
  const table = useDataTable({
    columns: [aligned[0]],
    data: MERCHANTS.slice(0, 1),
  })
  return (
    <div className="w-56">
      <DataTableContent table={table} sort={sorts ? true : undefined} />
    </div>
  )
}

type Alerted = { name: string; status: string; amount: number }

const ALERTED: Alerted[] = [
  { name: "Item A", status: "Open", amount: 12400 },
  { name: "Item B", status: "Open", amount: 8250 },
  { name: "Item C", status: "Closed", amount: 31000 },
]

const alertedColumns: ColumnDef<DataTableFeatures, Alerted>[] = [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => <NameLink>{row.original.name}</NameLink>,
  },
  { accessorKey: "status", header: "Status" },
  {
    accessorKey: "amount",
    header: "Amount",
    meta: { align: "right" },
    cell: ({ row }) => (
      <span className="tabular-nums">{money(row.original.amount)}</span>
    ),
  },
]

/**
 * A list in a titled card, from the real parts in a plain `Card`: the title in a `CardHeader`, the toolbar, then
 * `DataTableContent` with `card={false}` so the table sits in the app's card with no box in a box. The card's own 16 gap
 * spaces every part; none adds padding of its own. The Do has no divider under the title, so the
 * title, the toolbar and the headings follow each other 16px apart; the Don't draws one.
 */
function TitledList({ divided }: { divided?: boolean }) {
  const table = useDataTable({ columns: alertedColumns, data: ALERTED })
  return (
    <Wide>
      <Card className="w-full max-w-2xl">
        <CardHeader className={divided ? "border-b" : undefined}>
          <CardTitle>Alerted Items</CardTitle>
        </CardHeader>
        <DataTableToolbar
          table={table}
          search={{ placeholder: "Search items" }}
          filters={{
            fields: [{ id: "amount", label: "Amount", type: "money" }],
          }}
          sort={dataTableSortFields(table)}
        />
        <DataTableContent
          table={table}
          card={false}
          footer={<DataTablePagination table={table} />}
        />
      </Card>
    </Wide>
  )
}

function Table3() {
  return (
    <div className="w-full max-w-xl">
      <DataTable columns={aligned} data={MERCHANTS} />
    </div>
  )
}

type Row = { merchant: string; stage: string; volume: number; notes: string }

const ROWS: Row[] = [
  {
    merchant: "Harbor Coffee",
    stage: "Active",
    volume: 482150,
    notes: "Asked for a revised pricing proposal after the compliance review.",
  },
  {
    merchant: "Lumen Pharmacy International Holdings and Subsidiary Services",
    stage: "Review",
    volume: 903220,
    notes: "Waiting on the signed agreement.",
  },
  {
    merchant: "Orbit Electronics",
    stage: "Active",
    volume: 1208400,
    notes: "Renewal due next quarter.",
  },
]

const wide: ColumnDef<DataTableFeatures, Row>[] = [
  {
    accessorKey: "merchant",
    header: "Merchant",
    cell: ({ row }) => <NameLink>{row.original.merchant}</NameLink>,
  },
  {
    accessorKey: "stage",
    header: "Stage",
    cell: ({ row }) => <Badge variant="outline">{row.original.stage}</Badge>,
  },
  {
    accessorKey: "volume",
    header: "Volume",
    meta: { align: "right" },
    cell: ({ row }) => (
      <span className="tabular-nums">{money(row.original.volume)}</span>
    ),
  },
  {
    accessorKey: "notes",
    header: "Notes",
    meta: { cellClassName: "*:max-w-none" },
  },
]

const selectable: ColumnDef<DataTableFeatures, Row>[] = [
  {
    id: "select",
    header: () => <Checkbox aria-label="Select All" />,
    cell: ({ row }) => (
      <Checkbox
        aria-label={`Select ${row.original.merchant}`}
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
      />
    ),
  },
  ...wide.slice(0, 3),
]

/**
 * A data table put in one state, built from its parts, as an app does: a search or a filter that is already on, a row
 * already selected, or no rows at all.
 */
function InState({
  query,
  filtered,
  selected,
  none,
}: {
  query?: string
  filtered?: boolean
  selected?: boolean
  none?: boolean
}) {
  const table = useDataTable({
    columns: selected ? selectable : wide.slice(0, 3),
    data: none ? [] : ROWS,
  })
  React.useEffect(() => {
    if (query) table.setGlobalFilter(query)
    if (filtered)
      table.setColumnFilters([
        {
          id: "volume",
          value: {
            type: "money",
            rules: [
              { field: "volume", operator: "gt", values: ["9000000"], id: "1" },
            ],
          },
        },
      ])
    if (selected) table.setRowSelection({ "0": true })
    // Set once, when the picture first draws.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const empty = isDataTableEmpty(table)
  const sort = dataTableSortFields(table, SORT)
  return (
    <div className="w-full">
      {!empty && (
        <DataTableToolbar
          table={table}
          search={{ placeholder: "Search merchants" }}
          filters={{
            fields: [{ id: "volume", label: "Volume", type: "money" }],
          }}
          sort={sort}
        />
      )}
      <DataTableContent
        table={table}
        sort={sort}
        empty={{
          description: "Merchants you add or import show up here.",
          actions: (
            <Button>
              <PlusIcon data-icon="inline-start" />
              Add Merchant
            </Button>
          ),
        }}
        footer={<DataTablePagination table={table} />}
      />
    </div>
  )
}

/** The Volume heading as the data table draws it: the sort icon before the text, which ends on the numbers' edge. */
function AlignedHeading() {
  const table = useDataTable({ columns: aligned, data: MERCHANTS })
  return (
    <div className="w-80">
      <DataTableContent table={table} sort={true} />
    </div>
  )
}

type Contact = { merchant: string; owner: string; email: string; phone: string }

const CONTACTS: Contact[] = [
  {
    merchant: "Harbor Coffee",
    owner: "Dana Whitfield",
    email: "ops@harborcoffee.com",
    phone: "(312) 555-0142",
  },
  {
    merchant: "Lumen Pharmacy",
    owner: "Marcus Lee",
    email: "finance@lumenrx.com",
    phone: "(312) 555-0187",
  },
]

const moreActions = (
  <Button variant="ghost" size="icon-sm" aria-label="More Actions">
    <MoreHorizontalIcon />
  </Button>
)

const contactColumns: ColumnDef<DataTableFeatures, Contact>[] = [
  { accessorKey: "merchant", header: "Merchant" },
  { accessorKey: "owner", header: "Owner" },
  { accessorKey: "email", header: "Email" },
  { accessorKey: "phone", header: "Phone" },
  { id: "actions", enableSorting: false, cell: () => moreActions },
]

/** The rule: the actions column, named `actions`, stays at the right edge while the facts scroll under it. */
function PinnedActions() {
  return (
    <div className="w-80">
      <DataTable columns={contactColumns} data={CONTACTS} />
    </div>
  )
}

/** The mistake: the actions scroll with the facts, off the right edge until users scroll to them. */
function ScrolledActions() {
  return (
    <div className="w-80">
      <Card className="gap-0 py-0">
        <Table>
          <TableHeader>
            <TableRow>
              {["Merchant", "Owner", "Email", "Phone", ""].map((name) => (
                <TableHead key={name}>{name}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {CONTACTS.map((row) => (
              <TableRow key={row.merchant}>
                <TableCell>{row.merchant}</TableCell>
                <TableCell>{row.owner}</TableCell>
                <TableCell>{row.email}</TableCell>
                <TableCell>{row.phone}</TableCell>
                <TableCell>{moreActions}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}

/** The mistake: the icon after the text, so "Volume" ends short of its numbers. */
function ShortHeading() {
  return (
    <div className="w-80">
      <Card className="gap-0 py-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Merchant</TableHead>
              <TableHead className="text-right">
                <Button variant="ghost" className="-ml-2.5">
                  Volume
                  <ArrowUpDownIcon
                    data-icon="inline-end"
                    className="text-muted-foreground"
                  />
                </Button>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MERCHANTS.map((row) => (
              <TableRow key={row.merchant}>
                <TableCell>
                  <NameLink>{row.merchant}</NameLink>
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {money(row.volume)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}

export const dataTableExamples = {
  Anatomy: dataTableAnatomy,
  "Layout and sizing": (
    <Example caption="A long name ends in an ellipsis, the badge stays whole, and a table wider than its box scrolls sideways inside it.">
      <div className="w-full max-w-md">
        <DataTable columns={wide} data={ROWS} />
      </div>
    </Example>
  ),
  "States and feedback": (
    <StateCards
      className="md:grid-cols-1"
      items={[
        {
          label: "Rows, with the count under them",
          node: <InState />,
        },
        {
          label: "Narrowed by a search, with the count of what is left",
          node: <InState query="harbor" />,
        },
        {
          label: "No results, with filters on",
          node: <InState filtered />,
        },
        {
          label: "A row selected by the app's checkbox column",
          node: <InState selected />,
        },
        {
          label: "No rows at all",
          node: <InState none />,
        },
      ]}
    />
  ),
  "Toolbar parts": (
    <LiveOptions
      items={{
        search: <ToolbarPart part="search" />,
        filters: <ToolbarPart part="filters" />,
        sort: <ToolbarPart part="sort" />,
        actions: <ToolbarPart part="actions" />,
        columnsMenu: <ToolbarPart part="columnsMenu" />,
      }}
    />
  ),
  "Column headings": (
    <LiveOptions
      items={{
        false: <Heading sorts={false} />,
        true: <Heading sorts />,
      }}
    />
  ),
  "Keep a row's actions in view": (
    <DoDont
      good={<PinnedActions />}
      goodNote="More Actions at the right edge, the facts scrolling under it"
      bad={<ScrolledActions />}
      badNote="More Actions off the right edge, until users scroll to it"
    />
  ),
  "Line up a heading with its column's values": (
    <DoDont
      good={<AlignedHeading />}
      goodNote="the icon before Volume, which ends over the numbers' edge"
      bad={<ShortHeading />}
      badNote="the icon after Volume, which ends short of the numbers"
    />
  ),
  "Leave out the divider under a list's title": (
    <DoDont
      stack
      good={<TitledList />}
      goodNote="the title, the toolbar and the headings follow each other, with no divider under the title"
      bad={<TitledList divided />}
      badNote="a divider under the title, so the card looks split in two"
    />
  ),
  "Put the data table straight on the page": (
    <DoDont
      stack
      good={<Table3 />}
      goodNote="the table is its own white box"
      bad={
        <Wide>
          <Card className="w-full max-w-xl">
            <CardContent>
              <DataTable columns={aligned} data={MERCHANTS} />
            </CardContent>
          </Card>
        </Wide>
      }
      badNote="a box inside a box"
    />
  ),
}
