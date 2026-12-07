import { Checkbox, Field, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateTable } from "../states"

const PARTS = [
  <AnatomyPart name="Box">The square that users check.</AnatomyPart>,
  <AnatomyPart name="Check mark" optional>
    The mark in a box that is on.
  </AnatomyPart>,
  <AnatomyPart name="Label">The text that names the option.</AnatomyPart>,
]

export const checkboxExamples = {
  // The values and the states draw the box alone, with no words, to show its look.
  /* eslint-disable aperia/control-in-field -- a drawing of the box itself, not a row users answer */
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
        3: { selector: "[data-slot=field-label]", side: "bottom" },
      }}
    >
      <Field orientation="horizontal" className="w-fit">
        <Checkbox id="anatomy-box" defaultChecked />
        <FieldLabel htmlFor="anatomy-box">Email me about this task</FieldLabel>
      </Field>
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
  /* eslint-enable aperia/control-in-field */
  "Word a checkbox so that checking turns it on": (
    <DoDont
      good={
        <Field orientation="horizontal" className="w-fit">
          <Checkbox id="do-wording" defaultChecked />
          <FieldLabel htmlFor="do-wording">Email me about this task</FieldLabel>
        </Field>
      }
      goodNote="checked means yes"
      bad={
        <Field orientation="horizontal" className="w-fit">
          <Checkbox id="dont-wording" />
          <FieldLabel htmlFor="dont-wording">
            Do not email me about this task
          </FieldLabel>
        </Field>
      }
      badNote="checking it turns something off"
    />
  ),
  "Leave the space between options to the group": (
    <DoDont
      good={<Channels id="good" />}
      goodNote="the list spaces its boxes"
      bad={<Channels id="bad" className="gap-3" />}
      badNote="a gap added between the boxes"
    />
  ),
}

function Channels({ id, className }: { id: string; className?: string }) {
  return (
    <FieldSet className="w-44">
      <FieldLegend variant="label">Alert Channels</FieldLegend>
      <FieldGroup data-slot="checkbox-group" className={className}>
        {["Email", "Text message", "In-app"].map((channel, i) => (
          <Field key={channel} orientation="horizontal">
            <Checkbox id={`${id}-${i}`} defaultChecked={i === 0} />
            <FieldLabel htmlFor={`${id}-${i}`}>{channel}</FieldLabel>
          </Field>
        ))}
      </FieldGroup>
    </FieldSet>
  )
}
