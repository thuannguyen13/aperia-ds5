import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/button/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover/popover"

// Test-only stories for tests/behavior/popover.spec.ts: states no story in components/ui/popover shows.
const meta: Meta = {
  title: "Tests/Popover",
  tags: ["!dev", "!autodocs", "behavior-test"],
}

export default meta
type Story = StoryObj

const FIELDS = Array.from(
  { length: 40 },
  (_, index) => `Merge Field ${index + 1}`
)

/** A popover whose content, a title and 40 buttons, is taller than the screen. */
export const TallContent: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Insert Field</Button>
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Insert Field</PopoverTitle>
          <PopoverDescription>
            Pick a field to add to the email.
          </PopoverDescription>
        </PopoverHeader>
        {FIELDS.map((name) => (
          <Button key={name} variant="ghost" className="justify-start">
            {name}
          </Button>
        ))}
      </PopoverContent>
    </Popover>
  ),
}

/** A popover with a title and a description, and one with a title longer than the popover is wide. */
export const WithTitle: Story = {
  render: () => (
    <div className="flex gap-2">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">Usage</Button>
        </PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Plan Usage</PopoverTitle>
            <PopoverDescription>12 of 20 seats are taken.</PopoverDescription>
          </PopoverHeader>
          <Button>Add Seats</Button>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">Long Title</Button>
        </PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>
              Usage of Northwind Payments and Harbor Lane Bistro This Quarter
            </PopoverTitle>
            <PopoverDescription>12 of 20 seats are taken.</PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">Done Day</Button>
        </PopoverTrigger>
        <PopoverContent aria-label="Done Day">
          <Button>Today</Button>
        </PopoverContent>
      </Popover>
    </div>
  ),
}
