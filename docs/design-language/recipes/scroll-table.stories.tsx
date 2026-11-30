import type { Meta, StoryObj } from "@storybook/react-vite"
import { ScrollTable } from "./scroll-table"
import { EmptyValue } from "./empty-value"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table/table"
import { RecordLink } from "@/components/ui/table/record-link"
import { TitledCard } from "./titled-card"
import { formatDate, money } from "@/lib/format"

const meta: Meta<typeof ScrollTable> = {
  title: "Design Language/Recipes/ScrollTable",
  component: ScrollTable,
  tags: ["!dev"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A table in a region that scrolls it sideways when it is wider than its box.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
  args: {
    label: "Merchants",
  },
  argTypes: {
    label: { control: "text" },
    className: { control: "text" },
    children: { control: false },
  },
}

export default meta
type Story = StoryObj<typeof ScrollTable>

const MERCHANTS = [
  {
    name: "Lone Star Grocers",
    mid: "4450 1123 0098",
    mcc: "5411",
    city: "Austin, TX",
    boarded: "2026-03-14",
    volume: 312_400,
    chargebacks: 4,
    queue: "Chargeback Disputes",
  },
  {
    name: "Bayou Auto Parts",
    mid: "4450 1123 0142",
    mcc: "5533",
    city: "Baton Rouge, LA",
    boarded: "2026-06-02",
    volume: 98_750,
    chargebacks: 0,
    queue: null,
  },
  {
    name: "Pecan Street Coffee",
    mid: "4450 1123 0187",
    mcc: "5814",
    city: "San Antonio, TX",
    boarded: "2026-09-21",
    volume: 48_900,
    chargebacks: 1,
    queue: "Underwriting Review",
  },
]

/** `onPage`: the table sits straight on the page, so its first and last cells take the 16px line themselves. Inside a
 * Card, the card sets that line. */
function MerchantTable({ onPage = false }: { onPage?: boolean }) {
  const first = onPage ? "pl-4" : undefined
  const last = onPage ? "pr-4" : undefined
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className={first}>Merchant</TableHead>
          <TableHead>MID</TableHead>
          <TableHead>MCC</TableHead>
          <TableHead>City</TableHead>
          <TableHead>Boarded</TableHead>
          <TableHead className="text-right">Monthly Volume</TableHead>
          <TableHead className="text-right">Chargebacks</TableHead>
          <TableHead className={last}>Queue</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {MERCHANTS.map((m) => (
          <TableRow key={m.mid}>
            <TableCell className={first}>
              <RecordLink href="#" onClick={(event) => event.preventDefault()}>{m.name}</RecordLink>
            </TableCell>
            <TableCell className="tabular-nums">{m.mid}</TableCell>
            <TableCell className="tabular-nums">{m.mcc}</TableCell>
            <TableCell>{m.city}</TableCell>
            <TableCell className="tabular-nums">
              {formatDate(m.boarded)}
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {money(m.volume)}
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {m.chargebacks}
            </TableCell>
            <TableCell className={last}>{m.queue ?? <EmptyValue />}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/** A table on the page itself: the region is the surface. Tab to it and scroll with the arrow keys. */
export const Default: Story = {
  args: { className: "surface" },
  render: (args) => (
    <ScrollTable {...args}>
      <MerchantTable onPage />
    </ScrollTable>
  ),
}

/** In a card, the card is the surface and the region needs no class. */
export const InTitledCard: Story = {
  render: (args) => (
    <TitledCard title="Merchants" figure={MERCHANTS.length}>
      <ScrollTable {...args}>
        <MerchantTable />
      </ScrollTable>
    </TitledCard>
  ),
}
