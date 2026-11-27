import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "./dialog"
import { Button } from "../button/button"
import { Card } from "../card/card"
import { Badge } from "../badge/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table/table"

const ROWS = [
  { name: "Northwind Payments", stage: "Proposal", ready: true },
  { name: "Harbor Lane Bistro", stage: "Negotiation", ready: true },
  { name: "Apex Digital Goods", stage: "Discovery", ready: false },
]

const meta: Meta<typeof Dialog> = {
  title: "Components/Containment/Dialog",
  component: Dialog,
  // Their props get a table each on the component's page.
  parameters: { docs: { subcomponents: { DialogContent, DialogFooter } } },
  // No controls: an open dialog would cover the page.
  argTypes: {
    open: { control: false },
    defaultOpen: { control: false },
    onOpenChange: { control: false },
  },
}

export default meta
type Story = StoryObj<typeof Dialog>

/** A review dialog: rows to check before they save, wide on a screen and filling the screen on a phone. */
export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Review Import</Button>
      </DialogTrigger>
      <DialogContent className="max-sm:inset-0 max-sm:h-dvh max-sm:max-w-none max-sm:translate-x-0 max-sm:translate-y-0 max-sm:overflow-y-auto max-sm:rounded-none max-sm:ring-0 sm:max-w-6xl">
        <DialogHeader>
          <DialogTitle>Review Import</DialogTitle>
          <DialogDescription>
            2 of 3 rows are ready to save. Fix the row marked Error, or skip it.
          </DialogDescription>
        </DialogHeader>
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Stage</TableHead>
                <TableHead>Row</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ROWS.map((row) => (
                <TableRow key={row.name}>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.stage}</TableCell>
                  <TableCell>
                    <Badge variant={row.ready ? "outline" : "destructive"}>
                      {row.ready ? "Ready" : "Error"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button>Save 2 Rows</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

/** A dialog with no × at the top right, so only its buttons close it. */
export const WithoutCloseButton: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open Dialog</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Session Expiring</DialogTitle>
          <DialogDescription>
            Your session will expire in 5 minutes. Do you want to extend it?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline">Sign Out</Button>
          <Button>Extend Session</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}
