import { PencilIcon } from "lucide-react"
import {
  Badge,
  Button,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont, LiveOptions } from "../blocks"
import { forceState, useForcedStates } from "../states"
import { PopoverSideThumb } from "./panel-thumbs"

// The Tooltip page's live parts: its Anatomy, each side drawn where its box opens, and the pair of each rule. The
// tooltips are held open so the pairs read without pointing.

const PARTS = [
  <AnatomyPart name="Control">
    The button, link, or value that users point at or focus.
  </AnatomyPart>,
  <AnatomyPart name="Tooltip">
    The label that opens beside the control, with its text.
  </AnatomyPart>,
  <AnatomyPart name="Arrow">
    The point of the tooltip that aims at the control.
  </AnatomyPart>,
]

const sides = (["top", "right", "bottom", "left"] as const).reduce(
  (items, side) => ({
    ...items,
    [side]: <PopoverSideThumb side={side} dark />,
  }),
  {} as Record<string, React.ReactNode>
)

function Focusable() {
  useForcedStates()
  return (
    <div className="pt-12">
      <Tooltip open>
        <TooltipTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            aria-label="Edit Task"
            {...forceState("focus")}
          >
            <PencilIcon />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Edit Task</TooltipContent>
      </Tooltip>
    </div>
  )
}

export const tooltipExamples = {
  Anatomy: (
    <Anatomy
      readingOrder={false}
      readingOrderReason="The control comes first because users reach it first; the tooltip shows above it only after."
      story="design-language-examples-tooltip-anatomy--open"
      title="An icon button with its tooltip, open"
      width={240}
      height={130}
      legend={PARTS}
      targets={{
        1: { selector: "[data-slot=tooltip-trigger]", side: "bottom" },
        2: { selector: "[data-slot=tooltip-content]", side: "right" },
        3: {
          selector:
            "[data-slot=tooltip-content] > span, [data-slot=tooltip-content] > svg",
          side: "left",
        },
      }}
    />
  ),
  Sides: <LiveOptions items={sides} />,
  "Put a tooltip on something users can focus": (
    <DoDont
      good={<Focusable />}
      goodNote="a button, which Tab reaches and which opens its tooltip on focus"
      bad={
        <div className="pt-12">
          <Tooltip open>
            <TooltipTrigger asChild>
              <span>
                <Badge variant="outline">Proposal</Badge>
              </span>
            </TooltipTrigger>
            <TooltipContent>Stage</TooltipContent>
          </Tooltip>
        </div>
      }
      badNote="a plain value, which Tab skips, so the keyboard never opens its tooltip"
    />
  ),
  "Keep a tooltip to a short label": (
    <DoDont
      good={
        <div className="pt-12">
          <Tooltip open>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Edit Task">
                <PencilIcon />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Edit Task</TooltipContent>
          </Tooltip>
        </div>
      }
      goodNote="a name for the icon"
      bad={
        <div className="pt-28">
          <Tooltip open>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Edit Task">
                <PencilIcon />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              Edit changes the task's due date, owner, and notes. Changes save
              at once. Learn More
            </TooltipContent>
          </Tooltip>
        </div>
      }
      badNote="a paragraph with a link, which a touch screen never shows"
    />
  ),
}
