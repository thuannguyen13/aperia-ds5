import { Anatomy, AnatomyPart } from "../anatomy"
import { LiveOptions } from "../blocks"
import { AlignThumb, PopoverSideThumb } from "./panel-thumbs"

// The Popover page's live parts: its Anatomy, and each alignment and side drawn as the panel sits against its button.
// The popover renders in a portal, so the drawing is its own framed story (popover-panels.stories.tsx).

const PARTS = [
  <AnatomyPart name="Trigger">
    The button the popover belongs to, such as Change Done Day.
  </AnatomyPart>,
  <AnatomyPart name="Popover">
    The panel that opens beside the trigger and holds the other parts.
  </AnatomyPart>,
  <AnatomyPart name="Title" optional>
    A short heading that names what the popover holds, such as Done Day.
  </AnatomyPart>,
  <AnatomyPart name="Description" optional>
    A line under the title that adds context.
  </AnatomyPart>,
  <AnatomyPart name="Content">
    The controls, the list, or the summary the popover is for.
  </AnatomyPart>,
]

const PANEL = "[data-slot=popover-content]"

export const popoverExamples = {
  Anatomy: (
    <Anatomy
      story="design-language-examples-popover-panels--open"
      title="A popover with a small form, open"
      width={640}
      height={300}
      legend={PARTS}
      targets={{
        1: { selector: "[data-slot=popover-trigger]", side: "top" },
        2: { selector: PANEL, side: "right" },
        3: { selector: "[data-slot=popover-title]", side: "right" },
        4: { selector: "[data-slot=popover-description]", side: "left" },
        5: { selector: `${PANEL} [data-slot=field]`, side: "right" },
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
}
