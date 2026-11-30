import type { Meta, StoryObj } from "@storybook/react-vite"
import { Pencil, Plus, Trash2 } from "lucide-react"
import { Button } from "./button"
import { ReasonTooltip } from "../reason-tooltip/reason-tooltip"
import { Tooltip, TooltipContent, TooltipTrigger } from "../tooltip/tooltip"

const meta: Meta<typeof Button> = {
  title: "Components/Actions/Button",
  component: Button,
  args: {
    children: "Button",
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        component:
          "[View in Figma](https://www.figma.com/design/uXivJU4N3R0LWu0mbimHWt/Aperia-Shadcn-Library--Enhanced-?node-id=37-931)",
      },
    },
  },
  argTypes: {
    asChild: { control: false },
    // Docgen cannot read the types of the two variant props, so their types and descriptions are written here.
    variant: {
      control: "select",
      options: [
        "default",
        "secondary",
        "outline",
        "ghost",
        "destructive",
        "link",
      ],
      description: "The type of button. `default` is the Primary button.",
      table: {
        type: {
          summary:
            '"default" | "outline" | "ghost" | "destructive" | "link" | "secondary"',
        },
        defaultValue: { summary: '"default"' },
      },
    },
    size: {
      control: "select",
      // The controls offer the text sizes only: an icon size is square, so the label would overflow it. Sizes shows them.
      options: ["xs", "sm", "default", "lg"],
      description:
        "A text size, or an icon size for a button with an icon and no label.",
      table: {
        type: {
          summary:
            '"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"',
        },
        defaultValue: { summary: '"default"' },
      },
    },
    disabled: {
      control: "boolean",
      table: { type: { summary: "boolean" } },
      description: "Stops the button from taking input.",
    },
  },
}

export default meta
type Story = StoryObj<typeof Button>

/** A button with a text label. Use the controls to try the types and sizes. */
export const Default: Story = {}

/** The six variants. Choosing a variant, on this page, says which each action takes. */
export const Variants: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button>Primary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
      <Button variant="secondary">Secondary</Button>
    </div>
  ),
}

/** The text sizes and the icon sizes, smallest first. */
export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button size="xs">Extra Small</Button>
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <Button variant="ghost" size="icon-xs" aria-label="Add">
        <Plus />
      </Button>
      <Button variant="ghost" size="icon-sm" aria-label="Add">
        <Plus />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Add">
        <Plus />
      </Button>
      <Button variant="ghost" size="icon-lg" aria-label="Add">
        <Plus />
      </Button>
    </div>
  ),
}

/** An icon before the label. `data-icon` tells the button which side its padding shortens on. */
export const WithIcon: Story = {
  render: () => (
    <Button>
      <Plus data-icon="inline-start" />
      Add Task
    </Button>
  ),
}

/** An icon button, named by its tooltip. Disabled, it gives its reason in a `ReasonTooltip`. */
export const IconButton: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            type="button"
            aria-label="Edit Task"
          >
            <Pencil />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Edit Task</TooltipContent>
      </Tooltip>
      <ReasonTooltip reason="This item is in use and cannot be deleted.">
        <Button
          variant="ghost"
          size="icon-sm"
          type="button"
          aria-label="Delete Task"
          disabled
        >
          <Trash2 />
        </Button>
      </ReasonTooltip>
    </div>
  ),
}

/** A button disabled for a reason: a disabled button inside a `ReasonTooltip`. */
export const DisabledWithAReason: Story = {
  name: "Disabled With a Reason",
  render: () => (
    <ReasonTooltip reason="This item is in use and cannot be deleted.">
      <Button variant="outline" type="button" disabled>
        Delete
      </Button>
    </ReasonTooltip>
  ),
}

/** A button that cannot be used. */
export const Disabled: Story = { args: { disabled: true } }
