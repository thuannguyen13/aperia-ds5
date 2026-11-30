import { PlusIcon } from "lucide-react"
import { Badge, Button, PageHeader, type FilterField } from "aperia-ds5"
import {
  DataTable,
  type ColumnDef,
  type DataTableFeatures,
} from "aperia-ds5/data-table"
import { MoneyValue } from "../recipes"
import { NameLink } from "./shared"

type Prospect = {
  id: number
  name: string
  owner: string
  stage: string
  volume: number
}

const PROSPECTS: Prospect[] = [
  {
    id: 101,
    name: "Northwind Payments",
    owner: "Dana Whitfield",
    stage: "Proposal",
    volume: 4_200_000,
  },
  {
    id: 102,
    name: "Blue Harbor Bank",
    owner: "Sam Ortega",
    stage: "Discovery",
    volume: 1_800_000,
  },
  {
    id: 103,
    name: "Cedar Credit Union",
    owner: "Dana Whitfield",
    stage: "Demo",
    volume: 6_500_000,
  },
  {
    id: 104,
    name: "Lumen Card Services",
    owner: "Priya Nair",
    stage: "Qualification",
    volume: 950_000,
  },
  {
    id: 105,
    name: "Pioneer Trust",
    owner: "Marcus Lee",
    stage: "Demo",
    volume: 2_300_000,
  },
  {
    id: 106,
    name: "Summit Federal",
    owner: "Sam Ortega",
    stage: "Proposal",
    volume: 3_100_000,
  },
]

const STAGES = ["Discovery", "Qualification", "Demo", "Proposal"]
const OWNERS = ["Dana Whitfield", "Marcus Lee", "Priya Nair", "Sam Ortega"]

// The toolbar's filters: each `id` is a column's id, and the table compares that column's value.
const FIELDS: FilterField<Prospect>[] = [
  {
    id: "stage",
    label: "Stage",
    type: "enum",
    options: STAGES.map((stage) => ({ value: stage, text: stage })),
    read: (row) => row.stage,
  },
  {
    id: "owner",
    label: "Owner",
    type: "enum",
    options: OWNERS.map((owner) => ({ value: owner, text: owner })),
    read: (row) => row.owner,
  },
  {
    id: "volume",
    label: "Monthly Volume",
    type: "money",
    read: (row) => row.volume,
  },
]

// Sort lists every column that can sort, the same as the headings; this only starts Monthly Volume at the largest.
const SORT = [{ value: "volume", label: "Monthly Volume", starts: "desc" }] as const

const COLUMNS: ColumnDef<DataTableFeatures, Prospect>[] = [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => <NameLink>{row.original.name}</NameLink>,
  },
  { accessorKey: "owner", header: "Owner" },
  {
    accessorKey: "stage",
    header: "Stage",
    cell: ({ row }) => <Badge variant="outline">{row.original.stage}</Badge>,
  },
  {
    accessorKey: "volume",
    header: "Monthly Volume",
    meta: { align: "right" },
    cell: ({ row }) => <MoneyValue value={row.original.volume} />,
  },
]

/**
 * The Prospects page alone, for a frame that is the whole window (the desktop and phone frames). The list is a
 * `DataTable`: its headings and Sort set one order over the same columns, the pager with Rows per Page is its card's
 * footer, and a search that matches nothing leaves the toolbar and No Results alone in the card.
 */
export function ProspectsPage() {
  return (
    <>
      <PageHeader
        title="Prospects"
        subtitle="Companies you are working to sign."
      />
      <DataTable
        columns={COLUMNS}
        data={PROSPECTS}
        noun={["prospect", "prospects"]}
        search={{ placeholder: "Search prospects", column: "name" }}
        filters={{ fields: FIELDS }}
        sort={SORT}
        actions={
          <Button>
            <PlusIcon data-icon="inline-start" />
            Add Prospect
          </Button>
        }
      />
    </>
  )
}
