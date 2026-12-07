import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Button,
  Field,
  FieldLabel,
  Input,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "aperia-ds5"

// A popover open, drawn in its own frame (inline: false), for the Popover page's Anatomy drawing and its states. A
// popover renders in a portal, outside an inline drawing. It ignores a click outside, so the drawing stays open.
// Hidden from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/Popover Panels",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

// An open popover takes focus on load, which would scroll the docs page to the frame.
const keepFocus = (event: Event) => event.preventDefault()

function DoneDay({ side }: { side?: "top" | "bottom" }) {
  return (
    <Popover open modal={false}>
      <PopoverTrigger asChild>
        <Button variant="outline">Change Done Day</Button>
      </PopoverTrigger>
      <PopoverContent
        side={side}
        onOpenAutoFocus={keepFocus}
        onInteractOutside={(event) => event.preventDefault()}
        aria-label="Done Day"
      >
        <PopoverHeader>
          <PopoverTitle>Done Day</PopoverTitle>
          <PopoverDescription>The day the task was done.</PopoverDescription>
        </PopoverHeader>
        <Field>
          <FieldLabel htmlFor="done-day">Done on</FieldLabel>
          <Input id="done-day" defaultValue="11/24/2026" />
        </Field>
        <Button className="self-end">Save</Button>
      </PopoverContent>
    </Popover>
  )
}

/** A small form in a popover, open under its button. */
export const Open: Story = {
  render: () => (
    <div className="flex min-h-screen items-start justify-start p-6">
      <DoneDay />
    </div>
  ),
}

/** The same button at the bottom of the screen: no room below it, so the popover opens above. */
export const NoRoomBelow: Story = {
  render: () => (
    <div className="flex min-h-screen items-end justify-start p-6">
      <DoneDay />
    </div>
  ),
}
