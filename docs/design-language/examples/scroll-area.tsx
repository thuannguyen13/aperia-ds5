import { Badge, ScrollArea, ScrollBar } from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"

// The Scroll Area page's live parts: each orientation in a small area with its bar held in view, and the pair of its
// rule.

const LINES = [
  "Merchant agreement",
  "Pricing schedule",
  "Risk review",
  "Underwriting notes",
  "Bank letter",
  "Processing statement",
  "Tax form",
  "Site inspection",
]

function Lines() {
  return (
    <div className="p-2">
      {LINES.map((line) => (
        <p key={line} className="py-1 text-sm">
          {line}
        </p>
      ))}
    </div>
  )
}

const BOX = "rounded-md ring-[0.5px] ring-border"

export const scrollAreaExamples = {
  Orientations: (
    <LiveOptions
      items={{
        vertical: (
          <ScrollArea type="always" className={`h-20 w-40 ${BOX}`}>
            <Lines />
          </ScrollArea>
        ),
        horizontal: (
          <ScrollArea type="always" className={`w-40 ${BOX}`}>
            <div className="flex w-max gap-2 p-2 pb-4 whitespace-nowrap">
              {LINES.slice(0, 5).map((line) => (
                <Badge key={line} variant="outline">
                  {line}
                </Badge>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        ),
      }}
    />
  ),
  "Give a scroll area a size": (
    <DoDont
      good={
        <ScrollArea type="always" className={`h-40 w-52 ${BOX}`}>
          <Lines />
        </ScrollArea>
      }
      goodNote="a set height, so the list scrolls inside it"
      bad={
        <ScrollArea type="always" className={`w-52 ${BOX}`}>
          <Lines />
        </ScrollArea>
      }
      badNote="no height, so the area grows and never scrolls"
    />
  ),
}
