import { Switch } from "aperia-ds5"
import { LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateTable } from "../states"

const PARTS = [
  <AnatomyPart name="Track">The pill that shows on or off.</AnatomyPart>,
  <AnatomyPart name="Thumb">
    The circle that sits at the start when off and at the end when on.
  </AnatomyPart>,
]

export const switchExamples = {
  Sizes: (
    <LiveOptions
      items={{
        default: <Switch aria-label="Email Alerts" defaultChecked />,
        sm: (
          <span className="flex items-center gap-1.5 text-sm">
            <Switch size="sm" aria-label="Email Alerts" defaultChecked />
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
      <Switch aria-label="Email Alerts" defaultChecked />
    </Anatomy>
  ),
  // The live states sit under Behavior's states table.
  "States and feedback": (
    <StateTable
      states={["Off", "On"]}
      rows={[
        {
          label: "Default",
          cells: [
            <Switch aria-label="Off" />,
            <Switch aria-label="On" defaultChecked />,
          ],
        },
        {
          label: "Disabled",
          cells: [
            <Switch aria-label="Off, disabled" disabled />,
            <Switch aria-label="On, disabled" defaultChecked disabled />,
          ],
        },
      ]}
    />
  ),
}
