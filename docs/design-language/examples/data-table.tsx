import { Button, Card, CardContent } from "aperia-ds5"
import {
  DataTable,
  DataTableContent,
  DataTableToolbar,
  useDataTable,
  type ColumnDef,
  type DataTableFeatures,
} from "aperia-ds5/data-table"
import { DoDont, LiveOptions } from "../blocks"
import { Wide } from "./shared"

type Merchant = { merchant: string; volume: number }

const MERCHANTS: Merchant[] = [
  { merchant: "Harbor Coffee", volume: 482150 },
  { merchant: "Lumen Pharmacy", volume: 903220 },
  { merchant: "Orbit Electronics", volume: 1208400 },
]

const NOUN = ["merchant", "merchants"] as const

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value)

/** The Volume column as an app writes it: `meta.align` moves the heading with its numbers. */
const aligned: ColumnDef<DataTableFeatures, Merchant>[] = [
  { accessorKey: "merchant", header: "Merchant" },
  {
    accessorKey: "volume",
    header: "Volume",
    meta: { align: "right" },
    cell: ({ row }) => (
      <span className="tabular-nums">{money(row.original.volume)}</span>
    ),
  },
]

/** The same column with its content right-aligned alone: the heading stays at the left. */
const cellOnly: ColumnDef<DataTableFeatures, Merchant>[] = [
  { accessorKey: "merchant", header: "Merchant" },
  {
    accessorKey: "volume",
    header: "Volume",
    cell: ({ row }) => (
      <div className="text-right tabular-nums">
        {money(row.original.volume)}
      </div>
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
    <div className={part === "search" ? "w-64" : "w-36"}>
      <DataTableToolbar
        table={table}
        noun={NOUN}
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

/** One heading, plain or sorting. */
function Heading({ sorts }: { sorts: boolean }) {
  const table = useDataTable({
    columns: [aligned[0]],
    data: MERCHANTS.slice(0, 1),
  })
  return (
    <div className="w-56">
      <DataTableContent table={table} sort={sorts ? SORT : undefined} />
    </div>
  )
}

function Table3({
  noun,
  columns,
}: {
  noun?: boolean
  columns?: typeof aligned
}) {
  return (
    <div className="w-full max-w-xl">
      <DataTable
        columns={columns ?? aligned}
        data={MERCHANTS}
        noun={noun ? NOUN : undefined}
      />
    </div>
  )
}

export const dataTableExamples = {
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
  "Pass `noun` so the list names its records": (
    <DoDont
      stack
      good={<Table3 noun />}
      goodNote="the footer reads “3 merchants”"
      bad={<Table3 />}
      badNote="the footer reads “3 rows”"
    />
  ),
  "Right-align a column of numbers with `meta.align`": (
    <DoDont
      stack
      good={<Table3 columns={aligned} noun />}
      bad={<Table3 columns={cellOnly} noun />}
      badNote="the heading stays at the left of its numbers"
    />
  ),
  "Put the data table straight on the page": (
    <DoDont
      stack
      good={<Table3 noun />}
      bad={
        <Wide>
          <Card className="w-full max-w-xl">
            <CardContent>
              <DataTable columns={aligned} data={MERCHANTS} noun={NOUN} />
            </CardContent>
          </Card>
        </Wide>
      }
      badNote="a box inside a box"
    />
  ),
}
