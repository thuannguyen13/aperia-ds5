import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { MoreHorizontalIcon } from "lucide-react"
import { Button } from "@/components/ui/button/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu/dropdown-menu"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet/sheet"

// Test-only stories for tests/behavior/sheet.spec.ts: states no story in components/ui/sheet shows.
const meta: Meta = {
  title: "Tests/Sheet",
  tags: ["!dev", "!autodocs", "behavior-test"],
}

export default meta
type Story = StoryObj

/** A sheet open on load whose footer holds Cancel and an action, written plainly with no classes on the footer. */
export const FooterWithAction: Story = {
  render: () => (
    <Sheet defaultOpen>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Reassign Northwind Payments</SheetTitle>
          <SheetDescription>Dana Whitfield owns it today.</SheetDescription>
        </SheetHeader>
        <p className="text-sm">The new owner gets its open tasks and its notes.</p>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">Cancel</Button>
          </SheetClose>
          <Button>Reassign</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
}

/** A sheet open on load from the given edge, holding a few lines, or more lines than a top or bottom sheet's cap. */
function EdgeSheet({ side, lines }: { side: "top" | "bottom"; lines: number }) {
  return (
    <Sheet defaultOpen>
      <SheetContent side={side}>
        <SheetHeader>
          <SheetTitle>Activity</SheetTitle>
          <SheetDescription>Northwind Payments</SheetDescription>
        </SheetHeader>
        {Array.from({ length: lines }, (_, i) => (
          <p key={i} className="text-sm">
            Called about the renewal, day {i + 1}.
          </p>
        ))}
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

/** A sheet from the top edge, open on load, with a few lines: no component story opens a sheet from the top. */
export const FromTop: Story = { render: () => <EdgeSheet side="top" lines={3} /> }

/** A sheet from the top edge whose content is taller than its cap of 85% of the screen's height. */
export const TallFromTop: Story = { render: () => <EdgeSheet side="top" lines={80} /> }

/** A sheet from the bottom edge whose content is taller than its cap of 85% of the screen's height. */
export const TallFromBottom: Story = { render: () => <EdgeSheet side="bottom" lines={80} /> }

/**
 * A sheet the app opens from its own state, with no `SheetTrigger`: from a View All button, and from a menu item in
 * More Actions. A field before them gives focus somewhere else to be.
 */
export const OpenedFromAppState: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <div className="flex items-center gap-2">
        <input aria-label="Note" className="h-8 rounded-md border px-2 text-sm" />
        <Button variant="outline" onClick={() => setOpen(true)}>
          View All
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" aria-label="More Actions">
              <MoreHorizontalIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => setOpen(true)}>View Notes</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Notes</SheetTitle>
            </SheetHeader>
            <p className="text-sm">Called about the renewal.</p>
            <SheetFooter>
              <SheetClose asChild>
                <Button variant="outline">Close</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    )
  },
}
