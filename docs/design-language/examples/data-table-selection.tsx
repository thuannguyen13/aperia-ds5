import type { ReactNode } from "react"
import { DownloadIcon } from "lucide-react"
import {
  Button,
  Card,
  CardFooter,
  Checkbox,
  ListPager,
  ListToolbar,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "aperia-ds5"
import { money } from "@/lib/format"
import { DoDont } from "../blocks"
import { SelectionBar } from "../recipes"
import { NameLink } from "./shared"

// The Data Table page's Do / Don't pairs on selecting rows, keyed by each rule's heading: a list of merchants built from
// the data table's parts, with the selection bar at the toolbar's right end in the place of the list's actions.

type Merchant = {
  id: string
  name: string
  stage: string
  owner: string
  volume: number
  /** A merchant other records use, which cannot be deleted. */
  inUse?: boolean
}

const MERCHANTS: Merchant[] = [
  {
    id: "m1",
    name: "Harbor Coffee",
    stage: "Active",
    owner: "Dana Whitfield",
    volume: 482_150,
  },
  {
    id: "m2",
    name: "Northside Hardware",
    stage: "Onboarding",
    owner: "Marcus Lee",
    volume: 129_400,
  },
  {
    id: "m3",
    name: "Lumen Pharmacy",
    stage: "Active",
    owner: "Dana Whitfield",
    volume: 903_220,
    inUse: true,
  },
  {
    id: "m4",
    name: "Parkway Auto",
    stage: "Closed",
    owner: "Priya Shah",
    volume: 58_710,
  },
  {
    id: "m5",
    name: "Blue Fern Florist",
    stage: "Active",
    owner: "Marcus Lee",
    volume: 76_300,
  },
  {
    id: "m6",
    name: "Summit Outfitters",
    stage: "Onboarding",
    owner: "Priya Shah",
    volume: 344_980,
    inUse: true,
  },
]

const NOUN = ["merchant", "merchants"] as const

/** A few rows of the list, with the ticked ones in the Selected state. `all` overrides Select all's look. */
function Rows({
  ticked,
  rows = MERCHANTS.slice(0, 4),
  all,
  footer,
}: {
  ticked: string[]
  rows?: Merchant[]
  all?: boolean | "indeterminate"
  /** The card's footer under the rows, such as the list's pager. */
  footer?: ReactNode
}) {
  const header =
    all ??
    (ticked.length === rows.length
      ? true
      : ticked.length > 0
        ? "indeterminate"
        : false)
  return (
    <Card className="gap-0 py-0">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-0">
              <Checkbox aria-label="Select All on This Page" checked={header} />
            </TableHead>
            <TableHead>Merchant</TableHead>
            <TableHead className="text-right">Monthly Volume</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => {
            const on = ticked.includes(row.id)
            return (
              <TableRow key={row.id} data-state={on ? "selected" : undefined}>
                <TableCell>
                  <Checkbox aria-label={`Select ${row.name}`} checked={on} />
                </TableCell>
                <TableCell className="whitespace-normal">
                  <NameLink>{row.name}</NameLink>
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {money(row.volume)}
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
      {footer}
    </Card>
  )
}

/** The list's pager in its card's footer: page 1 of 57 merchants, 4 to a page. */
const pager = (
  <CardFooter className="bg-card py-2">
    <ListPager
      page={1}
      pageSize={4}
      total={57}
      noun={NOUN}
      onPageChange={() => {}}
    />
  </CardFooter>
)

function Bar({ count }: { count: number }) {
  return (
    <SelectionBar count={count} label="Selected merchants" onClear={() => {}}>
      <Button variant="outline">
        <DownloadIcon data-icon="inline-start" />
        Export Selected
      </Button>
      <Button variant="destructive">Delete Selected</Button>
    </SelectionBar>
  )
}

/** The list toolbar with its search; `selected` puts the selection bar in the place of `children`, the list's actions. */
function Toolbar({
  query = "",
  selected = 0,
  children,
}: {
  query?: string
  selected?: number
  children?: ReactNode
}) {
  return (
    <ListToolbar
      search={{
        placeholder: "Search merchants",
        value: query,
        onChange: () => {},
      }}
      actions={selected > 0 ? <Bar count={selected} /> : children}
    />
  )
}

function Stack({ children }: { children: ReactNode }) {
  return <div className="flex w-full flex-col gap-5">{children}</div>
}

export const dataTableSelectionExamples = {
  "Select the rows on the page shown": (
    <DoDont
      stack
      good={
        <Stack>
          <Toolbar selected={4} />
          <Rows ticked={["m1", "m2", "m3", "m4"]} footer={pager} />
        </Stack>
      }
      bad={
        <Stack>
          <Toolbar selected={57} />
          <Rows ticked={["m1", "m2", "m3", "m4"]} footer={pager} />
        </Stack>
      }
      goodNote="Select all ticks the 4 rows in view"
      badNote="one tick selects all 57, most of them on pages no one has opened"
    />
  ),
  "Clear the selection when the search or filters change": (
    <DoDont
      stack
      good={
        <Stack>
          <Toolbar query="harbor" />
          <Rows ticked={[]} rows={MERCHANTS.slice(0, 1)} />
        </Stack>
      }
      bad={
        <Stack>
          <Toolbar query="harbor" selected={3} />
          <Rows ticked={["m1"]} rows={MERCHANTS.slice(0, 1)} />
        </Stack>
      }
      goodNote="the search for harbor cleared the selection"
      badNote="3 selected, but only 1 row is in view after the search"
    />
  ),
}
