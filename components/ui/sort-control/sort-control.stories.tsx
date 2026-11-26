import { useState } from "react"
import { PlusIcon } from "lucide-react"
import { Button } from "../button/button"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { SortControl } from "./sort-control"
import { sortRows, UNSORTED, type SortField, type SortState } from "./sort"
import { Card, CardAction, CardHeader, CardTitle } from "../card/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table/table"
import { formatDate } from "@/lib/format"

const meta: Meta<typeof SortControl> = {
  title: "Pattern Components/SortControl",
  // Shown on its pattern page's Code tab (site.ts), not in the sidebar or the Components index.
  component: SortControl,
  tags: ["!dev"],
  parameters: {
    layout: "padded",
    docs: { usage: SortControlUsage },
  },
  argTypes: {
    fields: { control: false },
    value: { control: false },
    onChange: { control: false },
  },
}

export default meta
type Story = StoryObj<typeof SortControl>

type Queue = {
  id: number
  name: string
  open: number
  oldest: string
}

const QUEUES: Queue[] = [
  { id: 1, name: "Chargeback Review", open: 42, oldest: "2026-11-04" },
  { id: 2, name: "High-Risk Merchants", open: 7, oldest: "2026-11-19" },
  { id: 3, name: "Pricing Exceptions", open: 3, oldest: "2026-11-22" },
  { id: 4, name: "Queue 10", open: 15, oldest: "2026-11-11" },
  { id: 5, name: "Queue 9", open: 15, oldest: "2026-11-15" },
]

const FIELDS: SortField<Queue>[] = [
  { value: "name", label: "Name", read: (row) => row.name },
  {
    value: "open",
    label: "Open Alerts",
    read: (row) => row.open,
    starts: "desc",
  },
  {
    value: "oldest",
    label: "Oldest Alert",
    read: (row) => row.oldest,
    starts: "asc",
  },
]

function SortControlUsage() {
  const [value, setValue] = useState(UNSORTED)
  return <SortControl fields={FIELDS} value={value} onChange={setValue} />
}

/** The list in its own order. */
export const Default: Story = {
  render: function Render() {
    const [value, setValue] = useState(UNSORTED)
    return <SortControl fields={FIELDS} value={value} onChange={setValue} />
  },
}

/** A column is chosen, and the button names it. */
export const Sorted: Story = {
  render: function Render() {
    const [value, setValue] = useState<SortState>({
      by: "open",
      direction: "desc",
    })
    return <SortControl fields={FIELDS} value={value} onChange={setValue} />
  },
}

function QueueTable({ rows }: { rows: Queue[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="pl-4">Queue</TableHead>
          <TableHead className="text-right">Open Alerts</TableHead>
          <TableHead className="pr-4">Oldest Alert</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.id}>
            <TableCell className="pl-4">{row.name}</TableCell>
            <TableCell className="text-right tabular-nums">
              {row.open}
            </TableCell>
            <TableCell className="pr-4 tabular-nums">
              {formatDate(row.oldest)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/** A list inside a card has its Sort in the card's header. */
export const InACard: Story = {
  render: function Render() {
    const [value, setValue] = useState<SortState>({
      by: "oldest",
      direction: "asc",
    })
    return (
      <Card className="w-full max-w-2xl gap-0 py-0">
        <CardHeader className="flex items-center justify-between py-3">
          <CardTitle>Detection Queues</CardTitle>
          <CardAction>
            <SortControl
              fields={FIELDS}
              value={value}
              onChange={setValue}
              size="sm"
            />
          </CardAction>
        </CardHeader>
        <QueueTable rows={sortRows(QUEUES, FIELDS, value)} />
      </Card>
    )
  },
}

/** A card whose list has both Sort and Add. Sort comes first. */
export const WithAdd: Story = {
  render: function Render() {
    const [value, setValue] = useState<SortState>({
      by: "oldest",
      direction: "asc",
    })
    return (
      <Card className="w-full max-w-2xl gap-0 py-0">
        <CardHeader className="flex items-center justify-between py-3">
          <CardTitle>Detection Queues</CardTitle>
          <CardAction className="flex items-center gap-2">
            <SortControl
              fields={FIELDS}
              value={value}
              onChange={setValue}
              size="sm"
            />
            <Button variant="outline" size="sm">
              <PlusIcon />
              Add Queue
            </Button>
          </CardAction>
        </CardHeader>
        <QueueTable rows={sortRows(QUEUES, FIELDS, value)} />
      </Card>
    )
  },
}
