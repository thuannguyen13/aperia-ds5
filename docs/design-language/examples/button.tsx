import {
  PencilIcon,
  PlusIcon,
  Trash2Icon,
} from "lucide-react"
import { Badge, Button } from "aperia-ds5"
import { DoDont, Example } from "../blocks"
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
  "Choosing a size": (
    <Example caption="The text sizes, smallest first, then the icon sizes the table names.">
      <Button size="xs">Extra Small</Button>
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <IconButton label="Add Task" variant="outline" size="icon">
        <PlusIcon />
      </IconButton>
      <IconButton label="Edit Task" size="icon-sm">
        <PencilIcon />
      </IconButton>
    </Example>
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
  "Choose the type by asking the questions in order": (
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
}
