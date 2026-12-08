import { useState } from "react"
import { CheckIcon, SearchIcon } from "lucide-react"
import {
  Checkbox,
  Field,
  FieldGroup,
  FieldLabel,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  ListToolbar,
} from "aperia-ds5"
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

/** A filter's list of choices as its panel shows it, in the popover's box. */
function ChoicePanel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex w-64 flex-col gap-3 rounded-lg bg-popover p-3 text-sm text-popover-foreground shadow-md ring-[0.5px] ring-border">
      {children}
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
  "Show a filter's choices as boxes to tick": (
    <DoDont
      good={
        <ChoicePanel>
          <FieldGroup
            data-slot="checkbox-group"
            role="group"
            aria-label="Status"
          >
            {["Open", "Closed"].map((choice) => (
              <Field key={choice} orientation="horizontal">
                <Checkbox
                  id={`do-${choice}`}
                  defaultChecked={choice === "Closed"}
                />
                <FieldLabel htmlFor={`do-${choice}`} className="font-normal">
                  {choice}
                </FieldLabel>
              </Field>
            ))}
          </FieldGroup>
        </ChoicePanel>
      }
      goodNote="two boxes to tick, with no search"
      bad={
        <ChoicePanel>
          <InputGroup>
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupInput
              placeholder="Search Status"
              aria-label="Search Status"
            />
          </InputGroup>
          <div className="flex flex-col">
            <span className="py-1.5">Open</span>
            <span className="flex items-center justify-between py-1.5">
              Closed
              <CheckIcon className="size-4" />
            </span>
          </div>
        </ChoicePanel>
      }
      badNote="plain lines under a search, with a check only on the picked one"
    />
  ),
}
