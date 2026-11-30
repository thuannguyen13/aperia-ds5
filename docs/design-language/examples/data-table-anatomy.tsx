import { Button } from "aperia-ds5"
import {
  DataTable,
  type ColumnDef,
  type DataTableFeatures,
} from "aperia-ds5/data-table"
import { PlusIcon } from "lucide-react"
import { Anatomy, AnatomyPart } from "../anatomy"
import { NameLink } from "./shared"

// The Anatomy drawing of the Data Table page: the component alone, with every part turned on. The part list is the
// legend below; each part is marked in its order.

type Item = { name: string; status: string; amount: number }

const ITEMS: Item[] = [
  { name: "North Office", status: "Active", amount: 482150 },
  { name: "South Office", status: "Review", amount: 903220 },
  { name: "West Office", status: "Active", amount: 1208400 },
]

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
]

function DataTableDrawing() {
  return (
    <div className="w-[42rem] max-w-full">
      <DataTable
        columns={columns}
        data={ITEMS}
        search={{ placeholder: "Search items" }}
        filters={{
          fields: [{ id: "amount", label: "Amount", type: "money" }],
        }}
        sort
        actions={
          <Button>
            <PlusIcon data-icon="inline-start" />
            Add Item
          </Button>
        }
      />
    </div>
  )
}

const PARTS = [
  <AnatomyPart name="Toolbar">
    The row above the table that holds the list&apos;s tools.
  </AnatomyPart>,
  <AnatomyPart name="Search" optional>
    A field that finds rows in this list, and names what it searches.
  </AnatomyPart>,
  <AnatomyPart name="Filter" optional>
    The button that opens the filters, or fixed filter controls in their place.
  </AnatomyPart>,
  <AnatomyPart name="Sort" optional>
    The button that sets the list&apos;s order.
  </AnatomyPart>,
  <AnatomyPart name="Actions" optional>
    The list&apos;s own buttons, with the primary last.
  </AnatomyPart>,
  <AnatomyPart name="Table">
    The white card that holds the headings, the rows, and the footer.
  </AnatomyPart>,
  <AnatomyPart name="Column headings">
    The titles of the columns, in one row above the rows.
  </AnatomyPart>,
  <AnatomyPart name="Row">One record, shown as a line of values.</AnatomyPart>,
  <AnatomyPart name="Name">
    The record&apos;s name, a link in the Link color that opens the record.
  </AnatomyPart>,
  <AnatomyPart name="Footer">
    The card&apos;s footer, under a divider. The count sits at the left end,
    the pages in the middle, and Rows per Page at the right end.
  </AnatomyPart>,
]

const TOOLBAR = "[data-slot=data-table-toolbar]"

// The toolbar is drawn twice, one for a wide screen and one for a phone, and only one shows: each part has a selector
// for both, and the first one that shows is the part.
export const dataTableAnatomy = (
  <Anatomy
    legend={PARTS}
    targets={{
      1: { selector: TOOLBAR, side: "left" },
      2: { selector: `${TOOLBAR} [data-slot=input-group]`, side: "top" },
      3: {
        selector: `${TOOLBAR} > div:first-child > button[data-slot=popover-trigger], ${TOOLBAR} button[aria-label=Filter]`,
        side: "top",
      },
      4: { selector: `${TOOLBAR} button[aria-label=Sort]`, side: "top" },
      5: {
        selector: `${TOOLBAR} > div:first-child > div:last-child > div, ${TOOLBAR} > div:last-child > div:first-child > div`,
        side: "top",
      },
      6: { selector: "[data-slot=card]", side: "left" },
      7: { selector: "thead tr", side: "left" },
      8: { selector: "tbody tr:nth-child(2)", side: "left" },
      9: { selector: "tbody tr:first-child a", side: "right" },
      10: { selector: "[data-slot=card-footer]", side: "left" },
    }}
  >
    <DataTableDrawing />
  </Anatomy>
)
