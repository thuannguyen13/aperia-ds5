import { Checkbox, Label } from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateTable, forceState } from "../states"

const PARTS = [
  <AnatomyPart name="Box">The square that people check.</AnatomyPart>,
  <AnatomyPart name="Check mark" optional>
    The mark in a box that is on.
  </AnatomyPart>,
  <AnatomyPart name="Label">The text that names the option.</AnatomyPart>,
]

export const checkboxExamples = {
  "Checked values": (
    <LiveOptions
      items={{
        false: <Checkbox aria-label="Off" />,
        true: <Checkbox aria-label="On" checked />,
        '"indeterminate"': (
          <Checkbox aria-label="Some" checked="indeterminate" />
        ),
      }}
    />
  ),
  Anatomy: (
    <Anatomy
      zoom={2}
      legend={PARTS}
      targets={{
        1: { selector: "[data-slot=checkbox]", side: "bottom" },
        2: { selector: "[data-slot=checkbox-indicator]", side: "top" },
        3: { selector: "[data-slot=label]", side: "bottom" },
      }}
    >
      <div className="flex items-center gap-2">
        <Checkbox id="anatomy-box" defaultChecked />
        <Label htmlFor="anatomy-box">Email me about this task</Label>
      </div>
    </Anatomy>
  ),
  States: (
    <StateTable
      states={["Default", "Focus", "Disabled"]}
      rows={[
        {
          label: "Off",
          cells: [
            <Checkbox aria-label="Off" />,
            <Checkbox aria-label="Off" {...forceState("focus")} />,
            <Checkbox aria-label="Off" disabled />,
          ],
        },
        {
          label: "On",
          cells: [
            <Checkbox aria-label="On" defaultChecked />,
            <Checkbox
              aria-label="On"
              defaultChecked
              {...forceState("focus")}
            />,
            <Checkbox aria-label="On" defaultChecked disabled />,
          ],
        },
        {
          label: "Invalid",
          cells: [
            <Checkbox aria-label="Invalid" aria-invalid />,
            <Checkbox
              aria-label="Invalid"
              aria-invalid
              {...forceState("focus")}
            />,
            <Checkbox aria-label="Invalid" aria-invalid disabled />,
          ],
        },
      ]}
    />
  ),
  "Word a checkbox so that checking turns it on": (
    <DoDont
      good={
        <div className="flex items-center gap-2">
          <Checkbox id="do-wording" defaultChecked />
          <Label htmlFor="do-wording">Email me about this task</Label>
        </div>
      }
      goodNote="checked means yes"
      bad={
        <div className="flex items-center gap-2">
          <Checkbox id="dont-wording" />
          <Label htmlFor="dont-wording">Do not email me about this task</Label>
        </div>
      }
      badNote="checking it turns something off"
    />
  ),
}
