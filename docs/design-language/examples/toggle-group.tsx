import { useState } from "react"
import { BoldIcon, ItalicIcon } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"

const VIEWS = ["board", "timeline", "table"] as const
const label = (view: string) => view[0].toUpperCase() + view.slice(1)

// The three views, with the options a table row sets.
function Views(props: {
  variant?: "default" | "outline"
  size?: "default" | "sm" | "lg"
  spacing?: number
  orientation?: "horizontal" | "vertical"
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

// A view switcher that keeps its value, or lets a second press empty it.
function Switcher({ keep }: { keep: boolean }) {
  const [view, setView] = useState("board")
  return (
    <ToggleGroup
      type="single"
      variant="outline"
      spacing={0}
      aria-label="View"
      value={view}
      onValueChange={(next) => (keep ? next && setView(next) : setView(next))}
    >
      {VIEWS.map((each) => (
        <ToggleGroupItem key={each} value={each}>
          {label(each)}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

export const toggleGroupExamples = {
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
  "Keep one option on in a view switcher": (
    <DoDont
      good={<Switcher keep />}
      goodNote="press Board again: it stays on"
      bad={<Switcher keep={false} />}
      badNote="press Board again: nothing is on"
    />
  ),
}
