import { Checkbox, DatePicker, Field, FieldLabel } from "aperia-ds5"
import { DoDont } from "../blocks"

// Live Do / Don't pair of the Forms in Sheets page that no other page shares, keyed by the rule's heading.

function Reminder({ indented }: { indented: boolean }) {
  return (
    <div className="flex w-full max-w-64 flex-col gap-3">
      <Field orientation="horizontal">
        <Checkbox id={`remind-${indented}`} defaultChecked />
        <FieldLabel htmlFor={`remind-${indented}`}>Remind me</FieldLabel>
      </Field>
      <Field className={indented ? "pl-6" : undefined}>
        <FieldLabel htmlFor={`reminder-${indented}`}>Reminder date</FieldLabel>
        <DatePicker id={`reminder-${indented}`} value="" onChange={() => {}} />
      </Field>
    </div>
  )
}

export const formsInSheetsExamples = {
  "Indent a field under the checkbox that reveals it": (
    <DoDont
      good={<Reminder indented />}
      goodNote="the field under the checkbox's label"
      bad={<Reminder indented={false} />}
      badNote="the field at the form's edge"
    />
  ),
}
