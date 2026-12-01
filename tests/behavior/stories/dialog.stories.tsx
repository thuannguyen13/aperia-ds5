import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { MoreHorizontalIcon } from "lucide-react"
import { Button } from "@/components/ui/button/button"
import { Input } from "@/components/ui/input/input"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu/dropdown-menu"

// Test-only stories for tests/behavior/dialog.spec.ts: states no story in components/ui/dialog shows.
const meta: Meta = {
  title: "Tests/Dialog",
  tags: ["!dev", "!autodocs", "behavior-test"],
}

export default meta
type Story = StoryObj

/** A title longer than the dialog is wide, open on load. */
export const LongTitle: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Flag Northwind Payments and Harbor Lane Bistro for Review by the Risk Team This Quarter
          </DialogTitle>
          <DialogDescription>The risk team reviews both merchants.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button>Send Flag</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

/**
 * A dialog the app opens from its own state, with no `DialogTrigger`: from a Flag button, and from a menu item in More
 * Actions. A field before them gives focus somewhere else to be.
 */
export const OpenedFromAppState: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <div className="flex items-center gap-2">
        <Input aria-label="Note" />
        <Button variant="outline" onClick={() => setOpen(true)}>
          Flag
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" aria-label="More Actions">
              <MoreHorizontalIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => setOpen(true)}>Flag for Review</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Flag for Review</DialogTitle>
              <DialogDescription>The risk team reviews the merchant.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button onClick={() => setOpen(false)}>Send Flag</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    )
  },
}
