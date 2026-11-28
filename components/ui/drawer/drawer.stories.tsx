import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from "./drawer"
import { Button } from "../button/button"
import { Card, CardContent } from "../card/card"

const meta: Meta<typeof Drawer> = {
  title: "Components/Containment/Drawer",
  component: Drawer,
  tags: ["autodocs"],
  // No controls: an open drawer would cover the page.
  argTypes: {
    open: { control: false },
    onOpenChange: { control: false },
    direction: { control: false },
  },
}

export default meta
type Story = StoryObj<typeof Drawer>

/** Details from the bottom of the screen, in a Card the title names, with Close in the footer. */
export const Default: Story = {
  render: () => (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">View Details</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Northwind Payments</DrawerTitle>
          <DrawerDescription>Card issuing and acquiring.</DrawerDescription>
        </DrawerHeader>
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
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">Close</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
}

/** A drawer from the left edge. */
export const FromLeft: Story = {
  render: () => (
    <Drawer direction="left">
      <DrawerTrigger asChild>
        <Button variant="outline">Open Left Drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Navigation</DrawerTitle>
          <DrawerDescription>Go to a page.</DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-col gap-1">
          {["Dashboard", "Prospects", "Pipeline", "Settings"].map((item) => (
            <button
              key={item}
              className="rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted"
            >
              {item}
            </button>
          ))}
        </div>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline">Close</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
}
