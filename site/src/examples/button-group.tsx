import { ChevronDownIcon } from "lucide-react"
import {
  Button,
  ButtonGroup,
  ButtonGroupSeparator,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateTable, forceState } from "../states"

const PARTS = [
  <AnatomyPart name="Group">
    The row that joins the buttons into one control.
  </AnatomyPart>,
  <AnatomyPart name="Button">
    One action. Its label or icon names what it does.
  </AnatomyPart>,
  <AnatomyPart name="Divider" optional>
    A line that marks where one button ends and the next begins.
  </AnatomyPart>,
]

type Look = "default" | "secondary" | "outline"

// An action with the menu of its other forms, as one group. The menu's button is an icon button with a name.
function Split({
  variant = "outline",
  divider,
  mixed,
  disabled,
  focus,
  open,
}: {
  variant?: Look
  divider?: boolean
  mixed?: boolean
  disabled?: boolean
  focus?: boolean
  open?: boolean
}) {
  return (
    <ButtonGroup aria-label="Export">
      <Button variant={variant} {...(focus ? forceState("focus") : {})}>
        Export
      </Button>
      {divider && <ButtonGroupSeparator />}
      <DropdownMenu modal={false} open={open}>
        <Tooltip>
          <TooltipTrigger asChild>
            <DropdownMenuTrigger asChild>
              <Button
                variant={mixed ? "outline" : variant}
                size="icon"
                aria-label="Choose a Format"
                disabled={disabled}
              >
                <ChevronDownIcon />
              </Button>
            </DropdownMenuTrigger>
          </TooltipTrigger>
          <TooltipContent>Choose a Format</TooltipContent>
        </Tooltip>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>CSV</DropdownMenuItem>
          <DropdownMenuItem>PDF</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  )
}

export const buttonGroupExamples = {
  Anatomy: (
    <Anatomy
      zoom={1.6}
      legend={PARTS}
      targets={{
        1: { selector: "[data-slot=button-group]", side: "bottom" },
        2: { selector: "[data-slot=button]:first-child", side: "top" },
        3: { selector: "[data-slot=button-group-separator]", side: "top" },
      }}
    >
      <ButtonGroup aria-label="Copy and Paste">
        <Button variant="outline">Copy</Button>
        <ButtonGroupSeparator />
        <Button variant="outline">Paste</Button>
      </ButtonGroup>
    </Anatomy>
  ),
  // The live states sit under Behavior's states table.
  "States and feedback": (
    <StateTable
      states={["Rest", "A button focused", "A button disabled"]}
      rows={[
        {
          cells: [<Split />, <Split focus />, <Split disabled />],
        },
      ]}
    />
  ),
  Orientations: (
    <LiveOptions
      items={{
        horizontal: (
          <ButtonGroup aria-label="Export">
            <Button variant="outline">Export</Button>
            <Button variant="outline" size="icon" aria-label="Choose a Format">
              <ChevronDownIcon />
            </Button>
          </ButtonGroup>
        ),
        vertical: (
          <ButtonGroup orientation="vertical" aria-label="Tools">
            <Button variant="outline">Edit</Button>
            <Button variant="outline">Duplicate</Button>
          </ButtonGroup>
        ),
      }}
    />
  ),
  "Give joined buttons one variant": (
    <DoDont
      good={<Split variant="outline" />}
      bad={<Split variant="default" mixed />}
    />
  ),
  "Mark the seam between solid buttons": (
    <DoDont
      good={<Split variant="default" divider />}
      bad={<Split variant="default" />}
    />
  ),
}
