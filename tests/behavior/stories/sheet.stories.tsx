import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Columns2Icon, MoreHorizontalIcon } from "lucide-react"
import { Button } from "@/components/ui/button/button"
import { Input } from "@/components/ui/input/input"
import { SheetForm } from "@/components/ui/sheet-form/sheet-form"
import { useSheetForm } from "@/components/ui/sheet-form/use-sheet-form"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu/dropdown-menu"
import {
  Sheet,
  SheetAction,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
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
        <Input aria-label="Note" />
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

/**
 * A sheet open on load from `side` (right by default), whose Open Second Sheet button opens a right sheet over it,
 * and that one's Open Third Sheet a third: stacked sheets.
 */
function StackedSheets({ side }: { side: "right" | "left" | "top" | "bottom" }) {
  return (
    <Sheet defaultOpen>
      <SheetContent side={side} data-testid="first">
        <SheetHeader>
          <SheetTitle>First Sheet</SheetTitle>
        </SheetHeader>
        <p className="text-sm">The sheet underneath.</p>
        <SheetFooter>
          <Sheet>
            <SheetTrigger asChild>
              <Button>Open Second Sheet</Button>
            </SheetTrigger>
            <SheetContent data-testid="second">
              <SheetHeader>
                <SheetTitle>Second Sheet</SheetTitle>
              </SheetHeader>
              <p className="text-sm">The sheet on top.</p>
              <SheetFooter>
                <Sheet>
                  <SheetTrigger asChild>
                    <Button>Open Third Sheet</Button>
                  </SheetTrigger>
                  <SheetContent data-testid="third">
                    <SheetHeader>
                      <SheetTitle>Third Sheet</SheetTitle>
                    </SheetHeader>
                    <p className="text-sm">The third sheet.</p>
                  </SheetContent>
                </Sheet>
                <SheetClose asChild>
                  <Button variant="outline">Close Second Sheet</Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

/** Stacked sheets: a right sheet with another right sheet opened over it. */
export const Stacked: Story = { render: () => <StackedSheets side="right" /> }

/** Stacked sheets over a sheet from the left. */
export const StackedFromLeft: Story = { render: () => <StackedSheets side="left" /> }

/** Stacked sheets over a sheet from the bottom, which stays in place. */
export const StackedFromBottom: Story = { render: () => <StackedSheets side="bottom" /> }

/** The app's own form component, whose root is a SheetForm, as Sales Portal writes each of its forms. */
function NoteForm() {
  const form = useSheetForm({ note: "" })
  return (
    <SheetForm form={form} onSubmit={() => {}} pending={false} submit="Save Note">
      {Array.from({ length: 30 }, (_, i) => (
        <Input key={i} aria-label={`Line ${i + 1}`} className="mb-2" />
      ))}
    </SheetForm>
  )
}

/** A plain sheet, open on load, holding the app's form component one level under its header. */
export const NestedSheetForm: Story = {
  render: () => (
    <Sheet defaultOpen>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Add Note</SheetTitle>
          <SheetDescription>Northwind Payments</SheetDescription>
        </SheetHeader>
        <NoteForm />
      </SheetContent>
    </Sheet>
  ),
}

/** A sheet open on load with a view action in its header, a long title, and a description. */
export const HeaderAction: Story = {
  render: () => (
    <Sheet defaultOpen>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Case 48213 for Northwind Payments and Card Services of North America</SheetTitle>
          <SheetDescription>Opened 10/28/2026</SheetDescription>
          <SheetAction>
            <Button variant="ghost" size="sm">
              <Columns2Icon data-icon="inline-start" />
              Open in Split View
            </Button>
          </SheetAction>
        </SheetHeader>
        <p>The case's details.</p>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">Cancel</Button>
          </SheetClose>
          <Button>Save</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
}
