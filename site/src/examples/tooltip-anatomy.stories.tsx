import type { Meta, StoryObj } from "@storybook/react-vite"
import { PencilIcon } from "lucide-react"
import { Button, Tooltip, TooltipContent, TooltipTrigger } from "aperia-ds5"

// A tooltip open, drawn in its own frame (inline: false), for the Tooltip page's Anatomy drawing. A tooltip renders in
// a portal, outside an inline drawing. Hidden from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/Tooltip Anatomy",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

/** An icon button with its tooltip held open above it. */
export const Open: Story = {
  render: () => (
    <div className="flex min-h-screen items-center justify-center p-6">
      <Tooltip open>
        <TooltipTrigger asChild>
          <Button variant="outline" size="icon" aria-label="Edit Task">
            <PencilIcon />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="top" sideOffset={4}>
          Edit Task
        </TooltipContent>
      </Tooltip>
    </div>
  ),
}
