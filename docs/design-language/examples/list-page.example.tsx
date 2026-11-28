import { useState } from "react"
import { PlusIcon } from "lucide-react"
import {
  Badge,
  Button,
  ListPager,
  ListToolbar,
  PageHeader,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  UNSORTED,
  filterRows,
  opensOnClick,
  sortRows,
  type FilterField,
  type FilterRule,
  type SortField,
  Card,
} from "aperia-ds5"
import { MoneyValue } from "../recipes"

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

const SORTS: SortField<Prospect>[] = [
  { value: "name", label: "Name", read: (row) => row.name },
  {
    value: "volume",
    label: "Monthly Volume",
    read: (row) => row.volume,
    starts: "desc",
  },
]

function ProspectsTable({ rows }: { rows: Prospect[] }) {
  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Owner</TableHead>
            <TableHead>Stage</TableHead>
            <TableHead className="text-right">Monthly Volume</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.id}
              {...opensOnClick(`Open ${row.name}`, () => {})}
            >
              <TableCell className="font-medium">{row.name}</TableCell>
              <TableCell>{row.owner}</TableCell>
              <TableCell>
                <Badge variant="outline">{row.stage}</Badge>
              </TableCell>
              <TableCell className="text-right">
                <MoneyValue value={row.volume} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}

/** The Prospects page alone, for a frame that is the whole window (the desktop and phone frames). */
export function ProspectsPage() {
  const [query, setQuery] = useState("")
  const [rules, setRules] = useState<FilterRule[]>([])
  const [sort, setSort] = useState(UNSORTED)
  const searched = PROSPECTS.filter((row) =>
    row.name.toLowerCase().includes(query.toLowerCase())
  )
  const rows = sortRows(filterRows(searched, FIELDS, rules), SORTS, sort)
  return (
    <>
      <PageHeader
        title="Prospects"
        subtitle="Companies you are working to sign."
      />
      <ListToolbar
        search={{
          placeholder: "Search prospects",
          value: query,
          onChange: setQuery,
        }}
        filters={{ fields: FIELDS, value: rules, onChange: setRules }}
        shown={rows.length}
        total={PROSPECTS.length}
        noun={["prospect", "prospects"]}
        sort={{ fields: SORTS, value: sort, onChange: setSort }}
        actions={
          <Button>
            <PlusIcon data-icon="inline-start" />
            Add Prospect
          </Button>
        }
      />
      <ProspectsTable rows={rows} />
      <ListPager
        page={1}
        total={rows.length}
        noun={["prospect", "prospects"]}
        onPageChange={() => {}}
      />
    </>
  )
}
