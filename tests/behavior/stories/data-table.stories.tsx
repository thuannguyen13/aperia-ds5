import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { useTable, type ColumnDef } from "@tanstack/react-table"
import { MoreHorizontalIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge/badge"
import { Button } from "@/components/ui/button/button"
import {
  DataTable,
  DataTableContent,
  DataTableToolbar,
  dataTableFeatures,
  type DataTableFeatures,
} from "@/components/ui/data-table/data-table"
import { formatDate, money } from "@/lib/format"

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
    cell: ({ row }) => <span className="tabular-nums">{money(row.original.amount)}</span>,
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

/** Invoices with eight columns of facts and a row's More actions, wider than any phone and most cards. */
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
      <Button variant="ghost" size="icon-sm" aria-label="More actions">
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

/** The same columns in a box wide enough for all of them, so nothing scrolls. */
export const TableThatFits: Story = {
  render: () => (
    <div style={{ width: 2400 }}>
      <DataTable columns={wideColumns} data={INVOICES} />
    </div>
  ),
}
