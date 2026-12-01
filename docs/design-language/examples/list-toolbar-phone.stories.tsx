import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Card,
  ListToolbar,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type FilterField,
  type FilterRule,
} from "aperia-ds5"
import { UNSORTED } from "aperia-ds5/list"
import { NameLink } from "./shared"

// The list toolbar on a phone, with the list it controls under it, drawn in a 390-wide frame for the List Toolbar and
// Filters pages (Canvas with `inline: false`), so it reads as a phone's screen. Hidden from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/List Toolbar Phone",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

const FIELDS: FilterField[] = [
  {
    id: "status",
    label: "Status",
    type: "enum",
    options: ["Open", "Closed"].map((value) => ({ value, text: value })),
  },
  { id: "amount", label: "Amount", type: "number" },
]

const ROWS = [
  { name: "Item A", amount: "$12,400" },
  { name: "Item B", amount: "$8,250" },
  { name: "Item C", amount: "$31,000" },
  { name: "Item D", amount: "$5,900" },
  { name: "Item E", amount: "$19,300" },
]

function PhoneList() {
  const [rules, setRules] = useState<FilterRule[]>([
    { field: "status", operator: "is", values: ["Open"] },
    { field: "amount", operator: "gte", values: ["5000"] },
  ])
  const [query, setQuery] = useState("")
  const [sort, setSort] = useState(UNSORTED)
  return (
    <div className="flex min-h-screen flex-col gap-4 bg-background p-4">
      <ListToolbar
        search={{ placeholder: "Search items", value: query, onChange: setQuery }}
        filters={{ fields: FIELDS, value: rules, onChange: setRules }}
        sort={{
          fields: [
            { value: "name", label: "Name" },
            { value: "amount", label: "Amount" },
          ],
          value: sort,
          onChange: setSort,
        }}
        shown={ROWS.length}
        total={12}
      />
      <Card className="gap-0 py-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ROWS.map((row) => (
              <TableRow key={row.name}>
                <TableCell>
                  <NameLink>{row.name}</NameLink>
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {row.amount}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}

/** The toolbar on a phone, with two filters on: the search, then Filter and Sort as icon buttons, over the list. */
export const Toolbar: Story = {
  render: () => <PhoneList />,
  globals: { viewport: { value: "mobile1", isRotated: false } },
}
