import type { Meta, StoryObj } from "@storybook/react-vite"
import { EmptyValue, HiddenValue, NoneText } from "./empty-value"
import { DetailRow, DetailSection } from "./detail-section"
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
import { formatCurrency } from "@/lib/format"

const meta: Meta<typeof EmptyValue> = {
  title: "Design Language/Recipes/EmptyValue",
  component: EmptyValue,
  tags: ["!dev"],
  parameters: {
    docs: {
      description: {
        component:
          "The muted marks for a missing value, an empty optional field, and a hidden amount.",
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof EmptyValue>

export const Default: Story = {}

export const None: Story = {
  render: () => <NoneText>No priority</NoneText>,
}

export const Hidden: Story = {
  render: () => <HiddenValue />,
}

const MERCHANTS = [
  {
    name: "Lone Star Grocers",
    mcc: "5411",
    volume: 312_400 as number | null,
    chargebacks: 4 as number | null,
    hidden: false,
  },
  {
    name: "Bayou Auto Parts",
    mcc: "5533",
    volume: null,
    chargebacks: 0,
    hidden: false,
  },
  {
    name: "Pecan Street Coffee",
    mcc: "5814",
    volume: 48_900,
    chargebacks: null,
    hidden: true,
  },
]

/** In a table: a dash where there is no value, 0 where there is one, and the figure's shape where it's hidden. */
export const InTable: Story = {
  render: () => (
    <div className="w-[36rem] max-w-[calc(100vw-2rem)]">
      <TitledCard title="Merchants">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Merchant</TableHead>
              <TableHead>MCC</TableHead>
              <TableHead className="text-right">Chargebacks</TableHead>
              <TableHead className="text-right">Monthly Volume</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MERCHANTS.map((m) => (
              <TableRow key={m.name}>
                <TableCell>
                  <RecordLink href="#" onClick={(event) => event.preventDefault()}>{m.name}</RecordLink>
                </TableCell>
                <TableCell className="tabular-nums">{m.mcc}</TableCell>
                <TableCell className="text-right tabular-nums">
                  {m.chargebacks === null ? <EmptyValue /> : m.chargebacks}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {m.hidden ? (
                    <HiddenValue />
                  ) : m.volume === null ? (
                    <EmptyValue />
                  ) : (
                    formatCurrency(m.volume)
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TitledCard>
    </div>
  ),
}

/** In detail rows: a missing value is a dash, an empty optional pick reads "No [field]". */
export const InDetails: Story = {
  render: () => (
    <div className="w-96 max-w-[calc(100vw-2rem)]">
      <DetailSection title="Details">
        <DetailRow label="Company">Northwind Payments</DetailRow>
        <DetailRow label="Website">
          <EmptyValue />
        </DetailRow>
        <DetailRow label="Priority">
          <NoneText>No priority</NoneText>
        </DetailRow>
        <DetailRow label="Annual Volume">
          <HiddenValue />
        </DetailRow>
      </DetailSection>
    </div>
  ),
}
