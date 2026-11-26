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

/** Details from the bottom of the screen, with Close in the footer. */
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
        <dl className="grid gap-3 px-4 pb-2 text-sm">
          <div>
            <dt className="text-muted-foreground">Owner</dt>
            <dd>Dana Whitfield</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Stage</dt>
            <dd>Proposal</dd>
          </div>
        </dl>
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
        <div className="flex flex-col gap-1 px-4">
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
