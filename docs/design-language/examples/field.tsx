import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Input,
  RadioGroup,
  RadioGroupItem,
  Switch,
} from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateTable } from "../states"

const PARTS = [
  <AnatomyPart name="Label">The name of the control, above it.</AnatomyPart>,
  <AnatomyPart name="Control">
    An input, a select, or another control.
  </AnatomyPart>,
  <AnatomyPart name="Help text" optional>
    A line under the control that says what to enter.
  </AnatomyPart>,
  <AnatomyPart name="Error" optional>
    The red line under the control that says what to fix.
  </AnatomyPart>,
]

const choices = (name: string) => (
  <RadioGroup defaultValue="email" aria-label={name}>
    <Field orientation="horizontal">
      <RadioGroupItem value="email" id={`${name}-email`} />
      <FieldLabel htmlFor={`${name}-email`}>Email</FieldLabel>
    </Field>
    <Field orientation="horizontal">
      <RadioGroupItem value="phone" id={`${name}-phone`} />
      <FieldLabel htmlFor={`${name}-phone`}>Phone</FieldLabel>
    </Field>
  </RadioGroup>
)

export const fieldExamples = {
  Orientations: (
    <LiveOptions
      items={{
        vertical: (
          <Field className="w-56">
            <FieldLabel htmlFor="o-v">Name</FieldLabel>
            <Input id="o-v" defaultValue="Jane Doe" />
          </Field>
        ),
        horizontal: (
          <Field orientation="horizontal" className="w-56">
            <FieldLabel htmlFor="o-h">Email alerts</FieldLabel>
            <Switch id="o-h" />
          </Field>
        ),
        responsive: (
          // Drawn at 28rem, the width where the label moves beside its control, and shrunk to fit the cell.
          <div className="h-5 w-56">
            <FieldGroup className="w-[30rem] origin-top-left scale-50">
              <Field orientation="responsive">
                <FieldLabel htmlFor="o-r">Name</FieldLabel>
                <Input id="o-r" defaultValue="Jane Doe" />
              </Field>
            </FieldGroup>
          </div>
        ),
      }}
    />
  ),
  "Legend variants": (
    <LiveOptions
      items={{
        legend: (
          <FieldSet>
            <FieldLegend variant="legend">Portfolio</FieldLegend>
          </FieldSet>
        ),
        label: (
          <FieldSet>
            <FieldLegend variant="label">Contact Method</FieldLegend>
          </FieldSet>
        ),
      }}
    />
  ),
  Anatomy: (
    <Anatomy zoom={1.4} legend={PARTS}>
      <Field className="w-64" data-invalid>
        <FieldLabel data-anatomy="1" data-anatomy-side="left" htmlFor="a-e">
          Email Address
        </FieldLabel>
        <Input
          data-anatomy="2"
          data-anatomy-side="right"
          id="a-e"
          defaultValue="dana@north"
          aria-invalid
        />
        <FieldDescription data-anatomy="3" data-anatomy-side="left">
          We send the receipt here.
        </FieldDescription>
        <FieldError data-anatomy="4" data-anatomy-side="right">
          Enter a valid email address.
        </FieldError>
      </Field>
    </Anatomy>
  ),
  // The live states sit under Behavior's states table.
  "States and feedback": (
    <StateTable
      states={["Default", "With help text", "Invalid", "Disabled"]}
      rows={[
        {
          cells: [
            <Field className="w-40">
              <FieldLabel htmlFor="s-1">Name</FieldLabel>
              <Input id="s-1" defaultValue="Jane Doe" />
            </Field>,
            <Field className="w-40">
              <FieldLabel htmlFor="s-2">Name</FieldLabel>
              <Input id="s-2" defaultValue="Jane Doe" />
              <FieldDescription>As on the contract.</FieldDescription>
            </Field>,
            <Field className="w-40" data-invalid>
              <FieldLabel htmlFor="s-3">Name</FieldLabel>
              <Input id="s-3" aria-invalid />
              <FieldError>Enter a name.</FieldError>
            </Field>,
            <Field className="w-40" data-disabled="true">
              <FieldLabel htmlFor="s-4">Name</FieldLabel>
              <Input id="s-4" defaultValue="Jane Doe" disabled />
              <FieldDescription>Set by the contract.</FieldDescription>
            </Field>,
          ],
        },
      ]}
    />
  ),
  "Name a group of choices with a legend": (
    <DoDont
      good={
        <FieldSet className="w-44">
          <FieldLegend variant="label">Contact Method</FieldLegend>
          {choices("good")}
        </FieldSet>
      }
      goodNote="a legend names the group"
      bad={
        <div className="flex w-44 flex-col gap-2">
          <p className="text-sm font-medium">Contact Method</p>
          {choices("bad")}
        </div>
      }
      badNote="a line of text: a screen reader hears only Email and Phone"
    />
  ),
}
