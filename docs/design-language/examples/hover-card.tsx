import type { ReactNode } from "react"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Button,
} from "aperia-ds5"
import { StickyNoteIcon } from "lucide-react"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont, LiveOptions } from "../blocks"
import { AlignThumb, PopoverSideThumb } from "./panel-thumbs"

// The Hover Card page's live parts: each alignment and side drawn as the card sits against its link, and the pair of its
// rule. The cards are held open so the pair reads without pointing.

// A card held open under its trigger, in a frame tall enough that the card sits inside it.
function Held({
  trigger,
  children,
}: {
  trigger: ReactNode
  children: ReactNode
}) {
  return (
    <div className="w-72 pb-40">
      <HoverCard open>
        <HoverCardTrigger asChild>{trigger}</HoverCardTrigger>
        <HoverCardContent side="bottom" align="start" avoidCollisions={false}>
          {children}
        </HoverCardContent>
      </HoverCard>
    </div>
  )
}

const LINK = "text-sm font-medium underline"

function Facts() {
  return (
    <div className="flex flex-col gap-1">
      <p className="font-medium">Dana Whitfield</p>
      <p className="text-muted-foreground">Account Executive</p>
      <p className="text-muted-foreground">Northwind Payments</p>
    </div>
  )
}

const PARTS = [
  <AnatomyPart name="Trigger">
    The link or value that people point at or focus.
  </AnatomyPart>,
  <AnatomyPart name="Card">
    The panel that opens beside the trigger, with its summary.
  </AnatomyPart>,
  <AnatomyPart name="Summary">
    The read-only facts about the thing the trigger names.
  </AnatomyPart>,
]

export const hoverCardExamples = {
  Anatomy: (
    <Anatomy
      story="design-language-examples-hover-card-anatomy--open"
      title="A person's link with its hover card, open"
      width={640}
      height={200}
      legend={PARTS}
      targets={{
        1: { selector: "[data-slot=hover-card-trigger]", side: "top" },
        2: { selector: "[data-slot=hover-card-content]", side: "right" },
        3: {
          selector: "[data-slot=hover-card-content] > div",
          side: "left",
        },
      }}
    />
  ),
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
  "Put a hover card on a link or a button": (
    <DoDont
      good={
        <Held
          trigger={
            <a href="#" className={LINK}>
              Dana Whitfield
            </a>
          }
        >
          <Facts />
        </Held>
      }
      goodNote="a link, which Tab reaches and which opens its card on focus"
      bad={
        <Held
          trigger={
            <span className="flex items-center gap-1.5 text-sm">
              <StickyNoteIcon className="size-3" aria-hidden />3 notes
            </span>
          }
        >
          <div className="flex flex-col gap-1">
            <p className="font-medium">Latest Notes</p>
            <p className="text-muted-foreground">Asked for a revised quote.</p>
          </div>
        </Held>
      }
      badNote="plain text, which Tab skips, so the keyboard never opens its card"
    />
  ),
  "Keep a hover card read-only": (
    <DoDont
      good={
        <Held
          trigger={
            <a href="#" className={LINK}>
              Dana Whitfield
            </a>
          }
        >
          <Facts />
        </Held>
      }
      goodNote="facts to read, with nothing to press"
      bad={
        <Held
          trigger={
            <a href="#" className={LINK}>
              Dana Whitfield
            </a>
          }
        >
          <div className="flex flex-col gap-2">
            <Facts />
            <Button size="sm" variant="outline">
              Email Dana
            </Button>
          </div>
        </Held>
      }
      badNote="a button, which the keyboard cannot reach, since focus never enters the card"
    />
  ),
  "Put nothing in a hover card that only it shows": (
    <DoDont
      good={
        <Held
          trigger={
            <a href="#" className={LINK}>
              Dana Whitfield
            </a>
          }
        >
          <Facts />
        </Held>
      }
      goodNote="a summary that the person's page also shows"
      bad={
        <Held
          trigger={
            <a href="#" className={LINK}>
              Dana Whitfield
            </a>
          }
        >
          <div className="flex flex-col gap-1">
            <Facts />
            <p className="text-muted-foreground">Direct line 555-0142</p>
          </div>
        </Held>
      }
      badNote="a direct line that the page does not show"
    />
  ),
}
