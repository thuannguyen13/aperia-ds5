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
import { formatCurrency } from "@/lib/format"
import { Badge } from "../badge/badge"
import { RecordLink } from "./record-link"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "../hover-card/hover-card"
import { Item, ItemContent, ItemGroup, ItemTitle } from "../item/item"
import { useState } from "react"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "../sheet/sheet"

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
              {formatCurrency(inv.amount)}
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
              {formatCurrency(inv.amount)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Total</TableCell>
          <TableCell className="text-right tabular-nums">
            {formatCurrency(invoices.reduce((sum, inv) => sum + inv.amount, 0))}
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
}

/**
 * Each invoice opens from its number, a link to the invoice's page in the Link color. The rest of the row is plain
 * text, and a click on it does nothing.
 */
export const OpensFromItsName: Story = {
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
            <TableCell>
              <RecordLink href={`#invoice-${inv.id}`}>{inv.id}</RecordLink>
            </TableCell>
            <TableCell>{inv.status}</TableCell>
            <TableCell className="text-right tabular-nums">
              {formatCurrency(inv.amount)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}

function OpensInSheetTable() {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <>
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
              <TableCell>
                <RecordLink onClick={() => setOpen(inv.id)}>{inv.id}</RecordLink>
              </TableCell>
              <TableCell>{inv.status}</TableCell>
              <TableCell className="text-right tabular-nums">
                {formatCurrency(inv.amount)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Sheet open={open !== null} onOpenChange={(next) => !next && setOpen(null)}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Invoice {open}</SheetTitle>
            <SheetDescription>The invoice's details open beside the list.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </>
  )
}

/** Each invoice opens in a sheet from its number, a button with the same look as a link. */
export const OpensInASheet: Story = {
  render: () => <OpensInSheetTable />,
}

const deals = [
  { id: "659", name: "Northwind Payments", owner: "Dana Whitfield", team: ["Marcus Lee", "Priya Raman"], stage: "Proposal" },
  { id: "660", name: "Blue Harbor Bank", owner: "Marcus Lee", team: [], stage: "Discovery" },
  { id: "661", name: "Cedar Credit Union", owner: "Priya Raman", team: ["Dana Whitfield"], stage: "Negotiation" },
]

/**
 * Everything users can click in a cell is in the Link color: the deal's name opens the deal, the owner's name opens
 * the person's page, and "+2" shows the rest of the team. The stage and the rest of the row are plain text.
 */
export const ClickableCells: Story = {
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Prospect</TableHead>
          <TableHead>Team</TableHead>
          <TableHead>Stage</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {deals.map((deal) => (
          <TableRow key={deal.id}>
            <TableCell>
              <RecordLink href={`#deal-${deal.id}`}>{deal.name}</RecordLink>
            </TableCell>
            <TableCell>
              <RecordLink href={`#person-${deal.owner}`}>{deal.owner}</RecordLink>
              {deal.team.length > 0 && (
                <>
                  {" "}
                  <HoverCard openDelay={300}>
                    <HoverCardTrigger asChild>
                      <RecordLink aria-label={`${deal.team.length} more on the team`}>
                        +{deal.team.length}
                      </RecordLink>
                    </HoverCardTrigger>
                    <HoverCardContent align="start">
                      <ItemGroup>
                        {deal.team.map((person) => (
                          <Item key={person} size="xs">
                            <ItemContent>
                              <ItemTitle>{person}</ItemTitle>
                            </ItemContent>
                          </Item>
                        ))}
                      </ItemGroup>
                    </HoverCardContent>
                  </HoverCard>
                </>
              )}
            </TableCell>
            <TableCell>{deal.stage}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}
