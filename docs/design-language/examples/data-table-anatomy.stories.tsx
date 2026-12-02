import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"
import { Button } from "aperia-ds5"
import {
  DataTableContent,
  DataTablePagination,
  DataTableToolbar,
  dataTableSortFields,
  useDataTable,
  type ColumnDef,
  type DataTableFeatures,
} from "aperia-ds5/data-table"
import { MoreHorizontalIcon, PlusIcon } from "lucide-react"
import { NameLink } from "./shared"

type Item = { name: string; status: string; amount: number }

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value)

const columns: ColumnDef<DataTableFeatures, Item>[] = [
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
  {
    // The row's actions, pinned to the right edge by its id.
    id: "actions",
    // Named for a screen reader; the heading shows nothing.
    header: () => <span className="sr-only">Actions</span>,
    enableSorting: false,
    cell: () => (
      <Button variant="ghost" size="icon-sm" aria-label="More Actions">
        <MoreHorizontalIcon />
      </Button>
    ),
  },
]

// Twelve records, four to a page, so the footer has pages to show.
const MANY: Item[] = Array.from({ length: 12 }, (_, at) => ({
  name: `Office ${at + 1}`,
  status: at % 3 === 1 ? "Review" : "Active",
  amount: 120000 + at * 73150,
}))

/**
 * The drawing: the component as `DataTable` builds it, from its parts, four rows to a page so it stays short. It is
 * drawn in its own frame (Design Language/Examples/Anatomy Data Table) at the width where the footer is one line, and
 * scaled to fit, so it reads the same, desktop toolbar and all, at every screen width.
 */
function DataTableDrawing() {
  const table = useDataTable({ columns, data: MANY })
  React.useEffect(() => table.setPageSize(4), [table])
  return (
    // Up to 56rem, the width where the footer is one line (count left, pages centered, Rows per Page right); in the
    // phone's narrower frame it is 720 wide, and the pages wrap under the count.
    <div className="w-full max-w-[56rem]">
      <div className="flex flex-col">
        <DataTableToolbar
          table={table}
          search={{ placeholder: "Search items" }}
          filters={{
            fields: [{ id: "amount", label: "Amount", type: "money" }],
          }}
          sort={dataTableSortFields(table)}
          actions={
            <Button>
              <PlusIcon data-icon="inline-start" />
              Add Item
            </Button>
          }
        />
        <DataTableContent
          table={table}
          footer={<DataTablePagination table={table} pageSizes={[4, 8, 12]} />}
        />
      </div>
    </div>
  )
}

// The Data Table page's Anatomy drawing, in its own frame at a desktop's width (data-table-anatomy.tsx, `story`), so the
// drawing reads the same at every screen width. Hidden from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/Anatomy Data Table",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

/** The data table with its toolbar, four rows of twelve, and a footer with its count, pages and Rows per Page. */
export const DataTable: Story = {
  render: () => (
    <div className="flex justify-center bg-background px-16 py-12">
      <DataTableDrawing />
    </div>
  ),
}
