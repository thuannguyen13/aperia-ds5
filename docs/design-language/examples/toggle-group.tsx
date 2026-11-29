import { BoldIcon, ItalicIcon } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "aperia-ds5"
import { LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateTable, forceState } from "../states"

const PARTS = [
  <AnatomyPart name="Group">
    The row that holds the options and reads as one control.
  </AnatomyPart>,
  <AnatomyPart name="Option">
    One toggle, with a label or an icon, that people press.
  </AnatomyPart>,
  <AnatomyPart name="Option that is on">
    The option people turned on, with a fill.
  </AnatomyPart>,
]

const VIEWS = ["board", "timeline", "table"] as const
const label = (view: string) => view[0].toUpperCase() + view.slice(1)

// The three views, with the options a table row sets.
function Views(props: {
  variant?: "default" | "outline"
  size?: "default" | "sm" | "lg"
  spacing?: number
  orientation?: "horizontal" | "vertical"
  disabled?: boolean
  defaultValue?: string
}) {
  return (
    <ToggleGroup
      type="single"
      defaultValue="board"
      aria-label="View"
      {...props}
    >
      {VIEWS.map((view) => (
        <ToggleGroupItem key={view} value={view}>
          {label(view)}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

// Two options, small enough for a state's cell. `focus` draws the ring on the first option alone.
function Pair({
  value = "",
  focus,
  disabled,
}: {
  value?: string
  focus?: boolean
  disabled?: boolean
}) {
  return (
    <ToggleGroup
      type="single"
      variant="outline"
      size="sm"
      defaultValue={value}
      disabled={disabled}
      aria-label="View"
    >
      <ToggleGroupItem value="board" {...(focus ? forceState("focus") : {})}>
        Board
      </ToggleGroupItem>
      <ToggleGroupItem value="table">Table</ToggleGroupItem>
    </ToggleGroup>
  )
}

export const toggleGroupExamples = {
  Anatomy: (
    <Anatomy
      zoom={1.6}
      legend={PARTS}
      targets={{
        1: { selector: "[data-slot=toggle-group]", side: "bottom" },
        2: {
          selector: "[data-slot=toggle-group-item]:first-child",
          side: "top",
        },
        3: {
          selector: "[data-slot=toggle-group-item][data-state=on]",
          side: "top",
        },
      }}
    >
      <Views defaultValue="timeline" variant="outline" />
    </Anatomy>
  ),
  // The live states sit under Behavior's states table.
  "States and feedback": (
    <StateTable
      states={["None on", "On", "Focused", "Disabled"]}
      rows={[
        {
          cells: [
            <Pair />,
            <Pair value="board" />,
            <Pair value="board" focus />,
            <Pair value="board" disabled />,
          ],
        },
      ]}
    />
  ),
  Types: (
    <LiveOptions
      items={{
        single: <Views />,
        multiple: (
          <ToggleGroup
            type="multiple"
            defaultValue={["bold"]}
            aria-label="Format"
          >
            <ToggleGroupItem value="bold" aria-label="Bold">
              <BoldIcon />
            </ToggleGroupItem>
            <ToggleGroupItem value="italic" aria-label="Italic">
              <ItalicIcon />
            </ToggleGroupItem>
          </ToggleGroup>
        ),
      }}
    />
  ),
  Variants: (
    <LiveOptions
      items={{
        default: <Views variant="default" />,
        outline: <Views variant="outline" />,
      }}
    />
  ),
  // Drawn in Outline, so the heights compare.
  Sizes: (
    <LiveOptions
      items={{
        sm: <Views variant="outline" size="sm" />,
        default: <Views variant="outline" />,
        lg: <Views variant="outline" size="lg" />,
      }}
    />
  ),
  Spacing: (
    <LiveOptions
      items={{
        "0": <Views variant="outline" spacing={0} />,
        "2": <Views variant="outline" spacing={2} />,
      }}
    />
  ),
  Orientations: (
    <LiveOptions
      items={{
        horizontal: <Views orientation="horizontal" />,
        vertical: <Views orientation="vertical" />,
      }}
    />
  ),
}
