import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { useTable, type ColumnDef } from "@tanstack/react-table"
import * as React from "react"
import { MoreHorizontalIcon } from "lucide-react"
import { Card, CardHeader, CardTitle } from "@/components/ui/card/card"
import { Badge } from "@/components/ui/badge/badge"
import { Button } from "@/components/ui/button/button"
import {
  DataTable,
  DataTableContent,
  DataTablePagination,
  DataTableToolbar,
  dataTableSortFields,
  useDataTable,
  dataTableFeatures,
  type DataTableFeatures,
} from "@/components/ui/data-table/data-table"
import { formatDate, formatCurrency } from "@/lib/format"

// Test-only stories for tests/behavior/data-table.spec.ts: states no story in components/ui/data-table shows.
const meta: Meta = {
  title: "Tests/Data Table",
  tags: ["!dev", "!autodocs", "behavior-test"],
}

export default meta
type Story = StoryObj

type Invoice = {
  id: string
  invoice: string
  status: "review" | "paid" | "void"
  due: string
  amount: number
}

const INVOICES: Invoice[] = [
  { id: "i1", invoice: "INV-1001", status: "review", due: "2026-11-25", amount: 12.5 },
  { id: "i2", invoice: "INV-1002", status: "paid", due: "2026-12-03", amount: 1840000.25 },
  { id: "i3", invoice: "INV-1003", status: "void", due: "2026-10-02", amount: -125.5 },
]

const STATUS: Record<Invoice["status"], string> = { review: "In Review", paid: "Paid", void: "Voided" }

const columns: ColumnDef<DataTableFeatures, Invoice>[] = [
  { accessorKey: "invoice", header: "Invoice" },
  {
    accessorKey: "status",
    header: "Status",
    // The cell shows a label for the stored code, which the table cannot work out, so the column gives it.
    meta: { searchText: (invoice: Invoice) => STATUS[invoice.status] },
    cell: ({ row }) => <Badge variant="outline">{STATUS[row.original.status]}</Badge>,
  },
  {
    accessorKey: "due",
    header: "Due",
    cell: ({ row }) => <span className="tabular-nums">{formatDate(row.original.due)}</span>,
  },
  {
    accessorKey: "amount",
    header: "Amount",
    meta: { align: "right" },
    cell: ({ row }) => <span className="tabular-nums">{formatCurrency(row.original.amount)}</span>,
  },
]

/**
 * Invoices whose cells show text other than what they store: a status label for a stored code (given by the column's
 * `meta.searchText`), a day as MM/DD/YYYY, and amounts with cents, one of them negative.
 */
export const ShownText: Story = {
  render: () => (
    <DataTable columns={columns} data={INVOICES} search={{ placeholder: "Search invoices" }} />
  ),
}

/**
 * A table whose app owns the search, as for a search the server runs: the toolbar writes what was typed to the app's
 * state, which shows it under the table as it would send it, and the table filters nothing itself.
 */
export const AppOwnsTheSearch: Story = {
  render: function Render() {
    const [globalFilter, setGlobalFilter] = useState("")
    const table = useTable({
      features: dataTableFeatures,
      data: INVOICES,
      columns,
      manualFiltering: true,
      state: { globalFilter },
      onGlobalFilterChange: setGlobalFilter,
    })
    return (
      <div className="w-full">
        <DataTableToolbar table={table} search={{ placeholder: "Search invoices" }} />
        <DataTableContent table={table} />
        <p id="sent">{JSON.stringify(globalFilter)}</p>
      </div>
    )
  },
}

/** Invoices. `empty` shows the table with no rows at all. */
export const Invoices: Story = {
  args: { empty: false },
  argTypes: { empty: { control: "boolean" } },
  render: (args) => <DataTable columns={columns} data={(args as { empty?: boolean }).empty ? [] : INVOICES} />,
}

/** Invoices with eight columns of facts and a row's More Actions, wider than any phone and most cards. */
const wideColumns: ColumnDef<DataTableFeatures, Invoice>[] = [
  ...columns,
  ...["Customer", "Owner", "Region", "Terms"].map(
    (header): ColumnDef<DataTableFeatures, Invoice> => ({
      id: header.toLowerCase(),
      header,
      cell: ({ row }) => `${header} of ${row.original.invoice}`,
    })
  ),
  {
    id: "actions",
    enableHiding: false,
    enableGlobalFilter: false,
    cell: () => (
      <Button variant="ghost" size="icon-sm" aria-label="More Actions">
        <MoreHorizontalIcon />
      </Button>
    ),
  },
]

/** A table wider than its box, `width` wide (720 by default), whose actions column is pinned to the right edge. */
export const WideTable: Story = {
  args: { width: 720 },
  render: (args) => (
    <div style={{ width: `min(${(args as { width: number }).width}px, calc(100vw - 32px))` }}>
      <DataTable columns={wideColumns} data={INVOICES} />
    </div>
  ),
}

/** The wide columns, with the row's action only on the rows `withAction` names (none by default). */
const actionOn = (ids: string[]): ColumnDef<DataTableFeatures, Invoice>[] => [
  ...wideColumns.slice(0, -1),
  {
    id: "actions",
    enableHiding: false,
    enableGlobalFilter: false,
    cell: ({ row }) =>
      ids.includes(row.original.id) ? (
        <Button variant="ghost" size="icon-sm" aria-label="More Actions">
          <MoreHorizontalIcon />
        </Button>
      ) : null,
  },
]

/** An actions column where no row has an action: the column is not drawn. */
export const NoRowHasAnAction: Story = {
  render: () => (
    <div style={{ width: "min(720px, calc(100vw - 32px))" }}>
      <DataTable columns={actionOn([])} data={INVOICES} />
    </div>
  ),
}

/** An actions column where only the first row has an action: the column stays. */
export const OneRowHasAnAction: Story = {
  render: () => (
    <div style={{ width: "min(720px, calc(100vw - 32px))" }}>
      <DataTable columns={actionOn([INVOICES[0].id])} data={INVOICES} />
    </div>
  ),
}

/** The same columns in a box wide enough for all of them, so nothing scrolls. */
export const TableThatFits: Story = {
  render: () => (
    <div style={{ width: 2400 }}>
      <DataTable columns={wideColumns} data={INVOICES} />
    </div>
  ),
}

// For the owner to compare (2026-12-01), not docs yet: a titled card that holds a list, with no divider under its
// title. The title, then the toolbar 16 under it, then the headings 16 under that; the only line is under the headings.
// The parts sit in the app's Card through `DataTableContent card={false}`, so there is no box in a box.

/** (a) Tasks: the title and a table, with no toolbar. */
export const TitledTasks: Story = {
  render: function Render() {
    const table = useDataTable({ columns, data: INVOICES })
    return (
      <div style={{ width: "min(720px, calc(100vw - 32px))" }}>
        <Card>
          <CardHeader>
            <CardTitle role="heading" aria-level={2}>
              Tasks
            </CardTitle>
          </CardHeader>
          <DataTableContent table={table} card={false} />
        </Card>
      </div>
    )
  },
}

const ALERTED: Invoice[] = Array.from({ length: 12 }, (_, at) => ({
  id: `a${at}`,
  invoice: `INV-${2001 + at}`,
  status: (["review", "paid", "void"] as const)[at % 3],
  due: `2026-11-${String(10 + at).padStart(2, "0")}`,
  amount: 1250 + at * 811.5,
}))

/** (b) Alerted Items: the title, a toolbar, a wide table with its actions pinned, and a footer with pages. */
export const TitledAlertedItems: Story = {
  render: function Render() {
    const table = useDataTable({ columns: wideColumns, data: ALERTED })
    React.useEffect(() => table.setPageSize(5), [table])
    return (
      <div style={{ width: "min(720px, calc(100vw - 32px))" }}>
        <Card>
          <CardHeader>
            <CardTitle role="heading" aria-level={2}>
              Alerted Items
            </CardTitle>
          </CardHeader>
          {/* The toolbar 16 under the title and 16 above the headings, by the card's gap. */}
          <DataTableToolbar
            table={table}
            search={{ placeholder: "Search alerted items" }}
            filters={{ fields: [{ id: "amount", label: "Amount", type: "money" }] }}
            sort={dataTableSortFields(table)}
          />
          <DataTableContent
            table={table}
            card={false}
            footer={<DataTablePagination table={table} pageSizes={[5, 10, 25]} />}
          />
        </Card>
      </div>
    )
  },
}

/**
 * The titled list card as an app writes it with a plain `Card` (its own 16 of padding and 16 between parts): the title,
 * the toolbar, `DataTableContent card={false}` and its pager. Each part sits 16 from the next by the card's gap alone.
 */
export const TitledListInPlainCard: Story = {
  render: function Render() {
    const table = useDataTable({ columns: wideColumns, data: ALERTED })
    React.useEffect(() => table.setPageSize(5), [table])
    return (
      <div style={{ width: "min(720px, calc(100vw - 32px))" }}>
        <Card>
          <CardHeader>
            <CardTitle role="heading" aria-level={2}>
              Alerted Items
            </CardTitle>
          </CardHeader>
          <DataTableToolbar
            table={table}
            search={{ placeholder: "Search alerted items" }}
            sort={dataTableSortFields(table)}
          />
          <DataTableContent
            table={table}
            card={false}
            footer={<DataTablePagination table={table} pageSizes={[5, 10, 25]} />}
          />
        </Card>
      </div>
    )
  },
}

// A list in a wrapper inside a card, such as a tab's body (Titan's merchant tabs): the toolbar and the content are not
// the card's direct parts, so both keep their own spacing and the pager keeps its footer's divider.
export const ListNestedInCard: Story = {
  render: function Render() {
    const table = useDataTable({ columns: wideColumns, data: ALERTED })
    React.useEffect(() => table.setPageSize(5), [table])
    return (
      <div style={{ width: "min(720px, calc(100vw - 32px))" }}>
        <Card className="gap-0 py-0">
          <div className="flex flex-col">
            <DataTableToolbar
              table={table}
              search={{ placeholder: "Search alerted items" }}
              className="px-4 pt-4 pb-4"
            />
            <DataTableContent
              table={table}
              card={false}
              footer={<DataTablePagination table={table} pageSizes={[5, 10, 25]} />}
            />
          </div>
        </Card>
      </div>
    )
  },
}
