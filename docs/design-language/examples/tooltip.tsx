import { PencilIcon } from "lucide-react"
import { Button, Tooltip, TooltipContent, TooltipTrigger } from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { PopoverSideThumb } from "./panel-thumbs"

// The Tooltip page's live parts: each side drawn where its box opens, and the pair of its rule. The tooltips are held
// open so the pair reads without pointing.

const sides = (["top", "right", "bottom", "left"] as const).reduce(
  (items, side) => ({
    ...items,
    [side]: <PopoverSideThumb side={side} dark />,
  }),
  {} as Record<string, React.ReactNode>
)

export const tooltipExamples = {
  Sides: <LiveOptions items={sides} />,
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
