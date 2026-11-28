import { PencilIcon, PlusIcon, Trash2Icon, XIcon } from "lucide-react"
import { Badge, Button, Input } from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateTable, forceState } from "../states"
import { IconButton } from "./shared"

// Every type, as the States table shows it: its variant, its name on the page, and a label it is used with.
const TYPES = [
  ["default", "Primary", "Save"],
  ["outline", "Outline", "Cancel"],
  ["ghost", "Ghost", "Clear"],
  ["destructive", "Destructive", "Delete"],
  ["link", "Link", "View All"],
  ["secondary", "Secondary", "Proposal"],
] as const

/** The button's parts, numbered like the drawing's markers. */
const PARTS = [
  <AnatomyPart name="Container">
    The filled shape that people press.
  </AnatomyPart>,
  <AnatomyPart name="Label">
    The text that names the action. An icon button has none.
  </AnatomyPart>,
  <AnatomyPart name="Icon" optional>
    A symbol before the label, such as a plus.
  </AnatomyPart>,
]

export const buttonExamples = {
  // Options: each value live in its row. Text sizes and icon sizes are drawn in Outline, so their heights compare.
  Variants: (
    <LiveOptions
      items={{
        default: <Button>Save</Button>,
        secondary: (
          <Button variant="secondary" size="sm">
            Stage: Won
            <XIcon data-icon="inline-end" />
          </Button>
        ),
        outline: <Button variant="outline">Cancel</Button>,
        ghost: <Button variant="ghost">Clear All</Button>,
        link: <Button variant="link">Show More</Button>,
        destructive: <Button variant="destructive">Delete Project</Button>,
      }}
    />
  ),
  Sizes: (
    <LiveOptions
      items={{
        xs: (
          <Button variant="outline" size="xs">
            Export
          </Button>
        ),
        sm: (
          <Button variant="outline" size="sm">
            Export
          </Button>
        ),
        default: <Button variant="outline">Export</Button>,
        lg: (
          <Button variant="outline" size="lg">
            Export
          </Button>
        ),
        "icon-xs": (
          <IconButton label="Add Task" variant="outline" size="icon-xs">
            <PlusIcon />
          </IconButton>
        ),
        "icon-sm": (
          <IconButton label="Add Task" variant="outline" size="icon-sm">
            <PlusIcon />
          </IconButton>
        ),
        icon: (
          <IconButton label="Add Task" variant="outline" size="icon">
            <PlusIcon />
          </IconButton>
        ),
        "icon-lg": (
          <IconButton label="Add Task" variant="outline" size="icon-lg">
            <PlusIcon />
          </IconButton>
        ),
      }}
    />
  ),
  Anatomy: (
    <Anatomy zoom={2} legend={PARTS}>
      <Button data-anatomy="1" data-anatomy-side="bottom">
        <PlusIcon data-anatomy="3" data-icon="inline-start" />
        <span data-anatomy="2">Add Task</span>
      </Button>
    </Anatomy>
  ),
  States: (
    <StateTable
      states={["Default", "Hover", "Focus", "Pressed", "Disabled"]}
      rows={TYPES.map(([variant, label, text]) => ({
        label,
        cells: [
          <Button variant={variant}>{text}</Button>,
          <Button variant={variant} {...forceState("hover")}>
            {text}
          </Button>,
          <Button variant={variant} {...forceState("focus")}>
            {text}
          </Button>,
          <Button variant={variant} {...forceState("hover", "active")}>
            {text}
          </Button>,
          <Button variant={variant} disabled>
            {text}
          </Button>,
        ],
      }))}
      caption="Hover, Focus, and Pressed are drawn by each button's own state styles."
    />
  ),
  "Use one primary button per area": (
    <DoDont
      good={
        <>
          <Button variant="outline">Cancel</Button>
          <Button>Save</Button>
        </>
      }
      bad={
        <>
          <Button>Save and Add Another</Button>
          <Button>Save</Button>
        </>
      }
    />
  ),
  "Choose the variant by its job, not its look": (
    <DoDont
      good={
        <>
          <Button variant="outline">Cancel</Button>
          <Button>Save</Button>
        </>
      }
      goodNote="Cancel is Outline, Save is the area's Primary"
      bad={
        <>
          <Button variant="ghost">Cancel</Button>
          <Button>Save</Button>
        </>
      }
      badNote="Ghost for Cancel beside the main action"
    />
  ),
  "Say why a button is disabled": (
    <DoDont
      good={
        <IconButton
          label="Delete Task"
          disabled
          reason="This item is in use and cannot be deleted."
        >
          <Trash2Icon />
        </IconButton>
      }
      goodNote="hover it: the tooltip says why"
      bad={<Button disabled>Save</Button>}
      badNote="no reason given"
    />
  ),
  "Give every icon button a tooltip": (
    <DoDont
      good={
        <IconButton label="Edit Task">
          <PencilIcon />
        </IconButton>
      }
      goodNote="hover it"
      bad={
        <Button variant="ghost" size="icon-sm" aria-label="Edit Task">
          <PencilIcon />
        </Button>
      }
      badNote="no tooltip"
    />
  ),
  "Show a state as a badge, not a button": (
    <DoDont
      good={
        <>
          <Badge variant="secondary">Active</Badge>
          <Badge variant="destructive">Overdue</Badge>
        </>
      }
      bad={
        <>
          <Button size="xs">Active</Button>
          <Button size="xs">Overdue</Button>
        </>
      }
    />
  ),
  "End a row of buttons with its primary action": (
    <DoDont
      good={
        <>
          <Button variant="outline">Cancel</Button>
          <Button>Save Changes</Button>
        </>
      }
      bad={
        <>
          <Button>Save Changes</Button>
          <Button variant="outline">Cancel</Button>
        </>
      }
    />
  ),
  "Keep one height in a row": (
    <DoDont
      good={
        <>
          <Input aria-label="Search" placeholder="Search" className="w-32" />
          <Button variant="outline">Export</Button>
          <Button>Add Prospect</Button>
        </>
      }
      bad={
        <>
          <Input aria-label="Search" placeholder="Search" className="w-32" />
          <Button variant="outline" size="sm">
            Export
          </Button>
          <Button>Add Prospect</Button>
        </>
      }
    />
  ),
}
