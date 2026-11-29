import { Switch } from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateTable, forceState } from "../states"

const PARTS = [
  <AnatomyPart name="Track">The pill that shows on or off.</AnatomyPart>,
  <AnatomyPart name="Thumb">
    The circle that sits at the start when off and at the end when on.
  </AnatomyPart>,
]

const reads = (text: string) => (
  <span className="mt-1 block text-xs text-muted-foreground">
    A screen reader says: {text}
  </span>
)

export const switchExamples = {
  Sizes: (
    <LiveOptions
      items={{
        default: <Switch aria-label="Email alerts" defaultChecked />,
        sm: (
          <span className="flex items-center gap-1.5 text-sm">
            <Switch size="sm" aria-label="Email alerts" defaultChecked />
            Yes
          </span>
        ),
      }}
    />
  ),
  Anatomy: (
    <Anatomy
      zoom={2.2}
      legend={PARTS}
      targets={{
        1: { selector: "[data-slot=switch]", side: "bottom" },
        2: { selector: "[data-slot=switch-thumb]", side: "top" },
      }}
    >
      <Switch aria-label="Email alerts" defaultChecked />
    </Anatomy>
  ),
  States: (
    <StateTable
      states={["Default", "Focus", "Disabled"]}
      rows={[
        {
          label: "Off",
          cells: [
            <Switch aria-label="Off" />,
            <Switch aria-label="Off" {...forceState("focus")} />,
            <Switch aria-label="Off" disabled />,
          ],
        },
        {
          label: "On",
          cells: [
            <Switch aria-label="On" defaultChecked />,
            <Switch aria-label="On" defaultChecked {...forceState("focus")} />,
            <Switch aria-label="On" defaultChecked disabled />,
          ],
        },
      ]}
    />
  ),
  "Name a switch in a grid by its row and column": (
    <DoDont
      good={
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 text-sm">
            Task due today
            <Switch
              size="sm"
              aria-label="Task due today, Email"
              defaultChecked
            />
          </div>
          {reads("Task due today, Email, switch")}
        </div>
      }
      goodNote="the row and the column"
      bad={
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 text-sm">
            Task due today
            <Switch size="sm" aria-label="Email" defaultChecked />
          </div>
          {reads("Email, switch")}
        </div>
      }
      badNote="the column alone"
    />
  ),
}
