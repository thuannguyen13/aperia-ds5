import {
  Field,
  FieldLabel,
  FieldLegend,
  FieldSet,
  RadioGroup,
  RadioGroupItem,
} from "aperia-ds5"
import { DoDont } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateTable, forceState } from "../states"

const PARTS = [
  <AnatomyPart name="Legend">
    The question that the options answer.
  </AnatomyPart>,
  <AnatomyPart name="Radio button">
    The circle that people pick. The picked one is filled.
  </AnatomyPart>,
  <AnatomyPart name="Label">The text that names an option.</AnatomyPart>,
]

function Option({
  id,
  value,
  label,
}: {
  id: string
  value: string
  label: string
}) {
  return (
    <Field orientation="horizontal">
      <RadioGroupItem value={value} id={id} />
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
    </Field>
  )
}

export const radioGroupExamples = {
  Anatomy: (
    <Anatomy
      zoom={1.8}
      legend={PARTS}
      targets={{
        1: { selector: "[data-slot=field-legend]", side: "left" },
        2: { selector: "[data-slot=radio-group-item]", side: "left" },
        3: { selector: "[data-slot=field-label]", side: "right" },
      }}
    >
      <FieldSet className="w-48">
        <FieldLegend variant="label">Priority</FieldLegend>
        <RadioGroup defaultValue="high">
          <Option id="an-high" value="high" label="High" />
          <Option id="an-low" value="low" label="Low" />
        </RadioGroup>
      </FieldSet>
    </Anatomy>
  ),
  States: (
    <StateTable
      states={["Default", "Focus", "Disabled"]}
      rows={[
        {
          label: "Off",
          cells: [
            <RadioGroup aria-label="Off" className="w-auto">
              <RadioGroupItem value="a" aria-label="Off" />
            </RadioGroup>,
            <RadioGroup aria-label="Off" className="w-auto">
              <RadioGroupItem
                value="a"
                aria-label="Off"
                {...forceState("focus")}
              />
            </RadioGroup>,
            <RadioGroup aria-label="Off" className="w-auto">
              <RadioGroupItem value="a" aria-label="Off" disabled />
            </RadioGroup>,
          ],
        },
        {
          label: "Picked",
          cells: [
            <RadioGroup aria-label="Picked" defaultValue="a" className="w-auto">
              <RadioGroupItem value="a" aria-label="Picked" />
            </RadioGroup>,
            <RadioGroup aria-label="Picked" defaultValue="a" className="w-auto">
              <RadioGroupItem
                value="a"
                aria-label="Picked"
                {...forceState("focus")}
              />
            </RadioGroup>,
            <RadioGroup aria-label="Picked" defaultValue="a" className="w-auto">
              <RadioGroupItem value="a" aria-label="Picked" disabled />
            </RadioGroup>,
          ],
        },
      ]}
    />
  ),
  "Give an optional pick a None option": (
    <DoDont
      good={
        <FieldSet className="w-44">
          <FieldLegend variant="label">Contact Method</FieldLegend>
          <RadioGroup defaultValue="none">
            <Option id="g-none" value="none" label="None" />
            <Option id="g-email" value="email" label="Email" />
            <Option id="g-phone" value="phone" label="Phone" />
          </RadioGroup>
        </FieldSet>
      }
      goodNote="None clears the pick"
      bad={
        <FieldSet className="w-44">
          <FieldLegend variant="label">Contact Method</FieldLegend>
          <RadioGroup defaultValue="email">
            <Option id="b-email" value="email" label="Email" />
            <Option id="b-phone" value="phone" label="Phone" />
          </RadioGroup>
        </FieldSet>
      }
      badNote="no way back to nothing picked"
    />
  ),
}
