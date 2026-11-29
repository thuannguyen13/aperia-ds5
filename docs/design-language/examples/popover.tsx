import { LiveOptions } from "../blocks"
import { AlignThumb, PopoverSideThumb } from "./panel-thumbs"

// The Popover page's live parts: each alignment and side drawn as the panel sits against its button.

export const popoverExamples = {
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
