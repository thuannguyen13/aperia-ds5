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
import { Card, CardContent } from "../card/card"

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

/** Details beside the page, in a Card the title names, with a Close button in the footer. */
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
        <Card>
          <CardContent>
            <dl className="text-sm">
              {[
                ["Owner", "Dana Whitfield"],
                ["Stage", "Proposal"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)] items-baseline gap-4 py-1"
                >
                  <dt className="wrap-anywhere text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="min-w-0 wrap-anywhere">{value}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>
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
        <nav>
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
          <SheetDescription>Choose a format.</SheetDescription>
        </SheetHeader>
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1">
            CSV
          </Button>
          <Button variant="outline" className="flex-1">
            Excel
          </Button>
          <Button variant="outline" className="flex-1">
            JSON
          </Button>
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
