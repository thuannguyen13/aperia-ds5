import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "../button/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./tooltip"

const meta: Meta<typeof TooltipContent> = {
  title: "Components/Communication/Tooltip",
  component: TooltipContent,
  parameters: { docs: { subcomponents: { TooltipProvider } } },
  // The canvas has no room around a tooltip, so the stories add some. The examples leave it out.
  decorators: [
    (Story) => (
      <div className="flex items-center justify-center gap-8 p-16">
        <Story />
      </div>
    ),
  ],
  args: {
    side: "top",
    sideOffset: 4,
  },
  // Docgen cannot read the content's props, which come from Radix, so they are written here.
  argTypes: {
    side: {
      control: "select",
      options: ["top", "right", "bottom", "left"],
      description:
        "Which side of the trigger the tooltip opens on. It flips when there is no room.",
      table: {
        type: { summary: '"top" | "right" | "bottom" | "left"' },
        defaultValue: { summary: '"top"' },
      },
    },
    sideOffset: {
      control: "number",
      description: "The gap between the trigger and the tooltip, in pixels.",
      table: { type: { summary: "number" }, defaultValue: { summary: "0" } },
    },
  },
}

export default meta
type Story = StoryObj<typeof TooltipContent>

/** A short label that opens when users point at the button or focus it. */
export const Default: Story = {
  render: (args) => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Hover Me</Button>
      </TooltipTrigger>
      <TooltipContent side={args.side} sideOffset={args.sideOffset}>
        Tooltip text
      </TooltipContent>
    </Tooltip>
  ),
}

/** The four sides. */
export const Sides: Story = {
  render: () => (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="sm">
            Top
          </Button>
        </TooltipTrigger>
        <TooltipContent side="top">Tooltip on top</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="sm">
            Right
          </Button>
        </TooltipTrigger>
        <TooltipContent side="right">Tooltip on right</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="sm">
            Bottom
          </Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">Tooltip on bottom</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="sm">
            Left
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left">Tooltip on left</TooltipContent>
      </Tooltip>
    </>
  ),
}

/** A tooltip with a sentence of text. */
export const WithCustomContent: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="secondary">More Info</Button>
      </TooltipTrigger>
      <TooltipContent>
        This action cannot be undone once confirmed.
      </TooltipContent>
    </Tooltip>
  ),
}
