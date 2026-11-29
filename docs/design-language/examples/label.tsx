import { Checkbox, Input, Label } from "aperia-ds5"
import { DoDont } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateTable, forceState, useForcedStates } from "../states"

const PARTS = [
  <AnatomyPart name="Text">
    The name of the control that people read.
  </AnatomyPart>,
]

function Routing({ linked }: { linked: boolean }) {
  useForcedStates()
  return (
    <div className="flex w-52 flex-col gap-2">
      <Label htmlFor={linked ? "l-link-do" : undefined}>Routing Number</Label>
      <Input
        id={linked ? "l-link-do" : "l-link-dont"}
        placeholder="9 digits"
        {...(linked ? forceState("focus") : {})}
      />
    </div>
  )
}

export const labelExamples = {
  Anatomy: (
    <Anatomy zoom={1.4} legend={PARTS}>
      <div className="flex w-52 flex-col gap-2">
        <Label data-anatomy="1" data-anatomy-side="left" htmlFor="l-a">
          Full Name
        </Label>
        <Input id="l-a" placeholder="Jane Doe" />
      </div>
    </Anatomy>
  ),
  States: (
    <StateTable
      states={["Default", "Disabled"]}
      rows={[
        {
          cells: [
            <div className="flex items-center gap-2">
              <Checkbox id="l-s1" />
              <Label htmlFor="l-s1">Email alerts</Label>
            </div>,
            <div className="flex items-center gap-2">
              <Checkbox id="l-s2" disabled />
              <Label htmlFor="l-s2">Email alerts</Label>
            </div>,
          ],
        },
      ]}
      caption="A disabled control dims its label."
    />
  ),
  "Link every label to its control": (
    <DoDont
      good={<Routing linked />}
      goodNote="pressing the label put focus in the input"
      bad={<Routing linked={false} />}
      badNote="pressing the label does nothing"
    />
  ),
  "Wrap a choice and its text in one label": (
    <DoDont
      good={
        <Label className="rounded-lg bg-muted/50 px-2 py-2">
          <Checkbox />
          Email me about this task
        </Label>
      }
      goodNote="the whole shaded line is the tap target"
      bad={
        <div className="flex items-center gap-2">
          <Checkbox />
          <Label className="bg-muted/50 px-2 py-2">
            Email me about this task
          </Label>
        </div>
      }
      badNote="only the text is the label, so the box is a small target"
    />
  ),
}
