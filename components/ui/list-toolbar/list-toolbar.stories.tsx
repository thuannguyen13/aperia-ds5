import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Building2Icon, PlusIcon, UploadIcon } from "lucide-react"
import { ListToolbar, NoResults } from "./list-toolbar"
import { ListPager } from "../list-pager/list-pager"
import { pageRows } from "../list-pager/paging"
import { filterRows, type FilterField, type FilterRule } from "./filters"
import { sortRows, UNSORTED, type SortField } from "../sort-control/sort"
import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Card, CardFooter } from "../card/card"
import {
  Empty,
  EmptyContent,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../empty/empty"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table/table"
import { RecordLink } from "../table/record-link"
import { ToggleGroup, ToggleGroupItem } from "../toggle-group/toggle-group"
import { formatDate, initials, money } from "@/lib/format"
import { matches } from "@/lib/search"

const meta: Meta<typeof ListToolbar> = {
  title: "Pattern Components/ListToolbar",
  // Shown on its pattern page's Code tab (site.ts), not in the sidebar or the Components index.
  component: ListToolbar,
  tags: ["!dev"],
  parameters: {
    layout: "padded",
    docs: { usage: ListToolbarUsage },
  },
  argTypes: {
    search: { control: false },
    filters: { control: false },
    sort: { control: false },
    children: { control: false },
    actions: { control: false },
  },
}

export default meta
type Story = StoryObj<typeof ListToolbar>

type Prospect = {
  id: number
  name: string
  owner: string
  stage: string
  volume: number
  updated: string
  mine: boolean
}

const PROSPECTS: Prospect[] = [
  {
    id: 1,
    name: "Northwind Payments",
    owner: "Dana Whitfield",
    stage: "Proposal",
    volume: 4_200_000,
    updated: "2026-11-18",
    mine: true,
  },
  {
    id: 2,
    name: "Blue Harbor Bank",
    owner: "Marcus Lee",
    stage: "Discovery",
    volume: 1_840_000,
    updated: "2026-11-20",
    mine: false,
  },
  {
    id: 3,
    name: "Cedar Credit Union",
    owner: "Priya Raman",
    stage: "Negotiation",
    volume: 650_000,
    updated: "2026-11-02",
    mine: false,
  },
  {
    id: 4,
    name: "Summit Federal",
    owner: "Dana Whitfield",
    stage: "Won",
    volume: 9_100_000,
    updated: "2026-10-28",
    mine: true,
  },
  {
    id: 5,
    name: "Granite State Bank",
    owner: "Marcus Lee",
    stage: "Proposal",
    volume: 2_300_000,
    updated: "2026-11-12",
    mine: false,
  },
]

const choices = (values: string[]) =>
  values.map((value) => ({ value, text: value }))

const NAME: FilterField<Prospect> = {
  id: "name",
  label: "Name",
  type: "text",
  read: (row) => row.name,
}
const STAGE: FilterField<Prospect> = {
  id: "stage",
  label: "Stage",
  type: "enum",
  all: "All stages",
  options: choices(["Discovery", "Proposal", "Negotiation", "Won"]),
  read: (row) => row.stage,
}
const OWNER: FilterField<Prospect> = {
  id: "owner",
  label: "Owner",
  type: "enum",
  all: "All owners",
  options: ["Dana Whitfield", "Marcus Lee", "Priya Raman"].map((name) => ({
    value: name,
    text: name,
    media: (
      <Avatar size="xs" aria-hidden>
        <AvatarFallback>{initials(name)}</AvatarFallback>
      </Avatar>
    ),
  })),
  read: (row) => row.owner,
}
const VOLUME: FilterField<Prospect> = {
  id: "volume",
  label: "Annual Volume",
  type: "money",
  read: (row) => row.volume,
}
const UPDATED: FilterField<Prospect> = {
  id: "updated",
  label: "Last Updated",
  type: "day",
  read: (row) => row.updated,
}
const MINE: FilterField<Prospect> = {
  id: "mine",
  label: "Assigned to Me",
  type: "boolean",
  read: (row) => row.mine,
}

const FILTER_FIELDS = [NAME, STAGE, OWNER, VOLUME, UPDATED]

const SORT_FIELDS: SortField<Prospect>[] = [
  { value: "name", label: "Name", read: (row) => row.name },
  {
    value: "volume",
    label: "Annual Volume",
    read: (row) => row.volume,
    starts: "desc",
  },
  {
    value: "updated",
    label: "Last Updated",
    read: (row) => row.updated,
    starts: "desc",
  },
]

const matching = (query: string) => (row: Prospect) =>
  matches(row.name, query.trim())

function ProspectTable({
  rows,
  footer,
}: {
  rows: Prospect[]
  /** The card's footer under the rows: the list's pager. */
  footer?: React.ReactNode
}) {
  return (
    <Card className="gap-0 py-0">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Prospect</TableHead>
            <TableHead>Owner</TableHead>
            <TableHead>Stage</TableHead>
            <TableHead className="text-right">Annual Volume</TableHead>
            <TableHead>Last Updated</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id}>
              <TableCell>
                <RecordLink href="#" onClick={(event) => event.preventDefault()}>{row.name}</RecordLink>
              </TableCell>
              <TableCell>{row.owner}</TableCell>
              <TableCell>
                <Badge variant="outline">{row.stage}</Badge>
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {money(row.volume)}
              </TableCell>
              <TableCell className="tabular-nums">
                {formatDate(row.updated)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {footer}
    </Card>
  )
}

function ListToolbarUsage() {
  const [query, setQuery] = useState("")
  const [rules, setRules] = useState<FilterRule[]>([])
  const [sort, setSort] = useState(UNSORTED)
  return (
    <ListToolbar
      search={{
        placeholder: "Search prospects",
        value: query,
        onChange: setQuery,
      }}
      filters={{
        fields: FILTER_FIELDS,
        value: rules,
        onChange: setRules,
      }}
      sort={{ fields: SORT_FIELDS, value: sort, onChange: setSort }}
      actions={<Button>Add Prospect</Button>}
    />
  )
}

/** Advanced filters, the default. Two filters are on, and the Filter button counts them. */
export const Default: Story = {
  render: function Render() {
    const [query, setQuery] = useState("")
    const [rules, setRules] = useState<FilterRule[]>([
      { field: "stage", operator: "is", values: ["Proposal", "Negotiation"] },
      { field: "volume", operator: "gte", values: ["1000000"] },
    ])
    const [sort, setSort] = useState(UNSORTED)
    const rows = sortRows(
      filterRows(PROSPECTS.filter(matching(query)), FILTER_FIELDS, rules),
      SORT_FIELDS,
      sort
    )
    return (
      <div className="flex flex-col gap-5">
        <ListToolbar
          search={{
            placeholder: "Search prospects",
            value: query,
            onChange: setQuery,
          }}
          filters={{ fields: FILTER_FIELDS, value: rules, onChange: setRules }}
          sort={{ fields: SORT_FIELDS, value: sort, onChange: setSort }}
        />
        <ProspectTable rows={rows} />
      </div>
    )
  },
}

/** Two filters on one column. A row must pass both. */
export const SameColumnTwice: Story = {
  render: function Render() {
    const [rules, setRules] = useState<FilterRule[]>([
      { field: "volume", operator: "gte", values: ["1000000"] },
      { field: "volume", operator: "lte", values: ["5000000"] },
    ])
    const rows = filterRows(PROSPECTS, FILTER_FIELDS, rules)
    return (
      <div className="flex flex-col gap-5">
        <ListToolbar
          filters={{ fields: FILTER_FIELDS, value: rules, onChange: setRules }}
        />
        <ProspectTable rows={rows} />
      </div>
    )
  },
}

/** Simple filters, each a select on the row, with one set. */
export const SimpleFilters: Story = {
  render: function Render() {
    const [query, setQuery] = useState("")
    const [rules, setRules] = useState<FilterRule[]>([
      { field: "stage", operator: "is", values: ["Proposal"] },
    ])
    const rows = filterRows(
      PROSPECTS.filter(matching(query)),
      [STAGE, OWNER],
      rules
    )
    return (
      <div className="flex flex-col gap-5">
        <ListToolbar
          search={{
            placeholder: "Search prospects",
            value: query,
            onChange: setQuery,
          }}
          filters={{
            fields: [STAGE, OWNER],
            value: rules,
            onChange: setRules,
            form: "simple",
          }}
        />
        <ProspectTable rows={rows} />
      </div>
    )
  },
}

/** A switch and a span of days as simple filters. */
export const SwitchAndDates: Story = {
  render: function Render() {
    const [rules, setRules] = useState<FilterRule[]>([
      { field: "updated", operator: "between", values: ["2026-11-01", ""] },
    ])
    const rows = filterRows(PROSPECTS, [MINE, UPDATED], rules)
    return (
      <div className="flex flex-col gap-5">
        <ListToolbar
          filters={{
            fields: [MINE, UPDATED],
            value: rules,
            onChange: setRules,
            form: "simple",
          }}
          shown={rows.length}
          total={PROSPECTS.length}
          noun={["prospect", "prospects"]}
        />
        <ProspectTable rows={rows} />
      </div>
    )
  },
}

/** The list's own actions at the right end, after Sort, with the primary action last. */
export const WithActions: Story = {
  render: function Render() {
    const [sort, setSort] = useState(UNSORTED)
    return (
      <ListToolbar
        sort={{ fields: SORT_FIELDS, value: sort, onChange: setSort }}
        actions={
          <>
            <Button variant="outline">
              <UploadIcon data-icon="inline-start" />
              Import
            </Button>
            <Button>
              <PlusIcon data-icon="inline-start" />
              Add Prospect
            </Button>
          </>
        }
      />
    )
  },
}

/** A control only this app needs, such as a Board / Table switch, in the slot before Sort. */
export const WithSlot: Story = {
  render: function Render() {
    const [layout, setLayout] = useState("board")
    const [query, setQuery] = useState("")
    return (
      <ListToolbar
        search={{
          placeholder: "Search opportunities",
          value: query,
          onChange: setQuery,
        }}
      >
        <ToggleGroup
          type="single"
          variant="outline"
          aria-label="Layout"
          required
          value={layout}
          onValueChange={setLayout}
        >
          <ToggleGroupItem value="board">Board</ToggleGroupItem>
          <ToggleGroupItem value="table">Table</ToggleGroupItem>
        </ToggleGroup>
      </ListToolbar>
    )
  },
}

/**
 * The count and pages in the footer of the list's card. Three to a page here, so the pages show with a few rows; an app
 * starts at 25. A new search goes back to page 1.
 */
export const Paged: Story = {
  render: function Render() {
    const [query, setQuery] = useState("")
    const [page, setPage] = useState(1)
    const matched = PROSPECTS.filter(matching(query))
    return (
      <div className="flex flex-col gap-5">
        <ListToolbar
          search={{
            placeholder: "Search prospects",
            value: query,
            onChange: (value) => {
              setQuery(value)
              setPage(1)
            },
          }}
        />
        <ProspectTable
          rows={pageRows(matched, page, 3)}
          footer={
            <CardFooter className="bg-card py-2">
              <ListPager
                page={page}
                pageSize={3}
                total={matched.length}
                noun={["prospect", "prospects"]}
                onPageChange={setPage}
              />
            </CardFooter>
          }
        />
      </div>
    )
  },
}

/** On a phone, Filter and Sort are icon buttons. Filter's count badge says how many filters are on, and its sheet lists and clears them. */
export const Phone: Story = {
  render: function Render() {
    const [rules, setRules] = useState<FilterRule[]>([
      { field: "stage", operator: "is", values: ["Proposal", "Negotiation"] },
      { field: "volume", operator: "gte", values: ["1000000"] },
    ])
    const [query, setQuery] = useState("")
    const [sort, setSort] = useState(UNSORTED)
    return (
      <ListToolbar
        search={{
          placeholder: "Search prospects",
          value: query,
          onChange: setQuery,
        }}
        filters={{ fields: FILTER_FIELDS, value: rules, onChange: setRules }}
        sort={{ fields: SORT_FIELDS, value: sort, onChange: setSort }}
      />
    )
  },
  globals: { viewport: { value: "mobile1", isRotated: false } },
}

/** A search that matches nothing, with `NoResults` in the list's place. */
export const NoMatch: Story = {
  render: function Render() {
    const [query, setQuery] = useState("Acme")
    const rows = PROSPECTS.filter(matching(query))
    return (
      <div className="flex flex-col gap-5">
        <ListToolbar
          search={{
            placeholder: "Search prospects",
            value: query,
            onChange: setQuery,
          }}
        />
        {rows.length === 0 ? (
          <NoResults className="surface" by="search" />
        ) : (
          <ProspectTable rows={rows} />
        )}
      </div>
    )
  },
}

/** A list with no records has an empty state and no toolbar. */
export const EmptyList: Story = {
  render: () => (
    <Empty className="surface">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Building2Icon />
        </EmptyMedia>
        <EmptyTitle>No Prospects</EmptyTitle>
      </EmptyHeader>
      <EmptyContent>
        <Button>
          <PlusIcon data-icon="inline-start" />
          Add Prospect
        </Button>
      </EmptyContent>
    </Empty>
  ),
}
