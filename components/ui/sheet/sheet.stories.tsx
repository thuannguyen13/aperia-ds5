import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from "./sheet"
import { Button } from "../button/button"

const meta: Meta<typeof Sheet> = {
  title: "Components/Containment/Sheet",
  component: Sheet,
  tags: ["autodocs"],
  // Their props get a table each on the component's page.
  parameters: { docs: { subcomponents: { SheetContent } } },
  // No controls: an open sheet would cover the page.
  argTypes: {
    open: { control: false },
    defaultOpen: { control: false },
    onOpenChange: { control: false },
  },
}

export default meta
type Story = StoryObj<typeof Sheet>

/** Details beside the page, with a Close button in the footer. */
export const Default: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">View Details</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Northwind Payments</SheetTitle>
          <SheetDescription>Card issuing and acquiring.</SheetDescription>
        </SheetHeader>
        <dl className="grid gap-3 px-4 py-2 text-sm">
          <div>
            <dt className="text-muted-foreground">Owner</dt>
            <dd>Dana Whitfield</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Stage</dt>
            <dd>Proposal</dd>
          </div>
        </dl>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
}

/** A sheet from the left edge. */
export const FromLeft: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open Left Sheet</Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Navigation</SheetTitle>
          <SheetDescription>Go to a page.</SheetDescription>
        </SheetHeader>
        <nav className="px-4 py-2">
          {["Dashboard", "Prospects", "Pipeline", "Settings"].map((item) => (
            <button
              key={item}
              className="flex w-full rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted"
            >
              {item}
            </button>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  ),
}

/** A sheet from the bottom edge. */
export const FromBottom: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open Bottom Sheet</Button>
      </SheetTrigger>
      <SheetContent side="bottom">
        <SheetHeader>
          <SheetTitle>Export Data</SheetTitle>
          <SheetDescription>
            Choose a format.
          </SheetDescription>
        </SheetHeader>
        <div className="flex gap-2 px-4 py-2">
          <Button variant="outline" className="flex-1">CSV</Button>
          <Button variant="outline" className="flex-1">Excel</Button>
          <Button variant="outline" className="flex-1">JSON</Button>
        </div>
        <SheetFooter className="p-4">
          <SheetClose asChild>
            <Button variant="outline">Cancel</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
}
