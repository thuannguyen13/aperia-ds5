import { HoverCard, HoverCardContent, HoverCardTrigger } from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { AlignThumb, PopoverSideThumb } from "./panel-thumbs"

// The Hover Card page's live parts: each alignment and side drawn as the card sits against its link, and the pair of its
// rule. The cards are held open so the pair reads without pointing.

function Person({ extra }: { extra: boolean }) {
  return (
    <div className="pb-36">
      <HoverCard open>
        <HoverCardTrigger asChild>
          <a href="#" className="text-sm font-medium underline">
            Dana Whitfield
          </a>
        </HoverCardTrigger>
        <HoverCardContent side="bottom" align="start">
          <div className="flex flex-col gap-2">
            <div>
              <p className="font-medium">Dana Whitfield</p>
              <p className="text-muted-foreground">
                Account Executive, Northwind Payments
              </p>
            </div>
            {extra && (
              <p className="text-muted-foreground">Direct line 555-0142</p>
            )}
          </div>
        </HoverCardContent>
      </HoverCard>
    </div>
  )
}

export const hoverCardExamples = {
  Alignments: (
    <LiveOptions
      items={{
        start: <AlignThumb align="start" />,
        center: <AlignThumb align="center" />,
        end: <AlignThumb align="end" />,
      }}
    />
  ),
  Sides: (
    <LiveOptions
      items={{
        bottom: <PopoverSideThumb side="bottom" />,
        top: <PopoverSideThumb side="top" />,
        right: <PopoverSideThumb side="right" />,
        left: <PopoverSideThumb side="left" />,
      }}
    />
  ),
  "Put nothing in a hover card that only it shows": (
    <DoDont
      good={<Person extra={false} />}
      goodNote="a summary that the person's page also shows"
      bad={<Person extra />}
      badNote="a direct line that the page does not show"
    />
  ),
}
