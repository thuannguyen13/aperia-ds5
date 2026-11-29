import { Checkbox, Label } from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateTable } from "../states"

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
  // The live states sit under Behavior's states table.
  "States and feedback": (
    <StateTable
      states={["Default", "Invalid", "Disabled"]}
      rows={[
        {
          label: "Unchecked",
          cells: [
            <Checkbox aria-label="Unchecked" />,
            <Checkbox aria-label="Unchecked, invalid" aria-invalid />,
            <Checkbox aria-label="Unchecked, disabled" disabled />,
          ],
        },
        {
          label: "Checked",
          cells: [
            <Checkbox aria-label="Checked" defaultChecked />,
            <Checkbox
              aria-label="Checked, invalid"
              defaultChecked
              aria-invalid
            />,
            <Checkbox aria-label="Checked, disabled" defaultChecked disabled />,
          ],
        },
        {
          label: "Mixed",
          cells: [
            <Checkbox aria-label="Mixed" checked="indeterminate" />,
            <Checkbox
              aria-label="Mixed, invalid"
              checked="indeterminate"
              aria-invalid
            />,
            <Checkbox
              aria-label="Mixed, disabled"
              checked="indeterminate"
              disabled
            />,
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
