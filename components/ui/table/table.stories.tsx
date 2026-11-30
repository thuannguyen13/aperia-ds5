import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
} from "./table"
import { money } from "@/lib/format"
import { Badge } from "../badge/badge"
import { opensOnClick } from "../app-shell/open-record"

const meta: Meta<typeof Table> = {
  title: "Components/Lists and Tables/Table",
  component: Table,
}

export default meta
type Story = StoryObj<typeof Table>

const invoices = [
  { id: "1001", status: "Paid", method: "Card", amount: 250 },
  { id: "1002", status: "Pending", method: "PayPal", amount: 150 },
  { id: "1003", status: "Unpaid", method: "Bank", amount: 350 },
  { id: "1004", status: "Paid", method: "Card", amount: 450 },
]

/** Four columns, with a caption under the table and the amounts right-aligned. */
export const Default: Story = {
  render: () => (
    <Table>
      <TableCaption>Recent invoices</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((inv) => (
          <TableRow key={inv.id}>
            <TableCell className="font-medium">{inv.id}</TableCell>
            <TableCell>{inv.status}</TableCell>
            <TableCell>{inv.method}</TableCell>
            <TableCell className="text-right tabular-nums">
              {money(inv.amount)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}

/** A footer row with a total, and a badge for each status. */
export const WithFooter: Story = {
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((inv) => (
          <TableRow key={inv.id}>
            <TableCell className="font-medium">{inv.id}</TableCell>
            <TableCell>
              <Badge
                variant={
                  inv.status === "Paid"
                    ? "default"
                    : inv.status === "Pending"
                      ? "secondary"
                      : "destructive"
                }
              >
                {inv.status}
              </Badge>
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {money(inv.amount)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Total</TableCell>
          <TableCell className="text-right tabular-nums">
            {money(invoices.reduce((sum, inv) => sum + inv.amount, 0))}
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
}

/** A row that opens its record when users select it, press Enter, or press Space. */
export const OpensRecord: Story = {
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((inv) => (
          <TableRow
            key={inv.id}
            {...opensOnClick(inv.id, () => alert(`Open ${inv.id}`))}
          >
            <TableCell className="font-medium">{inv.id}</TableCell>
            <TableCell>{inv.status}</TableCell>
            <TableCell className="text-right tabular-nums">
              {money(inv.amount)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}
