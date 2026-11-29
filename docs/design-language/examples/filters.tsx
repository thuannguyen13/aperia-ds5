import { useState } from "react"
import { ListToolbar } from "aperia-ds5"
import type { FilterField, FilterRule } from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"

// The live Options and the Do and Don't pair of the Filters page, each keyed to its heading.

const CHOICES = ["Proposal", "Won"].map((value) => ({ value, text: value }))

const STAGE: FilterField = {
  id: "stage",
  label: "Stage",
  type: "enum",
  all: "All stages",
  options: CHOICES,
}
const NAME: FilterField = { id: "name", label: "Name", type: "text" }
const OWNER: FilterField = {
  id: "owner",
  label: "Owner",
  type: "enum",
  all: "All owners",
  options: ["Dana", "Marcus"].map((value) => ({ value, text: value })),
}

/** A toolbar with only filters, in the form named. */
function Filters({
  form,
  fields,
  extra,
}: {
  form: "advanced" | "simple"
  fields: FilterField[]
  extra?: React.ReactNode
}) {
  const [rules, setRules] = useState<FilterRule[]>([])
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ListToolbar
        filters={{ fields, value: rules, onChange: setRules, form }}
      />
      {extra}
    </div>
  )
}

export const filtersExamples = {
  Forms: (
    <LiveOptions
      items={{
        advanced: <Filters form="advanced" fields={[NAME, STAGE]} />,
        simple: <Filters form="simple" fields={[STAGE]} />,
      }}
    />
  ),
  "Use one filter form per list": (
    <DoDont
      stack
      good={
        <div className="w-full max-w-xl">
          <Filters form="advanced" fields={[NAME, STAGE, OWNER]} />
        </div>
      }
      goodNote="every filter in the Filter button"
      bad={
        <div className="w-full max-w-xl">
          <div className="flex flex-wrap items-center gap-3">
            <Filters form="simple" fields={[STAGE]} />
            <Filters form="advanced" fields={[NAME]} />
          </div>
        </div>
      }
      badNote="a select on the row and a Filter button beside it"
    />
  ),
}
