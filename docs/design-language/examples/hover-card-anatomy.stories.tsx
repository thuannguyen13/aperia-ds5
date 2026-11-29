import type { Meta, StoryObj } from "@storybook/react-vite"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "aperia-ds5"

// A hover card open, drawn in its own frame, for the Hover Card page's Anatomy drawing. A hover card renders in a
// portal, outside an inline drawing. Hidden from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/Hover Card Anatomy",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

/** A person's link with its card held open under it. */
export const Open: Story = {
  render: () => (
    <div className="flex min-h-screen items-start justify-center p-10">
      <HoverCard open>
        <HoverCardTrigger asChild>
          <a href="#" className="text-sm font-medium underline">
            Dana Whitfield
          </a>
        </HoverCardTrigger>
        <HoverCardContent side="bottom" align="start" avoidCollisions={false}>
          <div className="flex flex-col gap-1">
            <p className="font-medium">Dana Whitfield</p>
            <p className="text-muted-foreground">Account Executive</p>
            <p className="text-muted-foreground">Northwind Payments</p>
          </div>
        </HoverCardContent>
      </HoverCard>
    </div>
  ),
}
